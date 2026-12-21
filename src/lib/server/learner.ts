import "server-only";
import crypto from "node:crypto";
import { db, nowIso } from "./db";
import type { SessionUser } from "./auth";
import { HttpError } from "./auth";
import { getExercise } from "@/content/registry";
import { checkAnswer } from "@/lib/answer";
import { ALL_LESSONS, LESSON_BY_ID, LEVELS } from "@/content/curriculum";
import { VOCAB, VOCAB_BY_ID } from "@/content/vocab";
import { LISTENINGS } from "@/content/immersion";
import { SCENARIOS } from "@/content/scenarios";
import { topicForSkill } from "@/content/grammar";
import { SKILL_LABEL, GRAMMAR_SKILLS } from "@/content/skills";
import { newCard, review as srsReview, statusOf, isDue, type StoredCard, type ReviewRating } from "@/lib/srs";
import type { CefrLevel, MistakeCategory, SkillId } from "@/content/types";
import type { AttemptResponse, CardView, Challenge, DayStat, JourneyStop, Insight, LearnerState, PlacementResult, PlanItem, SkillStat } from "@/lib/types";

/* ------------------------------------------------------------------ */
/* helpers                                                             */
/* ------------------------------------------------------------------ */

export function dayOf(d: Date, tz: string): string {
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
  } catch {
    return d.toISOString().slice(0, 10);
  }
}

async function profileRow(userId: string) {
  return (await db().get("SELECT * FROM profiles WHERE user_id = ?", userId)) as {
    level: CefrLevel;
    start_lesson: string | null;
    daily_goal_minutes: number;
    explanation_lang: string;
    timezone: string;
    onboarded: number;
    placement_json: string | null;
    xp: number;
    tts_rate: number;
  };
}

type ActivityField = "seconds" | "xp" | "lessons" | "reviews" | "exercises" | "listening" | "speaking" | "writing";

export async function bumpActivity(userId: string, fields: Partial<Record<ActivityField, number>>) {
  const tz = (await profileRow(userId))?.timezone ?? "UTC";
  const day = dayOf(new Date(), tz);
  const conn = db();
  (await conn.run("INSERT OR IGNORE INTO activity (user_id, day) VALUES (?, ?)", userId, day));
  for (const [k, v] of Object.entries(fields)) {
    if (!v) continue;
    (await conn.run(`UPDATE activity SET ${k} = ${k} + ? WHERE user_id = ? AND day = ?`, Math.round(v), userId, day));
  }
  if (fields.xp) (await conn.run("UPDATE profiles SET xp = xp + ? WHERE user_id = ?", fields.xp, userId));
  // Daily-goal bonus: rewards consistency, granted once per day.
  const row = (await conn.get("SELECT seconds, goal_bonus FROM activity WHERE user_id = ? AND day = ?", userId, day)) as { seconds: number; goal_bonus: number };
  const goal = (await profileRow(userId)).daily_goal_minutes * 60;
  if (!row.goal_bonus && row.seconds >= goal) {
    (await conn.run("UPDATE activity SET goal_bonus = 1, xp = xp + 10 WHERE user_id = ? AND day = ?", userId, day));
    (await conn.run("UPDATE profiles SET xp = xp + 10 WHERE user_id = ?", userId));
  }
}

/* ------------------------------------------------------------------ */
/* vocabulary cards                                                    */
/* ------------------------------------------------------------------ */

export async function addCard(userId: string, wordId: string, source: string, custom?: CardView["custom"]) {
  if (!custom && !VOCAB_BY_ID[wordId]) throw new HttpError(404, "Unknown word.");
  const card = newCard();
  const res = (await db().run("INSERT OR IGNORE INTO vocab_cards (user_id, word_id, card_json, due, source, custom_json, added_at) VALUES (?, ?, ?, ?, ?, ?, ?)", userId, wordId, JSON.stringify(card), card.due, source, custom ? JSON.stringify(custom) : null, nowIso()));
  return res.changes > 0;
}

export async function addCustomWord(userId: string, custom: NonNullable<CardView["custom"]>, source = "manual") {
  // Prefer the curated entry if the learner typed a word we already have.
  const known = VOCAB.find((v) => v.de.toLowerCase() === custom.de.trim().toLowerCase() && (!custom.gender || v.gender === custom.gender));
  if (known) {
    await addCard(userId, known.id, source);
    return known.id;
  }
  const id = "custom-" + crypto.randomUUID();
  await addCard(userId, id, source, custom);
  return id;
}

export async function removeCard(userId: string, wordId: string) {
  (await db().run("DELETE FROM vocab_cards WHERE user_id = ? AND word_id = ?", userId, wordId));
}

export async function updateCard(userId: string, wordId: string, patch: { note?: string | null; custom?: CardView["custom"] }) {
  const row = (await db().get("SELECT custom_json FROM vocab_cards WHERE user_id = ? AND word_id = ?", userId, wordId)) as { custom_json: string | null } | undefined;
  if (!row) throw new HttpError(404, "This word is not in your collection.");
  if (patch.note !== undefined) (await db().run("UPDATE vocab_cards SET note = ? WHERE user_id = ? AND word_id = ?", patch.note, userId, wordId));
  if (patch.custom) {
    if (!row.custom_json) throw new HttpError(400, "Dictionary words can't be edited – add a personal note instead.");
    (await db().run("UPDATE vocab_cards SET custom_json = ? WHERE user_id = ? AND word_id = ?", JSON.stringify(patch.custom), userId, wordId));
  }
}

export async function reviewCard(userId: string, wordId: string, rating: ReviewRating, mode: string) {
  const row = (await db().get("SELECT card_json FROM vocab_cards WHERE user_id = ? AND word_id = ?", userId, wordId)) as { card_json: string } | undefined;
  if (!row) throw new HttpError(404, "This word is not in your collection.");
  const next = srsReview(JSON.parse(row.card_json) as StoredCard, rating);
  (await db().run("UPDATE vocab_cards SET card_json = ?, due = ? WHERE user_id = ? AND word_id = ?", JSON.stringify(next), next.due, userId, wordId));
  (await db().run("INSERT INTO review_logs (user_id, word_id, rating, mode, created_at) VALUES (?, ?, ?, ?, ?)", userId, wordId, rating, mode, nowIso()));
  // XP only for successful recall, capped so grinding easy cards doesn't pay.
  const todayReviews = ((await db().get("SELECT reviews FROM activity WHERE user_id = ? AND day = ?", userId, dayOf(new Date(), (await profileRow(userId)).timezone))) as { reviews: number } | undefined)?.reviews ?? 0;
  const xp = rating !== "again" && todayReviews < 100 ? 1 : 0;
  await bumpActivity(userId, { reviews: 1, xp });
  return { card: next, status: statusOf(next), xp };
}

/* ------------------------------------------------------------------ */
/* attempts                                                            */
/* ------------------------------------------------------------------ */

export async function recordAttempt(
  user: SessionUser,
  input: { exerciseId: string; answer: unknown; ms?: number; source: string; selfGraded?: boolean },
): Promise<AttemptResponse> {
  const ex = getExercise(input.exerciseId);
  if (!ex) throw new HttpError(404, "Unknown exercise.");
  const conn = db();

  if (input.selfGraded) {
    // Learner says their free translation was also right: flip the latest wrong attempt, flagged as self-graded.
    const last = (await conn.get("SELECT id, correct FROM attempts WHERE user_id = ? AND exercise_id = ? ORDER BY id DESC LIMIT 1", user.id, ex.id)) as { id: number; correct: number } | undefined;
    if (!last || last.correct) throw new HttpError(400, "Nothing to update.");
    if (ex.type !== "translate") throw new HttpError(400, "Only translations can be self-graded.");
    (await conn.run("UPDATE attempts SET correct = 1, self_graded = 1 WHERE id = ?", last.id));
    return { correct: true, expected: "", xp: 0 };
  }

  const result = checkAnswer(ex, input.answer);
  const recentCorrect = (await conn.get("SELECT COUNT(*) AS n FROM attempts WHERE user_id = ? AND exercise_id = ? AND correct = 1 AND created_at > ?", user.id, ex.id, new Date(Date.now() - 86400_000).toISOString())) as { n: number };
  // XP rewards correct recall; repeating the same item within a day earns nothing.
  const xp = result.correct && recentCorrect.n === 0 ? (ex.type === "write" ? 5 : 2) : 0;

  (await conn.run("INSERT INTO attempts (user_id, exercise_id, source, skill, category, correct, answer, ms, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)", user.id, ex.id, input.source, ex.skill, result.correct ? null : result.category ?? ex.category, result.correct ? 1 : 0, JSON.stringify(input.answer ?? "").slice(0, 2000), input.ms == null ? null : Math.round(input.ms), nowIso()));
  await bumpActivity(user.id, { exercises: 1, xp });

  // Mistake intelligence → vocabulary: a wrong article for a known noun puts that noun into review.
  let addedWord: string | undefined;
  if (!result.correct && ex.type === "article") {
    const v = VOCAB.find((w) => w.de === ex.noun && w.pos === "noun");
    if (v && await addCard(user.id, v.id, "mistake")) addedWord = v.id;
  }
  return { ...result, xp, addedWord };
}

/* ------------------------------------------------------------------ */
/* lessons & completions                                               */
/* ------------------------------------------------------------------ */

export async function startLesson(userId: string, lessonId: string) {
  if (!LESSON_BY_ID[lessonId]) throw new HttpError(404, "Unknown lesson.");
  (await db().run("INSERT OR IGNORE INTO lesson_progress (user_id, lesson_id, status, updated_at) VALUES (?, ?, 'in_progress', ?)", userId, lessonId, nowIso()));
}

export async function completeLesson(userId: string, lessonId: string, score: number) {
  const lesson = LESSON_BY_ID[lessonId];
  if (!lesson) throw new HttpError(404, "Unknown lesson.");
  const s = Math.max(0, Math.min(1, score));
  const prev = (await db().get("SELECT status FROM lesson_progress WHERE user_id = ? AND lesson_id = ?", userId, lessonId)) as { status: string } | undefined;
  const first = !prev || prev.status !== "completed";
  (await db().run(`INSERT INTO lesson_progress (user_id, lesson_id, status, best_score, last_score, attempts, completed_at, updated_at)
       VALUES (?, ?, 'completed', ?, ?, 1, ?, ?)
       ON CONFLICT(user_id, lesson_id) DO UPDATE SET status='completed', best_score=CASE WHEN excluded.best_score > lesson_progress.best_score THEN excluded.best_score ELSE lesson_progress.best_score END,
         last_score=excluded.last_score, attempts=lesson_progress.attempts+1, completed_at=COALESCE(lesson_progress.completed_at, excluded.completed_at), updated_at=excluded.updated_at`, userId, lessonId, s, s, nowIso(), nowIso()));
  const xp = first ? 20 + Math.round(10 * s) : 5;
  await bumpActivity(userId, { lessons: 1, xp });
  let added = 0;
  for (const id of lesson.vocab) if (await addCard(userId, id, "lesson")) added++;
  return { xp, added, first };
}

export async function toggleBookmark(userId: string, lessonId: string) {
  await startLesson(userId, lessonId);
  (await db().run("UPDATE lesson_progress SET bookmarked = 1 - bookmarked WHERE user_id = ? AND lesson_id = ?", userId, lessonId));
}

export async function recordCompletion(userId: string, kind: "listening" | "reading" | "scenario" | "conversation" | "exam" | "pronunciation", ref: string, score: number | null) {
  (await db().run("INSERT INTO completions (user_id, kind, ref, score, created_at) VALUES (?, ?, ?, ?, ?)", userId, kind, ref, score, nowIso()));
  const field = kind === "listening" ? "listening" : kind === "scenario" || kind === "conversation" || kind === "pronunciation" ? "speaking" : null;
  await bumpActivity(userId, { ...(field ? { [field]: 1 } : {}), xp: 10 });
}

/* ------------------------------------------------------------------ */
/* placement                                                           */
/* ------------------------------------------------------------------ */

export async function savePlacement(userId: string, result: PlacementResult) {
  (await db().run("UPDATE profiles SET placement_json = ?, start_lesson = ?, level = ? WHERE user_id = ?", JSON.stringify(result), result.startLesson, result.estimated === "A2" ? "A2" : "A1", userId));
}

/* ------------------------------------------------------------------ */
/* learner model                                                       */
/* ------------------------------------------------------------------ */

function computeSkill(rows: { correct: number; created_at: string; ms?: number | null }[]): SkillStat {
  const n = rows.length;
  let num = 1;
  let den = 2; // Beta(1,1) prior → new skills start at 50%
  rows.forEach((r, i) => {
    const w = Math.pow(0.88, n - 1 - i);
    num += w * r.correct;
    den += w;
  });
  const mastery = num / den;
  const acc = (xs: typeof rows) => (xs.length ? xs.reduce((s, r) => s + r.correct, 0) / xs.length : null);
  const recent = rows.slice(-10);
  const previous = rows.slice(-20, -10);
  let level: SkillStat["level"] = "learning";
  if (n < 3) level = "new";
  else if (mastery >= 0.88 && n >= 10) level = "mastered";
  else if (mastery >= 0.75) level = "solid";
  else if (mastery < 0.55 && n >= 4) level = "weak";
  return {
    attempts: n,
    correct: rows.reduce((s, r) => s + r.correct, 0),
    mastery,
    level,
    recentAccuracy: acc(recent),
    previousAccuracy: previous.length >= 5 ? acc(previous) : null,
    lastAt: rows.at(-1)?.created_at ?? null,
    medianMs: (() => {
      const ms = rows.filter((r) => r.correct && r.ms).slice(-20).map((r) => r.ms as number).sort((a, b) => a - b);
      return ms.length >= 3 ? ms[Math.floor(ms.length / 2)] : null;
    })(),
  };
}

const pct = (x: number) => `${Math.round(x * 100)}%`;

function buildInsights(skills: Partial<Record<SkillId, SkillStat>>, open: LearnerState["mistakes"]["open"], attemptsBySkillDays: Map<SkillId, Set<string>>): Insight[] {
  const out: Insight[] = [];
  const twoWeeksAgo = Date.now() - 14 * 86400_000;
  for (const [skill, s] of Object.entries(skills) as [SkillId, SkillStat][]) {
    const label = SKILL_LABEL[skill];
    const openHere = open.filter((o) => o.skill === skill).length;
    const days = attemptsBySkillDays.get(skill)?.size ?? 0;
    if (s.level === "weak") {
      const recent = Math.min(10, s.attempts);
      const wrong = Math.round((1 - (s.recentAccuracy ?? 0)) * recent);
      out.push({ kind: "weak", skill, title: `${label} needs more practice`, detail: `${wrong} of your last ${recent} answers here were wrong.` });
    } else if (openHere >= 3 && days >= 2) {
      out.push({ kind: "persistent", skill, title: `${label} keeps coming back`, detail: `${openHere} exercises are still unresolved across ${days} study days.` });
    }
    if (s.recentAccuracy !== null && s.previousAccuracy !== null) {
      const diff = s.recentAccuracy - s.previousAccuracy;
      if (diff >= 0.2) out.push({ kind: "improving", skill, title: `${label} is improving`, detail: `Accuracy went from ${pct(s.previousAccuracy)} to ${pct(s.recentAccuracy)} over your last 20 answers.` });
      else if (diff <= -0.25) out.push({ kind: "declining", skill, title: `${label} is slipping`, detail: `Accuracy dropped from ${pct(s.previousAccuracy)} to ${pct(s.recentAccuracy)}. A short review will help.` });
    }
    if (s.level === "mastered" && s.lastAt && new Date(s.lastAt).getTime() > twoWeeksAgo) {
      out.push({ kind: "mastered", skill, title: `${label}: mastered`, detail: `${s.correct} correct out of ${s.attempts} answers, with strong recent accuracy.` });
    }
  }
  const order: Insight["kind"][] = ["weak", "persistent", "declining", "improving", "mastered"];
  return out.sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind));
}

function computeStreak(days: { day: string; seconds: number; xp: number }[], today: string) {
  const active = new Set(days.filter((d) => d.seconds >= 60 || d.xp > 0).map((d) => d.day));
  const prevDay = (d: string) => {
    const dt = new Date(d + "T12:00:00Z");
    dt.setUTCDate(dt.getUTCDate() - 1);
    return dt.toISOString().slice(0, 10);
  };
  let cur = 0;
  let d = active.has(today) ? today : prevDay(today);
  while (active.has(d)) {
    cur++;
    d = prevDay(d);
  }
  // best streak over all recorded days
  const sorted = [...active].sort();
  let best = 0;
  let run = 0;
  let prev: string | null = null;
  for (const day of sorted) {
    run = prev && prevDay(day) === prev ? run + 1 : 1;
    best = Math.max(best, run);
    prev = day;
  }
  return { current: cur, best: Math.max(best, cur) };
}

export async function buildState(user: SessionUser): Promise<LearnerState> {
  const conn = db();
  const p = await profileRow(user.id);
  const now = new Date();
  const today = dayOf(now, p.timezone);

  /* lessons */
  const lessonRows = (await conn.all("SELECT * FROM lesson_progress WHERE user_id = ?", user.id)) as {
    lesson_id: string; status: "in_progress" | "completed"; best_score: number; last_score: number; attempts: number; bookmarked: number; completed_at: string | null;
  }[];
  const lessons: LearnerState["lessons"] = {};
  for (const r of lessonRows) lessons[r.lesson_id] = { status: r.status, bestScore: r.best_score, lastScore: r.last_score, attempts: r.attempts, bookmarked: !!r.bookmarked, completedAt: r.completed_at };
  const completedIds = new Set(lessonRows.filter((r) => r.status === "completed").map((r) => r.lesson_id));
  const lessonsCompletedToday = lessonRows.filter((r) => r.completed_at && dayOf(new Date(r.completed_at), p.timezone) === today).length;

  /* cards */
  const cardRows = (await conn.all("SELECT * FROM vocab_cards WHERE user_id = ?", user.id)) as {
    word_id: string; card_json: string; due: string; source: string; custom_json: string | null; note: string | null; added_at: string;
  }[];
  const cards: CardView[] = cardRows
    .filter((r) => r.custom_json || VOCAB_BY_ID[r.word_id])
    .map((r) => {
      const card = JSON.parse(r.card_json) as StoredCard;
      return { wordId: r.word_id, status: statusOf(card), due: r.due, source: r.source, addedAt: r.added_at, note: r.note, custom: r.custom_json ? JSON.parse(r.custom_json) : null, card };
    });
  const dueCount = cards.filter((c) => isDue(c.card, now)).length;

  /* attempts & skills */
  const attempts = (await conn.all("SELECT exercise_id, skill, category, correct, created_at, source, ms FROM attempts WHERE user_id = ? ORDER BY id ASC", user.id)) as {
    exercise_id: string; skill: SkillId; category: MistakeCategory | null; correct: number; created_at: string; source: string; ms: number | null;
  }[];
  const bySkill = new Map<SkillId, typeof attempts>();
  const skillDays = new Map<SkillId, Set<string>>();
  for (const a of attempts) {
    (bySkill.get(a.skill) ?? bySkill.set(a.skill, []).get(a.skill)!).push(a);
    if (!a.correct) (skillDays.get(a.skill) ?? skillDays.set(a.skill, new Set()).get(a.skill)!).add(a.created_at.slice(0, 10));
  }
  const skills: LearnerState["skills"] = {};
  for (const [k, rows] of bySkill) skills[k] = computeSkill(rows);

  /* mistakes */
  const latestByEx = new Map<string, (typeof attempts)[number] & { wrongCount: number; everWrong: boolean; lastWrongAt: string | null }>();
  for (const a of attempts) {
    const prev = latestByEx.get(a.exercise_id);
    latestByEx.set(a.exercise_id, {
      ...a,
      category: a.correct ? prev?.category ?? null : a.category,
      wrongCount: (prev?.wrongCount ?? 0) + (a.correct ? 0 : 1),
      everWrong: (prev?.everWrong ?? false) || !a.correct,
      lastWrongAt: a.correct ? prev?.lastWrongAt ?? null : a.created_at,
    });
  }
  const open: LearnerState["mistakes"]["open"] = [];
  let resolvedRecently = 0;
  const monthAgo = Date.now() - 30 * 86400_000;
  for (const [id, a] of latestByEx) {
    if (!a.correct) open.push({ exerciseId: id, skill: a.skill, category: a.category, lastAt: a.created_at, wrongCount: a.wrongCount });
    else if (a.everWrong && a.lastWrongAt && new Date(a.lastWrongAt).getTime() > monthAgo) resolvedRecently++;
  }
  open.sort((a, b) => b.lastAt.localeCompare(a.lastAt));
  const byCategory: LearnerState["mistakes"]["byCategory"] = {};
  const byCategoryPrev: LearnerState["mistakes"]["byCategoryPrev"] = {};
  const twoWeeks = Date.now() - 14 * 86400_000;
  for (const a of attempts) {
    if (a.correct || !a.category) continue;
    const t = new Date(a.created_at).getTime();
    if (t > twoWeeks) byCategory[a.category] = (byCategory[a.category] ?? 0) + 1;
    else if (t > twoWeeks - 14 * 86400_000) byCategoryPrev[a.category] = (byCategoryPrev[a.category] ?? 0) + 1;
  }

  /* activity */
  const actRows = (await conn.all("SELECT * FROM activity WHERE user_id = ? ORDER BY day ASC", user.id)) as (DayStat & { goal_bonus: number })[];
  const actMap = new Map(actRows.map((r) => [r.day, r]));
  const days: DayStat[] = [];
  for (let i = 27; i >= 0; i--) {
    const d = dayOf(new Date(now.getTime() - i * 86400_000), p.timezone);
    const r = actMap.get(d);
    days.push({ day: d, seconds: r?.seconds ?? 0, xp: r?.xp ?? 0, lessons: r?.lessons ?? 0, reviews: r?.reviews ?? 0, exercises: r?.exercises ?? 0, listening: r?.listening ?? 0, speaking: r?.speaking ?? 0, writing: r?.writing ?? 0 });
  }
  const todayStat = days[days.length - 1];
  const streak = computeStreak(actRows, today);

  /* completions */
  const completions = ((await conn.all("SELECT kind, ref, score, created_at FROM completions WHERE user_id = ? ORDER BY created_at DESC", user.id)) as { kind: string; ref: string; score: number | null; created_at: string }[]).map((c) => ({ kind: c.kind, ref: c.ref, score: c.score, createdAt: c.created_at }));
  const doneRefs = new Set(completions.map((c) => `${c.kind}:${c.ref}`));
  const writingCount = ((await conn.get("SELECT COUNT(*) AS n FROM writing_submissions WHERE user_id = ?", user.id)) as { n: number }).n;

  /* next lesson – the curriculum stays the backbone */
  const startOrder = p.start_lesson ? LESSON_BY_ID[p.start_lesson]?.order ?? 0 : 0;
  const next = ALL_LESSONS.find((l) => l.order >= startOrder && !completedIds.has(l.id)) ?? ALL_LESSONS.find((l) => !completedIds.has(l.id)) ?? null;
  const currentLevel: CefrLevel = next?.level ?? p.level;

  /* daily plan */
  const plan: PlanItem[] = [];
  const goal = p.daily_goal_minutes;
  if (next) {
    plan.push({ id: "lesson", kind: "lesson", title: next.title, detail: `New lesson · ${next.topic}`, minutes: next.minutes, href: `/learn/${next.id}`, done: lessonsCompletedToday > 0 });
  }
  if (dueCount > 0 || todayStat.reviews > 0) {
    plan.push({ id: "review", kind: "review", title: dueCount > 0 ? `Review ${dueCount} word${dueCount === 1 ? "" : "s"}` : "Vocabulary reviewed", detail: "Spaced repetition", minutes: Math.min(10, Math.max(3, Math.ceil(dueCount * 0.4))), href: "/practice/review", done: dueCount === 0 && todayStat.reviews > 0 });
  }
  const weakSkills = (Object.entries(skills) as [SkillId, SkillStat][])
    .filter(([k, s]) => s.attempts >= 3 && s.level !== "mastered" && s.level !== "solid" && topicForSkill(k))
    .sort((a, b) => a[1].mastery - b[1].mastery);
  if (weakSkills[0]) {
    const [k] = weakSkills[0];
    const topic = topicForSkill(k)!;
    const todayOnSkill = attempts.filter((a) => a.skill === k && dayOf(new Date(a.created_at), p.timezone) === today).length;
    plan.push({ id: "grammar", kind: "grammar", title: `Practise: ${SKILL_LABEL[k]}`, detail: "Targeted at your weakest area", minutes: 5, href: `/practice/grammar/${topic.id}`, done: todayOnSkill >= 6 });
  }
  if (open.length >= 3) {
    const fixedToday = attempts.filter((a) => a.source === "mistakes" && a.correct && dayOf(new Date(a.created_at), p.timezone) === today).length;
    plan.push({ id: "mistakes", kind: "mistakes", title: `Fix ${Math.min(open.length, 8)} recent mistakes`, detail: "Retest what you got wrong", minutes: 5, href: "/practice/mistakes", done: fixedToday >= Math.min(open.length, 5) });
  }
  const nextListening = LISTENINGS.find((l) => l.level === currentLevel && !doneRefs.has(`listening:${l.id}`)) ?? LISTENINGS.find((l) => !doneRefs.has(`listening:${l.id}`));
  if (nextListening && completedIds.size > 0) {
    plan.push({ id: "listening", kind: "listening", title: nextListening.title, detail: "Listening lab", minutes: 6, href: `/immersion/listen/${nextListening.id}`, done: todayStat.listening > 0 });
  }
  const nextScenario = SCENARIOS.find((s) => s.level === currentLevel && !doneRefs.has(`scenario:${s.id}`));
  if (nextScenario && completedIds.size >= 2) {
    plan.push({ id: "speaking", kind: "speaking", title: nextScenario.title, detail: "Real-life conversation", minutes: 6, href: `/immersion/scenarios/${nextScenario.id}`, done: todayStat.speaking > 0 });
  }
  // keep the plan realistic for the daily goal: required items first, then trim
  const trimmed: PlanItem[] = [];
  let total = 0;
  for (const item of plan) {
    if (trimmed.length < 2 || total + item.minutes <= goal + 3) {
      trimmed.push(item);
      total += item.minutes;
    }
  }

  /* today's journey: five stops, counted only from what happened today */
  const todayAttempts = attempts.filter((a) => dayOf(new Date(a.created_at), p.timezone) === today);
  const VOCAB_SKILLS = new Set<string>(["vocabulary", "gender", "plural"]);
  const grammarToday = todayAttempts.filter((a) => (GRAMMAR_SKILLS as string[]).includes(a.skill) && !VOCAB_SKILLS.has(a.skill)).length;
  const vocabToday = todayAttempts.filter((a) => VOCAB_SKILLS.has(a.skill)).length + cards.filter((c) => dayOf(new Date(c.addedAt), p.timezone) === today).length;
  const weakTopic = weakSkills[0] ? topicForSkill(weakSkills[0][0]) : undefined;
  const reviewTarget = Math.min(10, dueCount + todayStat.reviews);
  const journey: JourneyStop[] = [
    { id: "grammar", title: "Grammar", detail: weakTopic ? weakTopic.title : next ? next.title : "Grammar trainer", done: grammarToday, target: 8, href: weakTopic ? `/practice/grammar/${weakTopic.id}` : next ? `/learn/${next.id}` : "/practice/grammar" },
    { id: "vocabulary", title: "Words", detail: cards.length ? "Articles and plurals" : "New words from lessons", done: vocabToday, target: 8, href: cards.length ? "/practice/words?mode=articles" : next ? `/learn/${next.id}` : "/vocabulary" },
    { id: "listening", title: "Listening", detail: nextListening ? nextListening.title : "Listening lab", done: todayStat.listening, target: 1, href: nextListening ? `/immersion/listen/${nextListening.id}` : "/immersion" },
    { id: "speaking", title: "Speaking", detail: nextScenario ? nextScenario.title : "Speaking practice", done: todayStat.speaking, target: 1, href: nextScenario ? `/immersion/scenarios/${nextScenario.id}` : "/immersion/speak" },
    { id: "review", title: "Review", detail: dueCount ? `${dueCount} word${dueCount === 1 ? "" : "s"} due` : cards.length ? "Nothing due" : "No words yet", done: todayStat.reviews, target: reviewTarget, href: "/practice/review" },
  ];

  /* one recommendation, with the evidence for it */
  let challenge: Challenge | null = null;
  if (weakSkills[0] && weakTopic) {
    const [k, st] = weakSkills[0];
    const recent = bySkill.get(k)!.slice(-10);
    const wrong = recent.filter((a) => !a.correct).length;
    challenge = {
      title: SKILL_LABEL[k],
      why: wrong > 0 ? `${wrong} of your last ${recent.length} answers here were wrong. Of everything you've practised, this is the shakiest (${Math.round(st.mastery * 100)}% mastery).` : `Of everything you've practised, this is the shakiest (${Math.round(st.mastery * 100)}% mastery).`,
      href: `/practice/grammar/${weakTopic.id}`,
      skill: k,
    };
  } else if (open.length >= 3) {
    challenge = { title: "Old mistakes", why: `${open.length} answers you got wrong are still open. Get each one right once and it leaves the list.`, href: "/practice/mistakes", skill: null };
  }

  /* vocabulary growth */
  const addedByDay = new Map<string, number>();
  for (const c of cards) {
    const d = dayOf(new Date(c.addedAt), p.timezone);
    addedByDay.set(d, (addedByDay.get(d) ?? 0) + 1);
  }
  const wordsAdded = days.map((d) => addedByDay.get(d.day) ?? 0);

  /* totals */
  const a1 = LEVELS[0].units.flatMap((u) => u.lessons);
  const a2 = LEVELS[1].units.flatMap((u) => u.lessons);
  const reviews30 = (await conn.all("SELECT rating FROM review_logs WHERE user_id = ? AND created_at > ?", user.id, new Date(monthAgo).toISOString())) as { rating: string }[];
  const weekAgo = Date.now() - 7 * 86400_000;
  const acc = (from: number, to: number) => {
    const xs = attempts.filter((a) => {
      const t = new Date(a.created_at).getTime();
      return t > from && t <= to;
    });
    return xs.length >= 5 ? xs.reduce((s, a) => s + a.correct, 0) / xs.length : null;
  };
  const totals: LearnerState["totals"] = {
    lessonsCompleted: completedIds.size,
    a1Completed: a1.filter((l) => completedIds.has(l.id)).length,
    a1Total: a1.length,
    a2Completed: a2.filter((l) => completedIds.has(l.id)).length,
    a2Total: a2.length,
    wordsKnown: cards.filter((c) => c.status === "review" || c.status === "mastered").length,
    wordsInReview: cards.length,
    retention30d: reviews30.length >= 5 ? reviews30.filter((r) => r.rating !== "again").length / reviews30.length : null,
    reviews30d: reviews30.length,
    grammarMastered: GRAMMAR_SKILLS.filter((s) => skills[s]?.level === "mastered" || skills[s]?.level === "solid").length,
    grammarTotal: GRAMMAR_SKILLS.length,
    listeningDone: new Set(completions.filter((c) => c.kind === "listening").map((c) => c.ref)).size,
    speakingDone: completions.filter((c) => c.kind === "scenario" || c.kind === "conversation" || c.kind === "pronunciation").length,
    writingDone: writingCount,
    accuracy7d: acc(weekAgo, Date.now()),
    accuracyPrev7d: acc(weekAgo - 7 * 86400_000, weekAgo),
  };

  /* achievements */
  const earned = new Map(((await conn.all("SELECT key, earned_at FROM achievements WHERE user_id = ?", user.id)) as { key: string; earned_at: string }[]).map((r) => [r.key, r.earned_at]));
  const totalReviews = ((await conn.get("SELECT COUNT(*) AS n FROM review_logs WHERE user_id = ?", user.id)) as { n: number }).n;
  const conditions: Record<string, boolean> = {
    "first-lesson": totals.lessonsCompleted >= 1,
    "lessons-10": totals.lessonsCompleted >= 10,
    "lessons-30": totals.lessonsCompleted >= 30,
    "a1-complete": totals.a1Completed === totals.a1Total,
    "a2-complete": totals.a2Completed === totals.a2Total,
    "streak-3": streak.best >= 3,
    "streak-7": streak.best >= 7,
    "streak-30": streak.best >= 30,
    "words-50": totals.wordsKnown >= 50,
    "words-200": totals.wordsKnown >= 200,
    "reviews-100": totalReviews >= 100,
    "first-writing": writingCount >= 1,
    "first-scenario": completions.some((c) => c.kind === "scenario"),
    "grammar-5": totals.grammarMastered >= 5,
    "mistakes-10": resolvedRecently >= 10,
  };
  for (const [key, ok] of Object.entries(conditions)) {
    if (ok && !earned.has(key)) {
      const at = nowIso();
      (await conn.run("INSERT OR IGNORE INTO achievements (user_id, key, earned_at) VALUES (?, ?, ?)", user.id, key, at));
      earned.set(key, at);
    }
  }

  return {
    user,
    profile: {
      level: p.level,
      startLesson: p.start_lesson,
      dailyGoalMinutes: p.daily_goal_minutes,
      explanationLang: p.explanation_lang,
      timezone: p.timezone,
      onboarded: !!p.onboarded,
      xp: p.xp,
      ttsRate: p.tts_rate,
      placement: p.placement_json ? JSON.parse(p.placement_json) : null,
    },
    lessons,
    cards,
    dueCount,
    skills,
    mistakes: { byCategory, byCategoryPrev, open: open.slice(0, 60), resolvedRecently },
    insights: buildInsights(skills, open, skillDays).slice(0, 6),
    today: { ...todayStat, goalMet: todayStat.seconds >= goal * 60 },
    days,
    streak,
    nextLessonId: next?.id ?? null,
    plan: trimmed,
    journey,
    challenge,
    wordsAdded,
    achievements: [...earned].map(([key, earnedAt]) => ({ key, earnedAt })),
    completions: completions.slice(0, 200),
    totals,
    ai: { configured: !!process.env.ANTHROPIC_API_KEY, model: process.env.ANTHROPIC_MODEL?.trim() || "claude-opus-5-5" },
    mail: { configured: !!process.env.SMTP_URL },
  };
}



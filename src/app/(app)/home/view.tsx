"use client";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Check, TrendingUp, TrendingDown, AlertTriangle, Award, RefreshCcw, ArrowRight } from "lucide-react";
import { useLearner } from "@/components/learner";
import { ButtonLink, Progress, useMounted } from "@/components/ui";
import { Wortel, type WortelPose } from "@/components/wortel";
import { Vignette, UNIT_ART } from "@/components/illustrations";
import { LESSON_BY_ID, UNIT_BY_ID } from "@/content/curriculum";
import { ACHIEVEMENT_BY_KEY } from "@/content/achievements";
import { cx } from "@/lib/client/api";
import type { Insight, LearnerState } from "@/lib/types";

const INSIGHT_ICON: Record<Insight["kind"], { icon: typeof Check; cls: string }> = {
  weak: { icon: AlertTriangle, cls: "text-warn" },
  persistent: { icon: RefreshCcw, cls: "text-bad" },
  declining: { icon: TrendingDown, cls: "text-bad" },
  improving: { icon: TrendingUp, cls: "text-good" },
  mastered: { icon: Award, cls: "text-brand" },
};

const STREAK_MILESTONES = [3, 7, 14, 21, 30, 50, 100, 150, 200, 365];

/** Chooses Wortel's pose and line from what actually happened, most notable event first. */
function wortelMoment(state: LearnerState, hour: number | null): { pose: WortelPose; line: string } {
  const activeToday = state.today.seconds >= 60 || state.today.xp > 0;
  const next = state.nextLessonId ? LESSON_BY_ID[state.nextLessonId] : null;
  if (state.totals.lessonsCompleted === 1 && state.today.lessons > 0) return { pose: "celebrating", line: "First lesson done. The second one is easier to start." };
  if (state.today.goalMet) return { pose: "celebrating", line: "That's today's goal. Anything more is extra." };
  if (activeToday && STREAK_MILESTONES.includes(state.streak.current)) return { pose: "backpack", line: `${state.streak.current} days in a row.` };
  if (state.totals.lessonsCompleted === 0) return { pose: "welcome", line: next ? `Hallo, I'm Wortel. Lesson 1 takes about ${next.minutes} minutes.` : "Hallo, I'm Wortel." };
  if (hour !== null && (hour >= 23 || hour < 5)) return { pose: "sleeping", line: "Spät, oder? A short review is enough tonight." };
  if (state.dueCount > 0) return { pose: "card", line: `${state.dueCount} word${state.dueCount === 1 ? " is" : "s are"} due for review.` };
  if (state.challenge) return { pose: "thinking", line: "Something keeps tripping you up. It's further down." };
  return { pose: "pointing", line: "Next lesson's ready." };
}

function greeting(h: number | null) {
  if (h === null) return "Hallo";
  if (h < 11) return "Guten Morgen";
  if (h < 18) return "Guten Tag";
  return "Guten Abend";
}

export function HomeView() {
  const { state } = useLearner();
  const mounted = useMounted();
  const reduce = useReducedMotion();
  if (!state) return null;
  const hour = mounted ? new Date().getHours() : null;
  const dateDe = mounted ? new Date().toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" }) : "";
  const next = state.nextLessonId ? LESSON_BY_ID[state.nextLessonId] : null;
  const unit = next ? UNIT_BY_ID[next.unitId] : null;
  const inProgress = next && state.lessons[next.id]?.status === "in_progress";
  const moment = wortelMoment(state, hour);
  const levelId = next?.level ?? state.profile.level;
  const levelCount = levelId === "A2" ? [state.totals.a2Completed, state.totals.a2Total] : [state.totals.a1Completed, state.totals.a1Total];
  const recentAch = [...state.achievements].sort((a, b) => b.earnedAt.localeCompare(a.earnedAt)).slice(0, 3);
  const lessonNo = next && unit ? unit.lessons.findIndex((l) => l.id === next.id) + 1 : 0;

  return (
    <div className="space-y-16">
      {/* ---------- Hero: greeting on the left, this unit's booklet on the right ---------- */}
      <section className="grid items-start gap-10 md:grid-cols-[1fr_300px]" aria-labelledby="hello">
        <div className="pt-2">
          <p className="de text-[17px] italic text-muted" lang="de" suppressHydrationWarning>
            {dateDe || "\u00a0"}
          </p>
          <h1 id="hello" className="display mt-4 text-[52px] sm:text-[84px]">
            {greeting(hour)},<br />
            {state.user.name}.
          </h1>
          {next ? (
            <p className="mt-6 max-w-[34ch] text-[19px] leading-snug text-ink-2">
              {inProgress ? "You stopped halfway through " : "Next up: "}
              <span className="marker font-semibold text-ink">{next.title}</span>. About {next.minutes} minutes.
            </p>
          ) : (
            <p className="mt-6 max-w-[34ch] text-[19px] leading-snug text-ink-2">Every lesson in A1 and A2 is done. Reviews and the immersion pages keep it from fading.</p>
          )}
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            {next ? (
              <ButtonLink href={`/learn/${next.id}`} variant="accent" size="lg">
                {inProgress ? "Pick up where you left off" : state.totals.lessonsCompleted === 0 ? "Start lesson 1" : "Start the lesson"}
              </ButtonLink>
            ) : (
              <ButtonLink href="/practice" variant="accent" size="lg">
                Go to practice
              </ButtonLink>
            )}
            {state.dueCount > 0 && (
              <Link href="/practice/review" className="text-[16px] font-semibold underline decoration-[1.5px] underline-offset-[5px] hover:decoration-accent">
                Review {state.dueCount} word{state.dueCount === 1 ? "" : "s"} first
              </Link>
            )}
          </div>
        </div>

        {next && unit ? (
          <div className="relative mx-auto w-full max-w-[230px] sm:max-w-[300px] md:mx-0">
            <Link href={`/learn/${next.id}`} className="group block" aria-label={`Unit ${unit.number}: ${unit.title}. Open lesson ${lessonNo}.`}>
              <Booklet unit={unit} level={next.level} done={unit.lessons.filter((l) => state.lessons[l.id]?.status === "completed").length} current={lessonNo} />
            </Link>
            <motion.div initial={reduce ? false : { y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25, type: "spring", stiffness: 200, damping: 16 }} className="absolute -bottom-10 -left-16 hidden sm:block">
              <Wortel pose={moment.pose} size={118} />
            </motion.div>
            <p className="mt-4 text-[14px] leading-snug text-ink-2 sm:ml-14 sm:mt-5" role="status">
              <span className="font-semibold">Wortel:</span> {moment.line}
            </p>
          </div>
        ) : (
          <Wortel pose={moment.pose} size={200} className="mx-auto" />
        )}
      </section>

      {/* ---------- Today + what needs another look ---------- */}
      <section className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <TodayList state={state} />
        <Challenge state={state} />
      </section>

      {/* ---------- The week ---------- */}
      <section aria-labelledby="week">
        <div className="mb-5 flex items-baseline justify-between gap-3 border-b-[1.5px] border-ink pb-2">
          <h2 id="week" className="display text-[34px]">
            This week
          </h2>
          <Link href="/progress" className="text-sm font-semibold underline underline-offset-4">
            All progress
          </Link>
        </div>
        <div className="grid gap-x-12 gap-y-10 sm:grid-cols-3">
          <Figure value={Math.floor(state.today.seconds / 60)} unit={`of ${state.profile.dailyGoalMinutes} min today`} note={state.today.goalMet ? "Goal reached." : `${Math.max(0, state.profile.dailyGoalMinutes - Math.floor(state.today.seconds / 60))} minutes left for your goal.`}>
            <Bar value={state.today.seconds / 60 / state.profile.dailyGoalMinutes} />
          </Figure>
          <Figure value={state.streak.current} unit={state.streak.current === 1 ? "day in a row" : "days in a row"} note={state.streak.best > state.streak.current ? `Your best is ${state.streak.best}.` : state.streak.current > 0 ? "That's your best so far." : "Study for a minute today to start one."}>
            <StreakWeek state={state} />
          </Figure>
          <VocabGrowth state={state} />
        </div>
        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <ActivityCalendar state={state} />
          <div>
            <h3 className="serif text-[20px]">What your answers show</h3>
            {state.insights.length ? (
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {state.insights.slice(0, 4).map((i) => {
                  const { icon: Icon, cls } = INSIGHT_ICON[i.kind];
                  return (
                    <li key={i.kind + i.skill} className="flex gap-3 py-3">
                      <Icon className={cx("mt-0.5 size-4 shrink-0", cls)} aria-hidden />
                      <div>
                        <p className="font-semibold">{i.title}</p>
                        <p className="text-sm text-muted">{i.detail}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-3 max-w-[46ch] text-[15px] text-ink-2">Nothing yet. Answer a few dozen exercises and this fills in with what you keep missing and what's getting better, all counted from your own answers.</p>
            )}
            {recentAch.length > 0 && (
              <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <Award className="size-4 text-accent" aria-hidden />
                {recentAch.map((a) => (
                  <span key={a.key} className="de font-medium">
                    {ACHIEVEMENT_BY_KEY[a.key]?.title}
                  </span>
                ))}
              </p>
            )}
            <p className="mt-8 text-sm font-semibold">
              {levelId}: {levelCount[0]} of {levelCount[1]} lessons done
            </p>
            <Progress value={levelCount[0] / levelCount[1]} className="mt-2 max-w-sm" label="Level progress" />
          </div>
        </div>
      </section>
    </div>
  );
}

/** The current unit drawn as a yellow exercise booklet (A1) or a blue one (A2). */
export function Booklet({ unit, level, done, current }: { unit: { id: string; number: number; title: string; titleDe?: string; lessons: unknown[] }; level: string; done: number; current?: number }) {
  const a2 = level === "A2";
  return (
    <div className={cx("relative aspect-[3/4] w-full border-[1.5px] border-[#1e2023] p-3 transition-transform group-hover:-translate-y-1 group-hover:rotate-[-0.6deg]", a2 ? "bg-[#1f4bb8] text-white" : "bg-butter text-[#1e2023]")}>
      <div className={cx("flex h-full flex-col border p-4", a2 ? "border-white/70" : "border-[#1e2023]/80")}>
        <p className="flex items-baseline justify-between text-[13px] font-semibold">
          <span>Heft {unit.number}</span>
          <span>{level}</span>
        </p>
        <p className="display mt-4 text-[30px] leading-[1.02]">{unit.title}</p>
        {unit.titleDe && <p className="de mt-2 text-[15px] italic opacity-85" lang="de">{unit.titleDe}</p>}
        <div className={cx("mt-auto grid place-items-center self-center rounded-full p-3", a2 ? "bg-white" : "bg-white/70")}>
          <Vignette name={UNIT_ART[unit.id]} size={76} />
        </div>
        <div className="mt-4 flex items-center gap-1.5" aria-label={`${done} of ${unit.lessons.length} lessons done`}>
          {unit.lessons.map((_, i) => (
            <span key={i} className={cx("h-2.5 flex-1 border", a2 ? "border-white" : "border-[#1e2023]", i < done && (a2 ? "bg-white" : "bg-[#1e2023]"), current === i + 1 && i >= done && "border-dashed")} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Figure({ value, unit, note, children }: { value: number; unit: string; note: string; children?: React.ReactNode }) {
  return (
    <div>
      <p className="flex items-baseline gap-2">
        <span className="display text-[56px] tabular-nums">{value}</span>
        <span className="text-[15px] font-medium text-ink-2">{unit}</span>
      </p>
      <div className="mt-3">{children}</div>
      <p className="mt-2 text-sm text-muted">{note}</p>
    </div>
  );
}

function Bar({ value }: { value: number }) {
  const v = Math.max(0, Math.min(1, value));
  return (
    <div className="h-[22px] border-[1.5px] border-ink" role="progressbar" aria-valuenow={Math.round(v * 100)} aria-valuemin={0} aria-valuemax={100} aria-label="Today's goal">
      <div className="h-full bg-butter" style={{ width: `${v * 100}%` }} />
    </div>
  );
}

/* ---------- Today: a to-do list written on the page; finished lines get crossed out in red ---------- */

function TodayList({ state }: { state: LearnerState }) {
  const stops = state.journey;
  const counted = stops.filter((s) => s.target > 0);
  const doneCount = counted.filter((s) => s.done >= s.target).length;
  return (
    <section aria-labelledby="today">
      <div className="mb-2 flex items-baseline justify-between gap-3 border-b-[1.5px] border-ink pb-2">
        <h2 id="today" className="display text-[34px]">
          Today
        </h2>
        <p className="text-sm font-medium text-ink-2">
          {doneCount} of {counted.length} done
        </p>
      </div>
      <ol>
        {stops.map((s) => {
          const done = s.target > 0 && s.done >= s.target;
          const none = s.target === 0;
          return (
            <li key={s.id} className="border-b border-line">
              <Link href={s.href} className="group flex items-center gap-4 py-3.5">
                <span className={cx("grid size-[22px] shrink-0 place-items-center border-[1.5px]", done ? "border-accent text-accent" : "border-ink")} aria-hidden>
                  {done && <Check className="size-4" strokeWidth={3.2} />}
                </span>
                <span className="w-[92px] shrink-0 text-[17px] font-semibold">
                  <span className={cx(done && "struck")}>{s.title}</span>
                </span>
                <span className={cx("hidden min-w-0 flex-1 truncate text-[15px] text-ink-2 sm:block", done && "text-muted")}>{s.detail}</span>
                <span className="flex-1 sm:hidden" />
                <span className={cx("shrink-0 text-sm tabular-nums", done ? "font-semibold text-accent" : "text-muted")}>
                  {none ? "" : done ? "done" : `${Math.min(s.done, s.target)}/${s.target}`}
                  <span className="sr-only">{done ? " (completed)" : ""}</span>
                </span>
                <ArrowRight className="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-ink" aria-hidden />
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** The one topic that needs work, written up like a teacher's note in the margin. */
function Challenge({ state }: { state: LearnerState }) {
  const c = state.challenge;
  return (
    <aside className="self-start border-l-[3px] border-accent pl-6" aria-labelledby="challenge">
      <p id="challenge" className="text-[15px] font-semibold text-accent">
        Worth another look
      </p>
      {c ? (
        <>
          <h2 className="display mt-2 text-[34px]">{c.title}</h2>
          <p className="mt-3 text-[16px] leading-relaxed text-ink-2">{c.why}</p>
          <ButtonLink href={c.href} variant="primary" className="mt-5">
            Practise this
          </ButtonLink>
        </>
      ) : (
        <>
          <h2 className="display mt-2 text-[30px]">Nothing yet.</h2>
          <p className="mt-3 text-[16px] leading-relaxed text-ink-2">Once you've answered a few exercises on a topic, the one you get wrong most will show up here, with the numbers.</p>
        </>
      )}
    </aside>
  );
}

const WEEKDAY = ["M", "T", "W", "T", "F", "S", "S"];

function StreakWeek({ state }: { state: LearnerState }) {
  const last7 = state.days.slice(-7);
  return (
    <ol className="flex gap-0" aria-label="Last 7 days">
      {last7.map((d) => {
        const on = d.seconds >= 60 || d.xp > 0;
        const wd = (new Date(d.day + "T12:00:00Z").getUTCDay() + 6) % 7;
        return (
          <li key={d.day} className="flex flex-col items-center">
            <span className={cx("grid size-[22px] place-items-center border-[1.5px] border-ink -ml-[1.5px] first:ml-0", on && "bg-ink text-paper")} title={`${d.day}: ${on ? "studied" : "no study"}`}>
              {on && <Check className="size-3.5" strokeWidth={3} aria-hidden />}
            </span>
            <span className="mt-1 text-[11px] text-muted">{WEEKDAY[wd]}</span>
            <span className="sr-only">{on ? "studied" : "no study"}</span>
          </li>
        );
      })}
    </ol>
  );
}

function VocabGrowth({ state }: { state: LearnerState }) {
  const total = state.cards.length;
  const added = state.wordsAdded;
  const start = total - added.reduce((a, b) => a + b, 0);
  const cum: number[] = [];
  added.reduce((acc, n) => (cum.push(acc + n), acc + n), start);
  const max = Math.max(cum[cum.length - 1] ?? 0, 5);
  const W = 220;
  const H = 44;
  const pts = cum.map((v, i) => [(i / (cum.length - 1)) * W, H - (v / max) * (H - 6) - 3]);
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const last = pts[pts.length - 1];
  const thisWeek = added.slice(-7).reduce((a, b) => a + b, 0);
  return (
    <div>
      <p className="flex items-baseline gap-2">
        <span className="display text-[56px] tabular-nums">{total}</span>
        <span className="text-[15px] font-medium text-ink-2">{total === 1 ? "word in your deck" : "words in your deck"}</span>
      </p>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 h-11 w-full max-w-[260px] overflow-visible" role="img" aria-label={`Words in your deck over the last 28 days: from ${start} to ${total}.`}>
        <path d={d} fill="none" stroke="var(--ink)" strokeWidth={2} strokeLinejoin="round" />
        {last && <circle cx={last[0]} cy={last[1]} r={4.5} fill="var(--butter)" stroke="var(--ink)" strokeWidth={1.5} />}
      </svg>
      <p className="mt-2 text-sm text-muted">{thisWeek ? `${thisWeek} added this week.` : total ? "None added this week." : "Words from lessons land here."}</p>
    </div>
  );
}

/** 28 days, one square of the grid each. Darker means closer to the daily goal. */
function ActivityCalendar({ state }: { state: LearnerState }) {
  const goal = state.profile.dailyGoalMinutes;
  const days = state.days;
  const firstWd = (new Date(days[0].day + "T12:00:00Z").getUTCDay() + 6) % 7;
  const cells: (typeof days[number] | null)[] = [...Array(firstWd).fill(null), ...days];
  const LEVELS = [
    { bg: "var(--surface)", label: "No study" },
    { bg: "var(--butter-soft)", label: "Under half your goal" },
    { bg: "var(--butter)", label: "Half or more" },
    { bg: "var(--ink)", label: "Goal reached" },
  ];
  const shade = (s: number) => {
    const m = s / 60;
    return LEVELS[m < 1 ? 0 : m < goal / 2 ? 1 : m < goal ? 2 : 3];
  };
  return (
    <div>
      <h3 className="serif text-[20px]">The last four weeks</h3>
      <div className="mt-4 flex flex-wrap gap-6">
        <div>
          <div className="mb-1 grid grid-cols-7 text-center text-[11px] text-muted" aria-hidden>
            {WEEKDAY.map((w, i) => (
              <span key={i} className="w-[30px]">
                {w}
              </span>
            ))}
          </div>
          <ol className="grid grid-cols-7 border-l-[1.5px] border-t-[1.5px] border-ink" aria-label="Study minutes per day, last 28 days">
            {cells.map((d, i) => {
              if (!d) return <li key={`e${i}`} aria-hidden className="size-[30px] border-b-[1.5px] border-r-[1.5px] border-ink bg-surface-2" />;
              const s = shade(d.seconds);
              const mins = Math.round(d.seconds / 60);
              return (
                <li key={d.day} className="size-[30px] border-b-[1.5px] border-r-[1.5px] border-ink" style={{ background: s.bg }} title={`${d.day}: ${mins} min`}>
                  <span className="sr-only">
                    {d.day}: {mins} minutes, {s.label}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
        <ul className="space-y-2 self-end text-[13px] text-ink-2">
          {LEVELS.map((l) => (
            <li key={l.label} className="flex items-center gap-2">
              <span className="size-3.5 border-[1.5px] border-ink" style={{ background: l.bg }} aria-hidden />
              {l.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

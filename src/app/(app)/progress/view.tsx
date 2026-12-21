"use client";
import { useState } from "react";
import { Award, TrendingUp, TrendingDown, Minus, Table2, BarChart3 } from "lucide-react";
import { useLearner } from "@/components/learner";
import { PageHeader, LocalTime, Card, SectionTitle, Progress, Badge, EmptyState, ButtonLink } from "@/components/ui";
import { SKILL_LABEL, CATEGORY_LABEL } from "@/content/skills";
import { ACHIEVEMENTS } from "@/content/achievements";
import type { DayStat, LearnerState, SkillStat } from "@/lib/types";
import type { MistakeCategory, SkillId } from "@/content/types";
import { cx } from "@/lib/client/api";

const pct = (x: number | null) => (x === null ? "–" : `${Math.round(x * 100)}%`);
const sum = (xs: DayStat[], k: keyof DayStat) => xs.reduce((n, d) => n + (d[k] as number), 0);

function Stat({ label, value, sub }: { label: string; value: string | number; sub?: string }) {
  return (
    <div>
      <p className="display text-[28px] leading-tight tabular-nums tracking-[-0.01em]">{value}</p>
      <p className="text-sm text-ink-2">{label}</p>
      {sub && <p className="text-xs text-muted">{sub}</p>}
    </div>
  );
}

export function ProgressView() {
  const { state } = useLearner();
  if (!state) return null;
  const t = state.totals;
  const empty = t.lessonsCompleted === 0 && state.days.every((d) => d.seconds === 0 && d.exercises === 0);
  return (
    <div className="space-y-10">
      <PageHeader title="Progress" description="Counted from what you've actually done here. Nothing is estimated." />
      {empty && (
        <EmptyState pose="welcome" title="No activity yet" action={<ButtonLink href="/learn">Start your first lesson</ButtonLink>}>
          Your study time, accuracy, skills and vocabulary will appear here as soon as you begin.
        </EmptyState>
      )}

      <section className="grid grid-cols-2 gap-x-6 gap-y-7 border-y border-line py-7 sm:grid-cols-4">
        <Stat label="A1 lessons" value={`${t.a1Completed}/${t.a1Total}`} />
        <Stat label="A2 lessons" value={`${t.a2Completed}/${t.a2Total}`} />
        <Stat label="Words known" value={t.wordsKnown} sub={`${t.wordsInReview} in your deck`} />
        <Stat label="Day streak" value={state.streak.current} sub={`best ${state.streak.best}`} />
        <Stat label="Review recall (30 days)" value={pct(t.retention30d)} sub={`${t.reviews30d} reviews`} />
        <Stat label="Grammar topics solid" value={`${t.grammarMastered}/${t.grammarTotal}`} />
        <Stat label="Accuracy (7 days)" value={pct(t.accuracy7d)} sub={t.accuracyPrev7d !== null ? `previous 7 days ${pct(t.accuracyPrev7d)}` : undefined} />
        <Stat label="XP" value={state.profile.xp} />
      </section>

      <WeeklyReport state={state} />
      <ActivityChart days={state.days} goal={state.profile.dailyGoalMinutes} />

      <div className="grid gap-8 lg:grid-cols-2">
        <MistakeBreakdown state={state} />
        <VocabBreakdown state={state} />
      </div>

      <SkillsTable skills={state.skills} />

      <section>
        <SectionTitle>Achievements</SectionTitle>
        <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((a) => {
            const got = state.achievements.find((x) => x.key === a.key);
            return (
              <div key={a.key} className={cx("flex items-start gap-3", !got && "opacity-60")}>
                <span className={cx("grid size-11 shrink-0 place-items-center rounded-full border-2", got ? "border-[var(--fox-line)] bg-butter text-[var(--fox-line)] shadow-[2px_2px_0_var(--fox-line)]" : "border-dashed border-line-strong text-muted")}>
                  <Award className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="de font-medium">{a.title}</p>
                  <p className="text-sm text-muted">{a.description}</p>
                  {got ? <p className="mt-0.5 text-xs font-medium text-brand">Earned <LocalTime value={got.earnedAt} /></p> : <span className="sr-only">Not earned yet</span>}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function WeeklyReport({ state }: { state: LearnerState }) {
  const thisWeek = state.days.slice(-7);
  const lastWeek = state.days.slice(-14, -7);
  const mins = Math.round(sum(thisWeek, "seconds") / 60);
  const minsPrev = Math.round(sum(lastWeek, "seconds") / 60);
  const activeDays = thisWeek.filter((d) => d.seconds >= 60 || d.xp > 0).length;
  const rows: [string, number, number][] = [
    ["Study minutes", mins, minsPrev],
    ["Lessons", sum(thisWeek, "lessons"), sum(lastWeek, "lessons")],
    ["Exercises answered", sum(thisWeek, "exercises"), sum(lastWeek, "exercises")],
    ["Words reviewed", sum(thisWeek, "reviews"), sum(lastWeek, "reviews")],
    ["Listening sessions", sum(thisWeek, "listening"), sum(lastWeek, "listening")],
    ["Speaking sessions", sum(thisWeek, "speaking"), sum(lastWeek, "speaking")],
    ["Texts written", sum(thisWeek, "writing"), sum(lastWeek, "writing")],
  ];
  const improving = state.insights.filter((i) => i.kind === "improving");
  const weak = state.insights.filter((i) => i.kind === "weak" || i.kind === "persistent" || i.kind === "declining");
  return (
    <section>
      <SectionTitle>This week</SectionTitle>
      <Card className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="text-[15px] leading-relaxed text-ink-2">
            You studied on <strong className="text-ink">{activeDays} of the last 7 days</strong> for {mins} minutes in total
            {minsPrev > 0 ? (mins >= minsPrev ? `, up from ${minsPrev} the week before.` : `, down from ${minsPrev} the week before.`) : "."}{" "}
            {state.totals.accuracy7d !== null && `Your answers were ${pct(state.totals.accuracy7d)} correct${state.totals.accuracyPrev7d !== null ? ` (previous week ${pct(state.totals.accuracyPrev7d)})` : ""}.`}
          </p>
          {improving.length > 0 && (
            <p className="mt-3 text-sm">
              <span className="font-medium text-good">Improving: </span>
              {improving.map((i) => SKILL_LABEL[i.skill]).join(", ")}
            </p>
          )}
          {weak.length > 0 && (
            <p className="mt-1 text-sm">
              <span className="font-medium text-warn">Focus next: </span>
              {weak.map((i) => SKILL_LABEL[i.skill]).join(", ")}
            </p>
          )}
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-muted">
              <th className="pb-2 font-medium">Activity</th>
              <th className="pb-2 text-right font-medium">This week</th>
              <th className="pb-2 text-right font-medium">Last week</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([l, a, b]) => (
              <tr key={l} className="border-t border-line">
                <td className="py-1.5">{l}</td>
                <td className="py-1.5 text-right font-medium tabular-nums">{a}</td>
                <td className="py-1.5 text-right tabular-nums text-muted">{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </section>
  );
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function ActivityChart({ days, goal }: { days: DayStat[]; goal: number }) {
  const [table, setTable] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const mins = days.map((d) => Math.round(d.seconds / 60));
  const max = Math.max(goal * 1.25, ...mins, 5);
  const H = 160;
  const fmt = (d: string) => { const [, m, day] = d.split("-").map(Number); return `${MONTHS[m - 1]} ${day}`; };
  return (
    <section>
      <SectionTitle
        action={
          <button onClick={() => setTable((x) => !x)} className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink" aria-pressed={table}>
            {table ? <BarChart3 className="size-4" /> : <Table2 className="size-4" />} {table ? "Chart" : "Table"}
          </button>
        }
      >
        Study time, last 28 days
      </SectionTitle>
      <Card className="p-5">
        {table ? (
          <div className="max-h-72 overflow-y-auto">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-surface text-left text-muted">
                <tr>
                  <th className="py-1 font-medium">Day</th>
                  <th className="py-1 text-right font-medium">Minutes</th>
                  <th className="py-1 text-right font-medium">Exercises</th>
                  <th className="py-1 text-right font-medium">Reviews</th>
                  <th className="py-1 text-right font-medium">XP</th>
                </tr>
              </thead>
              <tbody>
                {[...days].reverse().map((d) => (
                  <tr key={d.day} className="border-t border-line tabular-nums">
                    <td className="py-1">{fmt(d.day)}</td>
                    <td className="py-1 text-right">{Math.round(d.seconds / 60)}</td>
                    <td className="py-1 text-right">{d.exercises}</td>
                    <td className="py-1 text-right">{d.reviews}</td>
                    <td className="py-1 text-right">{d.xp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="relative">
            <div className="relative flex items-end gap-[3px]" style={{ height: H }} onMouseLeave={() => setHover(null)}>
              <div className="pointer-events-none absolute inset-x-0 border-t border-dashed border-line-strong" style={{ bottom: (goal / max) * H }}>
                <span className="absolute -top-5 right-0 bg-surface pl-1 text-xs text-muted">goal {goal} min</span>
              </div>
              {mins.map((m, i) => (
                <button
                  key={days[i].day}
                  className="group relative flex h-full flex-1 items-end focus:outline-none"
                  onMouseEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  aria-label={`${fmt(days[i].day)}: ${m} minutes`}
                >
                  <span className={cx("w-full rounded-t-[4px] transition-colors", m >= goal ? "bg-brand" : "bg-brand/45", hover === i && "brightness-90")} style={{ height: m ? Math.max(3, (m / max) * H) : 0 }} />
                  {m === 0 && <span className="absolute bottom-0 h-[2px] w-full rounded bg-line" />}
                </button>
              ))}
            </div>
            <div className="mt-2 flex justify-between text-xs text-muted">
              <span>{fmt(days[0].day)}</span>
              <span>{fmt(days[13].day)}</span>
              <span>Today</span>
            </div>
            {hover !== null && (
              <div className="pointer-events-none absolute -top-2 rounded-[3px] border border-line bg-surface px-3 py-2 text-xs" style={{ left: `clamp(0px, calc(${(hover / 27) * 100}% - 60px), calc(100% - 140px))` }}>
                <p className="font-medium text-ink">{fmt(days[hover].day)}</p>
                <p className="text-ink-2">
                  {mins[hover]} min · {days[hover].exercises} exercises · {days[hover].reviews} reviews
                </p>
              </div>
            )}
          </div>
        )}
        <p className="mt-3 text-xs text-muted">Only active time counts: the app must be open and in use. Darker bars met your daily goal.</p>
      </Card>
    </section>
  );
}

function MistakeBreakdown({ state }: { state: LearnerState }) {
  const cats = Object.keys({ ...state.mistakes.byCategory, ...state.mistakes.byCategoryPrev }) as MistakeCategory[];
  const rows = cats.map((c) => ({ c, now: state.mistakes.byCategory[c] ?? 0, prev: state.mistakes.byCategoryPrev[c] ?? 0 })).sort((a, b) => b.now - a.now);
  const max = Math.max(1, ...rows.map((r) => Math.max(r.now, r.prev)));
  return (
    <section>
      <SectionTitle>Mistakes by type, last 14 days</SectionTitle>
      <Card className="p-5">
        {rows.length === 0 ? (
          <p className="text-sm text-muted">No mistakes recorded in the last four weeks.</p>
        ) : (
          <ul className="space-y-3">
            {rows.map((r) => (
              <li key={r.c}>
                <div className="flex items-center justify-between text-sm">
                  <span>{CATEGORY_LABEL[r.c]}</span>
                  <span className="flex items-center gap-1.5 tabular-nums">
                    {r.now}
                    {r.prev > 0 || r.now > 0 ? r.now < r.prev ? <TrendingDown className="size-3.5 text-good" aria-label="fewer than before" /> : r.now > r.prev ? <TrendingUp className="size-3.5 text-bad" aria-label="more than before" /> : <Minus className="size-3.5 text-muted" aria-label="same as before" /> : null}
                    <span className="text-xs text-muted">(was {r.prev})</span>
                  </span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-surface-2">
                  <div className="h-full rounded-full bg-ink-2/70" style={{ width: `${(r.now / max) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-4 text-xs text-muted">{state.mistakes.open.length} exercises still open · {state.mistakes.resolvedRecently} fixed in the last 30 days</p>
      </Card>
    </section>
  );
}

function VocabBreakdown({ state }: { state: LearnerState }) {
  const order = ["new", "learning", "review", "difficult", "mastered"] as const;
  const counts = Object.fromEntries(order.map((s) => [s, state.cards.filter((c) => c.status === s).length]));
  const total = state.cards.length;
  return (
    <section>
      <SectionTitle>Vocabulary</SectionTitle>
      <Card className="p-5">
        {total === 0 ? (
          <p className="text-sm text-muted">No words in your review deck yet.</p>
        ) : (
          <ul className="space-y-3">
            {order.map((s) => (
              <li key={s}>
                <div className="flex justify-between text-sm capitalize">
                  <span>{s}</span>
                  <span className="tabular-nums">{counts[s]}</span>
                </div>
                <Progress value={counts[s] / total} className="mt-1 h-2" label={`${s} words`} />
              </li>
            ))}
          </ul>
        )}
        <p className="mt-4 text-xs text-muted">Mastered = remembered with an interval of 3 weeks or more. Difficult = forgotten twice or rated hard repeatedly.</p>
      </Card>
    </section>
  );
}

const LEVEL_TONE = { new: "neutral", learning: "warn", weak: "bad", solid: "brand", mastered: "good" } as const;

function SkillsTable({ skills }: { skills: LearnerState["skills"] }) {
  const rows = (Object.entries(skills) as [SkillId, SkillStat][]).sort((a, b) => a[1].mastery - b[1].mastery);
  return (
    <section>
      <SectionTitle>Skills</SectionTitle>
      {rows.length === 0 ? (
        <Card className="p-5 text-sm text-muted">Skills appear after your first exercises.</Card>
      ) : (
        <Card className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="border-b border-line text-left text-muted">
                <th className="px-4 py-2 font-medium">Skill</th>
                <th className="px-4 py-2 font-medium">Mastery</th>
                <th className="px-4 py-2 text-right font-medium">Answers</th>
                <th className="px-4 py-2 text-right font-medium">Last 10</th>
                <th className="px-4 py-2 font-medium">Level</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([k, s]) => (
                <tr key={k} className="border-b border-line last:border-0">
                  <td className="px-4 py-2.5 font-medium">{SKILL_LABEL[k]}</td>
                  <td className="w-48 px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <Progress value={s.mastery} tone={s.level === "weak" ? "bad" : s.mastery < 0.75 ? "warn" : "brand"} label={`${SKILL_LABEL[k]} mastery`} />
                      <span className="w-9 text-right tabular-nums text-muted">{Math.round(s.mastery * 100)}</span>
                    </div>
                  </td>
                  <td className="px-4 py-2.5 text-right tabular-nums">
                    {s.correct}/{s.attempts}
                  </td>
                  <td className="px-4 py-2.5 text-right tabular-nums">{pct(s.recentAccuracy)}</td>
                  <td className="px-4 py-2.5">
                    <Badge tone={LEVEL_TONE[s.level]}>{s.level}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </section>
  );
}

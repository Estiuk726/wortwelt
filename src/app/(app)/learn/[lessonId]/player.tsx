"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Wortel } from "@/components/wortel";
import { Vignette, UNIT_ART } from "@/components/illustrations";
import { motion } from "framer-motion";
import { Bookmark, ArrowLeft, ArrowRight, Check, Eye, EyeOff, RotateCcw } from "lucide-react";
import { ALL_LESSONS, LESSON_BY_ID, UNIT_BY_ID } from "@/content/curriculum";
import { VOCAB_BY_ID, ARTICLE } from "@/content/vocab";
import type { Exercise } from "@/content/types";
import { useLearner } from "@/components/learner";
import { Button, ButtonLink, Badge, Card, useToast } from "@/components/ui";
import { SectionView } from "@/components/lesson-sections";
import { ExerciseRun, type SessionSummary } from "@/components/exercise";
import { Noun, SpeakButton } from "@/components/german";
import { api, cx } from "@/lib/client/api";

const STEPS = ["Overview", "Explanation", "Examples", "Words", "Practice", "Real life", "Check", "Summary"] as const;
type StepName = (typeof STEPS)[number];

export function LessonPlayer({ lessonId }: { lessonId: string }) {
  const lesson = LESSON_BY_ID[lessonId];
  const unit = UNIT_BY_ID[lesson.unitId];
  const { state, refresh } = useLearner();
  const toast = useToast();
  const [step, setStep] = useState(0);
  const [reached, setReached] = useState(0);
  const [practice, setPractice] = useState<SessionSummary | null>(null);
  const [check, setCheck] = useState<SessionSummary | null>(null);
  const [completion, setCompletion] = useState<{ xp: number; added: number; first: boolean } | null>(null);
  const [runKey, setRunKey] = useState(0);
  const progress = state?.lessons[lessonId];
  const steps = useMemo(() => STEPS.filter((s) => s !== "Examples" || (lesson.guided?.length ?? 0) > 0), [lesson]);
  const name: StepName = steps[step];
  const nextLesson = ALL_LESSONS[lesson.order + 1];

  useEffect(() => {
    setStep(0);
    setReached(0);
    setPractice(null);
    setCheck(null);
    setCompletion(null);
    api("/api/lesson", { body: { action: "start", lessonId } }).catch(() => {});
  }, [lessonId]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  const go = (i: number) => {
    setStep(i);
    setReached((r) => Math.max(r, i));
  };
  const next = () => go(Math.min(steps.length - 1, step + 1));

  async function finishCheck(s: SessionSummary) {
    setCheck(s);
    const score = s.total ? s.firstTryCorrect / s.total : 1;
    try {
      const r = await api<{ xp: number; added: number; first: boolean }>("/api/lesson", { body: { action: "complete", lessonId, score } });
      setCompletion(r);
      refresh();
    } catch (e) {
      toast((e as Error).message, "bad");
    }
    go(steps.indexOf("Summary"));
  }

  async function bookmark() {
    await api("/api/lesson", { body: { action: "bookmark", lessonId } }).catch(() => {});
    await refresh();
  }

  const missed: Exercise[] = [...(practice?.missed ?? []), ...(check?.missed ?? [])];

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 flex items-center justify-between gap-3">
        <Link href="/learn" className="inline-flex items-center gap-1 text-sm text-muted hover:text-ink">
          <ArrowLeft className="size-4" /> {lesson.level}, Heft {unit.number}: {unit.title}
        </Link>
        <button onClick={bookmark} className={cx("inline-flex items-center gap-1.5 rounded-[3px] px-2 py-1 text-sm", progress?.bookmarked ? "text-warn" : "text-muted hover:text-ink")} aria-pressed={!!progress?.bookmarked}>
          <Bookmark className={cx("size-4", progress?.bookmarked && "fill-current")} /> {progress?.bookmarked ? "Bookmarked" : "Bookmark"}
        </button>
      </div>

      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <h1 className="display text-[40px] sm:text-[56px]">{lesson.title}</h1>
          {lesson.titleDe && <p className="de mt-3 text-[22px] italic text-ink-2" lang="de">{lesson.titleDe}</p>}
        </div>
        <Vignette name={UNIT_ART[unit.id]} size={72} className="hidden shrink-0 sm:block" />
      </div>

      {/* Stepper */}
      <nav aria-label="Lesson steps" className="scrollbar-thin -mx-4 mt-8 overflow-x-auto px-4">
        <ol className="flex min-w-max border-b-[1.5px] border-ink">
          {steps.map((s, i) => (
            <li key={s}>
              <button
                onClick={() => i <= reached && go(i)}
                disabled={i > reached}
                aria-current={i === step ? "step" : undefined}
                className={cx(
                  "-mb-[1.5px] flex items-center gap-1.5 rounded-t-[3px] border-[1.5px] px-3 py-2 text-[15px] font-medium transition-colors",
                  i === step ? "border-ink border-b-paper bg-paper text-ink" : i < reached || (i <= reached && i !== step) ? "border-transparent text-ink-2 hover:text-ink" : "border-transparent text-muted/60",
                )}
              >
                {i < reached && i !== step ? <Check className="size-3.5 text-accent" strokeWidth={3} /> : <span className="tabular-nums">{i + 1}</span>}
                {s}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <motion.div key={name + runKey} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }} className="mt-8">
        {name === "Overview" && (
          <div className="space-y-6">
            <p className="max-w-[68ch] text-[17px] leading-relaxed text-ink-2">{lesson.intro}</p>
            <Card className="p-5">
              <p className="mb-3 font-semibold">By the end you'll be able to</p>
              <ul className="space-y-2 text-[15px]">
                {lesson.objectives.map((o) => (
                  <li key={o} className="flex gap-2">
                    <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={3} /> {o}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted">
                About {lesson.minutes} minutes, with {lesson.practice.length} practice exercises and a {lesson.assessment.length}-question check at the end.
                {progress?.status === "completed" && ` Your best score so far is ${Math.round(progress.bestScore * 100)}%.`}
              </p>
            </Card>
            <Button size="lg" onClick={next}>
              {progress?.status === "completed" ? "Go through it again" : "Start"}
            </Button>
          </div>
        )}

        {name === "Explanation" && (
          <div className="space-y-8">
            {lesson.sections.map((s, i) => (
              <SectionView key={i} s={s} />
            ))}
            <NextBar onNext={next} label={steps[step + 1] === "Examples" ? "Worked examples" : "Words for this lesson"} />
          </div>
        )}

        {name === "Examples" && <Guided lesson={lesson} onNext={next} />}

        {name === "Words" && (
          <div className="space-y-5">
            <p className="text-ink-2">These words will be added to your review deck when you finish the lesson.</p>
            {lesson.vocab.length ? (
              <ul className="grid gap-2 sm:grid-cols-2">
                {lesson.vocab.map((id) => {
                  const v = VOCAB_BY_ID[id];
                  if (!v) return null;
                  return (
                    <li key={id} className="flex items-start gap-3 rounded-[3px] border border-line bg-surface p-3">
                      <SpeakButton text={v.gender ? `${ARTICLE[v.gender]} ${v.de}` : v.de} />
                      <div className="min-w-0">
                        <Noun entry={v} showPlural className="text-[17px]" />
                        <p className="text-sm text-muted">{v.en}</p>
                        <p className="de mt-1 text-sm text-ink-2">{v.example}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="text-muted">This lesson focuses on structure rather than new words.</p>
            )}
            <NextBar onNext={next} label="Practice" />
          </div>
        )}

        {name === "Practice" &&
          (practice ? (
            <div className="space-y-5">
              <ResultLine summary={practice} label="Practice" />
              <div className="flex gap-2">
                <Button variant="secondary" icon={<RotateCcw className="size-4" />} onClick={() => (setPractice(null), setRunKey((k) => k + 1))}>
                  Practise again
                </Button>
                <Button onClick={next}>Real-life use</Button>
              </div>
            </div>
          ) : (
            <ExerciseRun key={runKey} exercises={lesson.practice} source={`lesson:${lesson.id}`} onFinish={setPractice} />
          ))}

        {name === "Real life" && <RealLife lesson={lesson} onNext={next} />}

        {name === "Check" &&
          (check ? (
            <div className="space-y-4">
              <ResultLine summary={check} label="Check" />
              <Button onClick={() => go(steps.indexOf("Summary"))}>See summary</Button>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="rounded-[3px] bg-surface-2 px-3 py-2 text-sm text-ink-2">A short check of what you learned. Your first-try score is saved as the lesson score.</p>
              <ExerciseRun exercises={lesson.assessment} source={`assessment:${lesson.id}`} onFinish={finishCheck} reviewMistakes={false} />
            </div>
          ))}

        {name === "Summary" && (
          <div className="space-y-6">
            {completion && check && (
              <Card tone="sand" className="flex flex-wrap items-center gap-5 p-5">
                <Wortel
                  pose={check.firstTryCorrect / Math.max(1, check.total) >= 0.6 ? "celebrating" : "encouraging"}
                  size={110}
                  title={completion.first ? "Wortel celebrates your finished lesson" : "Wortel cheers you on"}
                />
                <div className="flex-1">
                  <p className="display text-[26px] leading-tight">
                    {completion.first && state?.totals.lessonsCompleted === 1
                      ? "First lesson done."
                      : completion.first
                        ? check.firstTryCorrect / Math.max(1, check.total) >= 0.6
                          ? "Lesson done."
                          : "Done, but that one was hard."
                        : "Done again."}
                  </p>
                  <p className="mt-1 text-sm text-ink-2">
                    You got {check.firstTryCorrect} of {check.total} in the check and earned {completion.xp} XP.
                    {completion.added > 0 && ` ${completion.added} new word${completion.added === 1 ? " is" : "s are"} now in your review deck.`}
                  </p>
                </div>
              </Card>
            )}
            {!check && <p className="rounded-[3px] bg-warn-soft px-3 py-2 text-sm">Finish the check to complete this lesson and add its words to your review deck.</p>}
            <section>
              <h2 className="mb-3 serif text-[20px] font-medium">Key points</h2>
              <ul className="space-y-2">
                {lesson.summary.map((s) => (
                  <li key={s} className="flex gap-2 text-[15px] text-ink-2">
                    <Check className="mt-1 size-4 shrink-0 text-brand" /> {s}
                  </li>
                ))}
              </ul>
            </section>
            {missed.length > 0 && (
              <section>
                <h2 className="mb-3 serif text-[20px] font-medium">Your mistakes in this lesson</h2>
                <ul className="space-y-2">
                  {missed.map((m) => (
                    <li key={m.id} className="rounded-[3px] border border-line bg-surface p-3 text-sm">
                      <p className="font-medium">{m.prompt}</p>
                      <p className="mt-1 text-ink-2">{m.explain}</p>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-sm text-muted">They stay in your mistake list until you get them right in Practice.</p>
              </section>
            )}
            <div className="flex flex-wrap gap-2">
              {nextLesson ? (
                <ButtonLink href={`/learn/${nextLesson.id}`} size="lg" icon={<ArrowRight className="size-4" />}>
                  Next: {nextLesson.title}
                </ButtonLink>
              ) : (
                <ButtonLink href="/progress" size="lg">
                  See your progress
                </ButtonLink>
              )}
              <ButtonLink href="/home" variant="secondary" size="lg">
                Back to home
              </ButtonLink>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}

function NextBar({ onNext, label }: { onNext: () => void; label: string }) {
  return (
    <div className="flex justify-end border-t border-line pt-5">
      <Button onClick={onNext} icon={<ArrowRight className="size-4" />}>
        {label}
      </Button>
    </div>
  );
}

function ResultLine({ summary, label }: { summary: SessionSummary; label: string }) {
  const pct = Math.round((summary.firstTryCorrect / Math.max(1, summary.total)) * 100);
  return (
    <Card className="p-5">
      <p className="text-lg font-semibold">
        {label}: {summary.firstTryCorrect} of {summary.total} right on the first try ({pct}%)
      </p>
      <p className="mt-1 text-sm text-muted">{summary.missed.length ? "You reviewed the ones you missed. They'll also come back in your mistake practice." : "Clean run – well done."}</p>
    </Card>
  );
}

function Guided({ lesson, onNext }: { lesson: (typeof ALL_LESSONS)[number]; onNext: () => void }) {
  const [shown, setShown] = useState<number[]>(() => (lesson.guided ?? []).map(() => 0));
  return (
    <div className="space-y-5">
      <p className="text-ink-2">Work through each one step by step. Try to answer in your head before revealing the next step.</p>
      {(lesson.guided ?? []).map((g, i) => {
        const n = shown[i];
        const all = n > g.steps.length;
        return (
          <Card key={i} className="p-5">
            <p className="font-medium">{g.question}</p>
            <ol className="mt-3 space-y-2">
              {g.steps.slice(0, n).map((s, j) => (
                <motion.li key={j} initial={{ opacity: 0, x: -4 }} animate={{ opacity: 1, x: 0 }} className="flex gap-3 text-[15px] text-ink-2">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-surface-2 text-xs font-medium">{j + 1}</span>
                  {s}
                </motion.li>
              ))}
            </ol>
            {all ? (
              <p className="de mt-3 rounded-[3px] bg-brand-soft px-3 py-2 text-[17px] font-medium text-brand-strong">{g.answer}</p>
            ) : (
              <Button variant="secondary" size="sm" className="mt-3" onClick={() => setShown((s) => s.map((x, k) => (k === i ? x + 1 : x)))}>
                {n < g.steps.length ? (n === 0 ? "Show first step" : "Next step") : "Show answer"}
              </Button>
            )}
          </Card>
        );
      })}
      <NextBar onNext={onNext} label="Words for this lesson" />
    </div>
  );
}

function RealLife({ lesson, onNext }: { lesson: (typeof ALL_LESSONS)[number]; onNext: () => void }) {
  const [showEn, setShowEn] = useState(false);
  const voices = useMemo(() => {
    const names = [...new Set(lesson.realLife.dialogue.map((d) => d.speaker))];
    return Object.fromEntries(names.map((n, i) => [n, { pitch: i % 2 ? 0.85 : 1.1, voicePreference: (i % 2 ? "male" : "female") as "male" | "female" }]));
  }, [lesson]);
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-ink-2">
          <Badge tone="neutral" className="mr-2">
            Situation
          </Badge>
          {lesson.realLife.situation}
        </p>
        <button onClick={() => setShowEn((s) => !s)} className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink">
          {showEn ? <EyeOff className="size-4" /> : <Eye className="size-4" />} {showEn ? "Hide" : "Show"} translation
        </button>
      </div>
      <ul className="space-y-3">
        {lesson.realLife.dialogue.map((d, i) => {
          const me = d.speaker === "Du" || d.speaker === "Sie" || d.speaker === "You";
          return (
            <li key={i} className={cx("flex gap-3", me && "flex-row-reverse text-right")}>
              <SpeakButton text={d.de} opts={voices[d.speaker]} />
              <div className={cx("max-w-[80%] rounded-[3px] border px-4 py-2.5", me ? "border-brand/30 bg-brand-soft" : "border-line bg-surface")}>
                <p className="text-xs font-medium text-muted">{d.speaker}</p>
                <p className="de text-[17px] leading-snug">{d.de}</p>
                {showEn && <p className="mt-0.5 text-sm text-muted">{d.en}</p>}
              </div>
            </li>
          );
        })}
      </ul>
      <p className="text-sm text-muted">Read it aloud, taking the “Du” part yourself. Then try the check.</p>
      <NextBar onNext={onNext} label="Lesson check" />
    </div>
  );
}

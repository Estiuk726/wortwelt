"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Check, Play } from "lucide-react";
import { GRAMMAR_BY_ID } from "@/content/grammar";
import { LESSON_BY_ID, ALL_LESSON_EXERCISES } from "@/content/curriculum";
import { CLOZE } from "@/content/cloze";
import { SKILL_LABEL } from "@/content/skills";
import { useLearner } from "@/components/learner";
import { PageHeader, Card, Button, Badge, Progress } from "@/components/ui";
import { ExerciseRun, type SessionSummary } from "@/components/exercise";
import { SessionEnd } from "@/components/session-end";
import { SpeakButton } from "@/components/german";
import { sample } from "@/lib/client/pick";

const LEVEL_TONE = { new: "neutral", learning: "warn", weak: "bad", solid: "brand", mastered: "good" } as const;

export function TopicView({ id }: { id: string }) {
  const t = GRAMMAR_BY_ID[id];
  const { state, refresh } = useLearner();
  const [round, setRound] = useState(0);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState<SessionSummary | null>(null);
  const lesson = LESSON_BY_ID[t.introducedIn];
  const pool = useMemo(() => [...ALL_LESSON_EXERCISES, ...CLOZE].filter((e) => t.skills.includes(e.skill) && e.type !== "write"), [t]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const exercises = useMemo(() => sample(pool, 10), [pool, round]);
  if (!state) return null;

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title={t.title} description={t.summary} back={{ href: "/practice/grammar", label: "Grammar lab" }} />
      {running ? (
        done ? (
          <SessionEnd summary={done} onAgain={() => (setDone(null), setRound((r) => r + 1))} backHref={`/practice/grammar/${id}`} />
        ) : (
          <ExerciseRun key={round} exercises={exercises} source={`grammar:${id}`} onFinish={(s) => (setDone(s), refresh())} />
        )
      ) : (
        <div className="space-y-6">
          <Card className="p-5">
            <ul className="space-y-2">
              {t.keyPoints.map((k) => (
                <li key={k} className="flex gap-2 text-[15px]">
                  <Check className="mt-1 size-4 shrink-0 text-brand" /> {k}
                </li>
              ))}
            </ul>
            <ul className="mt-5 space-y-2 border-t border-line pt-4">
              {t.examples.map(([de, en]) => (
                <li key={de} className="flex items-start gap-3">
                  <SpeakButton text={de} />
                  <div className="pt-0.5">
                    <p className="de text-[17px]">{de}</p>
                    <p className="text-sm text-muted">{en}</p>
                  </div>
                </li>
              ))}
            </ul>
            {lesson && (
              <p className="mt-4 text-sm text-muted">
                Taught in{" "}
                <Link href={`/learn/${lesson.id}`} className="text-brand hover:underline">
                  {lesson.title}
                </Link>
              </p>
            )}
          </Card>

          <section>
            <h2 className="mb-3 serif text-[20px] font-medium">Your results</h2>
            <Card className="divide-y divide-line">
              {t.skills.map((s) => {
                const st = state.skills[s];
                return (
                  <div key={s} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-4 py-3 sm:grid-cols-[1fr_160px_auto] sm:px-5">
                    <div>
                      <p className="font-medium">{SKILL_LABEL[s]}</p>
                      <p className="text-sm text-muted">
                        {st
                          ? `${st.correct}/${st.attempts} correct${st.recentAccuracy !== null ? ` · last ${Math.min(10, st.attempts)}: ${Math.round(st.recentAccuracy * 100)}%` : ""}${st.medianMs ? ` · typical answer ${(st.medianMs / 1000).toFixed(1)} s` : ""}`
                          : "No answers yet"}
                      </p>
                    </div>
                    {st && <Progress value={st.mastery} className="hidden sm:block" label={`${SKILL_LABEL[s]} mastery`} />}
                    <Badge tone={st ? LEVEL_TONE[st.level] : "neutral"}>{st?.level ?? "new"}</Badge>
                  </div>
                );
              })}
            </Card>
            <p className="mt-2 text-xs text-muted">Mastery weighs recent answers more heavily, so it moves as you improve.</p>
          </section>

          <Button size="lg" icon={<Play className="size-4" />} onClick={() => setRunning(true)} disabled={!pool.length}>
            Train this topic ({Math.min(10, pool.length)} questions)
          </Button>
        </div>
      )}
    </div>
  );
}

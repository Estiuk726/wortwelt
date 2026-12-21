"use client";
import { useMemo, useState } from "react";
import { Languages } from "lucide-react";
import { READING_BY_ID } from "@/content/immersion";
import type { Exercise } from "@/content/types";
import { PageHeader, Card, Badge, Button, Segmented } from "@/components/ui";
import { ClickableText, SpeakButton } from "@/components/german";
import { ExerciseRun, type SessionSummary } from "@/components/exercise";
import { SessionEnd } from "@/components/session-end";
import { useLearner } from "@/components/learner";
import { api, cx } from "@/lib/client/api";

export function Reader({ id }: { id: string }) {
  const r = READING_BY_ID[id];
  const { refresh } = useLearner();
  const [shown, setShown] = useState<Set<number>>(new Set());
  const [all, setAll] = useState<"off" | "on">("off");
  const [quiz, setQuiz] = useState(false);
  const [done, setDone] = useState<SessionSummary | null>(null);
  const [round, setRound] = useState(0);
  const questions = useMemo(() => r.questions.map((q) => ({ ...q, passage: "" }) as Exercise), [r]);
  const toggle = (i: number) => setShown((s) => (s.has(i) ? (s.delete(i), new Set(s)) : new Set(s.add(i))));

  async function finish(s: SessionSummary) {
    setDone(s);
    await api("/api/completion", { body: { kind: "reading", ref: id, score: s.firstTryCorrect / Math.max(1, s.total) } }).catch(() => {});
    refresh();
  }

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title={<span className="de">{r.title}</span>}
        description={r.intro}
        back={{ href: "/immersion", label: "Immersion" }}
        actions={<Segmented label="Translation" value={all} onChange={setAll} options={[{ value: "off", label: "German only" }, { value: "on", label: "With English" }]} />}
      />
      <div className="mb-4 flex flex-wrap items-center gap-2 text-sm text-muted">
        <Badge>{r.level}</Badge>
        <Badge>{r.kind}</Badge>
        <span>Tap a word to look it up. Use the speaker to hear a sentence.</span>
      </div>
      <Card className="p-5 sm:p-8">
        <div className="space-y-3">
          {r.sentences.map(([de, en], i) => (
            <div key={i} className="group flex items-start gap-2">
              <div className="min-w-0 flex-1">
                <ClickableText text={de} glossary={r.glossary} className="text-[19px] leading-[1.75]" />
                {(all === "on" || shown.has(i)) && <p className="text-sm text-muted">{en}</p>}
              </div>
              <div className="flex shrink-0 gap-1 opacity-70 group-hover:opacity-100">
                <SpeakButton text={de} />
                <button onClick={() => toggle(i)} aria-pressed={shown.has(i)} aria-label="Show translation" className={cx("grid size-8 place-items-center rounded-full border border-line", shown.has(i) ? "bg-surface-2 text-ink" : "text-muted hover:text-ink")}>
                  <Languages className="size-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <section className="mt-8">
        <h2 className="mb-3 serif text-[20px] font-medium">Check your understanding</h2>
        {!quiz ? (
          <Button onClick={() => setQuiz(true)}>Answer {r.questions.length} questions</Button>
        ) : done ? (
          <SessionEnd summary={done} onAgain={() => (setDone(null), setRound((x) => x + 1))} againLabel="Try again" backHref="/immersion" />
        ) : (
          <ExerciseRun key={round} exercises={questions} source={`reading:${id}`} onFinish={finish} />
        )}
      </section>
    </div>
  );
}

"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Timer, Check, BookText, Headphones, PenLine, MessageSquare } from "lucide-react";
import { EXAMS, WRITING_PROMPTS, type ExamTask } from "@/content/extras";
import { PageHeader, Card, Button, Notice, Badge } from "@/components/ui";
import { ExerciseRun, type SessionSummary } from "@/components/exercise";
import { useLearner } from "@/components/learner";
import { useRecorder } from "@/lib/client/speech";
import { api, cx } from "@/lib/client/api";

const ICON = { Lesen: BookText, Hören: Headphones, Schreiben: PenLine, Sprechen: MessageSquare };

export function ExamView({ id }: { id: string }) {
  const exam = EXAMS.find((e) => e.id === id)!;
  const { refresh } = useLearner();
  const [active, setActive] = useState<string | null>(null);
  const [results, setResults] = useState<Record<string, SessionSummary>>({});
  const task = exam.tasks.find((t) => t.id === active);

  async function finish(t: ExamTask, s: SessionSummary) {
    const next = { ...results, [t.id]: s };
    setResults(next);
    setActive(null);
    await api("/api/completion", { body: { kind: "exam", ref: t.id, score: s.firstTryCorrect / Math.max(1, s.total) } }).catch(() => {});
    const scored = exam.tasks.filter((x) => x.exercises?.length);
    if (scored.every((x) => next[x.id])) {
      const tot = scored.reduce((n, x) => n + next[x.id].total, 0);
      const ok = scored.reduce((n, x) => n + next[x.id].firstTryCorrect, 0);
      await api("/api/completion", { body: { kind: "exam", ref: exam.id, score: ok / Math.max(1, tot) } }).catch(() => {});
    }
    refresh();
  }

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title={exam.title} description={exam.description} back={{ href: "/immersion", label: "Immersion" }} />
      <Notice className="mb-6">These are original practice tasks written for Wortwelt in the style of the four skill areas. They are not official exam papers, and results here don't predict an official score.</Notice>
      {task && task.exercises ? (
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="serif text-[20px] font-medium">
              {task.skill}: {task.title}
            </h2>
            <Countdown minutes={task.minutes} />
          </div>
          <p className="mb-5 text-sm text-muted">{task.instructions}</p>
          <ExerciseRun exercises={task.exercises} source={`exam:${task.id}`} onFinish={(s) => finish(task, s)} reviewMistakes={false} />
          <Button variant="ghost" className="mt-4" onClick={() => setActive(null)}>
            Leave this part
          </Button>
        </div>
      ) : task && task.speakingCards ? (
        <Speaking task={task} onBack={() => setActive(null)} />
      ) : (
        <div className="space-y-3">
          {exam.tasks.map((t) => {
            const Icon = ICON[t.skill];
            const r = results[t.id];
            const wp = t.writingPromptId ? WRITING_PROMPTS.find((w) => w.id === t.writingPromptId) : null;
            return (
              <Card key={t.id} className="flex flex-wrap items-center gap-4 p-4">
                <span className="grid size-10 place-items-center rounded-[3px] bg-brand-soft text-brand">
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">
                    <span className="de">{t.skill}</span> · {t.title}
                  </p>
                  <p className="text-sm text-muted">
                    {t.instructions} · {t.minutes} min
                  </p>
                </div>
                {r && <Badge tone="brand">{Math.round((r.firstTryCorrect / Math.max(1, r.total)) * 100)}%</Badge>}
                {wp ? (
                  <Link href={`/immersion/write?prompt=${wp.id}`} className="rounded-[3px] border border-line-strong px-4 py-2 text-sm font-medium hover:bg-surface-2">
                    Open writing task
                  </Link>
                ) : (
                  <Button variant={r ? "secondary" : "primary"} onClick={() => setActive(t.id)}>
                    {r ? "Retake" : "Start"}
                  </Button>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Countdown({ minutes }: { minutes: number }) {
  const [left, setLeft] = useState(minutes * 60);
  useEffect(() => {
    const t = setInterval(() => setLeft((l) => Math.max(0, l - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <span className={cx("inline-flex items-center gap-1.5 text-sm tabular-nums", left === 0 ? "text-bad" : "text-muted")} aria-label="Time left">
      <Timer className="size-4" /> {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
    </span>
  );
}

function Speaking({ task, onBack }: { task: ExamTask; onBack: () => void }) {
  const [i, setI] = useState(0);
  const card = task.speakingCards![i];
  const rec = useRecorder();
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="serif text-[20px] font-medium">
          {task.skill}: {task.title}
        </h2>
        <span className="text-sm text-muted">
          Card {i + 1} of {task.speakingCards!.length}
        </span>
      </div>
      <p className="text-sm text-muted">{task.instructions}</p>
      <Card className="p-6">
        <p className="text-sm text-muted">{card.title}</p>
        <p className="de mt-1 text-2xl">{card.prompt}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {card.hints.map((h) => (
            <li key={h} className="de rounded-[3px] bg-surface-2 px-2.5 py-1 text-sm">
              {h}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {rec.supported && (
            <Button variant={rec.recording ? "danger" : "secondary"} onClick={rec.recording ? rec.stop : rec.start}>
              {rec.recording ? "Stop recording" : "Record your answer"}
            </Button>
          )}
          {rec.url && <audio src={rec.url} controls className="h-9" />}
        </div>
        {rec.error && <p className="mt-2 text-sm text-bad">{rec.error}</p>}
        <p className="mt-4 text-xs text-muted">Speak for 30–60 seconds, then listen back. Did you answer every hint in full sentences?</p>
      </Card>
      <div className="flex gap-2">
        <Button variant="ghost" onClick={onBack}>
          Back to the set
        </Button>
        {i + 1 < task.speakingCards!.length ? (
          <Button onClick={() => setI(i + 1)}>Next card</Button>
        ) : (
          <Button icon={<Check className="size-4" />} onClick={onBack}>
            Done
          </Button>
        )}
      </div>
    </div>
  );
}

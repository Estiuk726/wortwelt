"use client";
import { Wortel } from "@/components/wortel";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { Sprout, Compass, ListChecks, Check, X } from "lucide-react";
import { PLACEMENT } from "@/content/extras";
import { ALL_LESSONS, LESSON_BY_ID } from "@/content/curriculum";
import { SKILL_LABEL } from "@/content/skills";
import { api, cx } from "@/lib/client/api";
import type { PlacementResult } from "@/lib/types";
import { Button, Notice, Select } from "@/components/ui";
import { Options } from "@/components/exercise";

type Step = "start" | "manual" | "test" | "result" | "goal";

export function Onboarding({ name }: { name: string }) {
  const router = useRouter();
  const [step, setStep] = useState<Step>("start");
  const [startLesson, setStartLesson] = useState("a1-u1-l1");
  const [goal, setGoal] = useState(15);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [qi, setQi] = useState(0);
  const [result, setResult] = useState<{ result: PlacementResult; results: { id: string; correct: boolean; expected: string; explain: string }[] } | null>(null);

  async function finish() {
    setBusy(true);
    setError(null);
    try {
      const level = LESSON_BY_ID[startLesson]?.level ?? "A1";
      await api("/api/profile", { method: "PATCH", body: { level, startLesson, dailyGoalMinutes: goal, onboarded: true, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone } });
      router.push("/home");
      router.refresh();
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  }

  async function answer(v: string) {
    const next = { ...answers, [PLACEMENT[qi].id]: v };
    setAnswers(next);
    if (qi + 1 < PLACEMENT.length) return setTimeout(() => setQi(qi + 1), 150);
    setBusy(true);
    try {
      const r = await api<typeof result>("/api/placement", { body: { answers: next } });
      setResult(r);
      setStartLesson(r!.result.startLesson);
      setStep("result");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-dvh max-w-xl flex-col px-6 py-10">
      <p className="text-sm text-muted">Set up · {step === "goal" ? "2 of 2" : "1 of 2"}</p>
      {error && <Notice tone="bad" className="mt-4">{error}</Notice>}

      {step === "start" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 space-y-6">
          <div className="flex items-end gap-4">
            <div className="min-w-0 flex-1">
              <h1 className="display text-[40px] leading-tight">Willkommen, {name}!</h1>
              <p className="mt-2 text-muted">I'm Wortel. First: how much German do you already have? You can change this later in Settings.</p>
            </div>
            <Wortel pose="welcome" size={120} className="shrink-0" title="Wortel waves hello" />
          </div>
          <div className="space-y-2">
            {[
              { k: "new", icon: Sprout, t: "I'm new to German", d: "Start at the very beginning of A1: sounds, greetings, introducing yourself." },
              { k: "test", icon: Compass, t: "I know some German", d: "Answer 24 quick questions (about 5 minutes) and you'll get a suggested starting lesson." },
              { k: "manual", icon: ListChecks, t: "I'll choose my starting point", d: "Pick a level and lesson yourself." },
            ].map(({ k, icon: Icon, t, d }) => (
              <button
                key={k}
                onClick={() => {
                  if (k === "new") {
                    setStartLesson("a1-u1-l1");
                    setStep("goal");
                  } else setStep(k as Step);
                }}
                className="flex w-full items-start gap-4 rounded-[3px] border border-line bg-surface p-4 text-left transition-colors hover:border-brand"
              >
                <Icon className="mt-0.5 size-5 shrink-0 text-brand" />
                <span>
                  <span className="block font-medium">{t}</span>
                  <span className="mt-0.5 block text-sm text-muted">{d}</span>
                </span>
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {step === "manual" && (
        <div className="mt-6 space-y-5">
          <h1 className="display text-[30px] leading-tight">Choose your starting lesson</h1>
          <Select value={startLesson} onChange={(e) => setStartLesson(e.target.value)} aria-label="Starting lesson">
            {ALL_LESSONS.map((l) => (
              <option key={l.id} value={l.id}>
                {l.level} · Unit {l.unitId.split("-u")[1]} · {l.title}
              </option>
            ))}
          </Select>
          <p className="text-sm text-muted">Earlier lessons stay open, so you can go back whenever you like.</p>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => setStep("start")}>
              Back
            </Button>
            <Button onClick={() => setStep("goal")}>Continue</Button>
          </div>
        </div>
      )}

      {step === "test" && (
        <div className="mt-6 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h1 className="display text-[26px] leading-tight">Placement check</h1>
            <button onClick={() => setStep("start")} className="text-sm text-muted hover:text-ink">
              Skip the test
            </button>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-surface-2">
            <div className="h-full bg-brand transition-[width]" style={{ width: `${(qi / PLACEMENT.length) * 100}%` }} />
          </div>
          <p className="text-sm text-muted">
            Question {qi + 1} of {PLACEMENT.length}. No feedback until the end – just answer what you can.
          </p>
          {(() => {
            const q = PLACEMENT[qi];
            const ex = q.exercise as Extract<typeof q.exercise, { type: "choice" }>;
            return (
              <div key={q.id} className="space-y-4">
                <p className="text-lg font-medium">{ex.prompt}</p>
                {ex.sentence && ex.sentence !== ex.prompt && <p className="de rounded-[3px] bg-surface-2 p-4 text-lg">{ex.sentence}</p>}
                <Options options={ex.options} seed={q.id} value={answers[q.id] ?? null} locked={busy} onPick={answer} />
                <button onClick={() => answer("")} className="text-sm text-muted hover:text-ink" disabled={busy}>
                  I don't know
                </button>
              </div>
            );
          })()}
        </div>
      )}

      {step === "result" && result && (
        <div className="mt-6 space-y-5">
          <h1 className="display text-[30px] leading-tight">
            {result.result.estimated === "A0" ? "Start from the beginning" : `You're around ${result.result.estimated}`}
          </h1>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[3px] border border-line bg-surface p-4">
              <p className="text-sm text-muted">A1 questions</p>
              <p className="display text-[28px] leading-tight">{Math.round(result.result.a1 * 100)}%</p>
            </div>
            <div className="rounded-[3px] border border-line bg-surface p-4">
              <p className="text-sm text-muted">A2 questions</p>
              <p className="display text-[28px] leading-tight">{Math.round(result.result.a2 * 100)}%</p>
            </div>
          </div>
          <p className="text-ink-2">
            Suggested start: <strong>{LESSON_BY_ID[result.result.startLesson]?.title}</strong> ({LESSON_BY_ID[result.result.startLesson]?.level}). Earlier lessons stay open for review.
          </p>
          {result.result.weaknesses.length > 0 && <p className="text-sm text-muted">Worth revisiting: {result.result.weaknesses.map((s) => SKILL_LABEL[s]).join(", ")}.</p>}
          <details className="rounded-[3px] border border-line bg-surface p-4 text-sm">
            <summary className="cursor-pointer font-medium">See your answers</summary>
            <ul className="mt-3 space-y-2">
              {result.results.map((r, i) => (
                <li key={r.id} className="flex gap-2">
                  {r.correct ? <Check className="mt-0.5 size-4 shrink-0 text-good" /> : <X className="mt-0.5 size-4 shrink-0 text-bad" />}
                  <span>
                    {i + 1}. {(PLACEMENT[i].exercise as { prompt: string }).prompt} – <span className="de">{r.expected}</span>. <span className="text-muted">{r.explain}</span>
                  </span>
                </li>
              ))}
            </ul>
          </details>
          <p className="text-xs text-muted">This is a quick estimate to choose a starting point. It is not an official CEFR or Goethe certificate.</p>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => setStep("manual")}>
              Choose a different start
            </Button>
            <Button onClick={() => setStep("goal")}>Continue</Button>
          </div>
        </div>
      )}

      {step === "goal" && (
        <div className="mt-6 space-y-5">
          <h1 className="display text-[30px] leading-tight">How much time per day?</h1>
          <p className="text-muted">Ten minutes every day does more than an hour on Sunday. Today's list on your home page is sized to this.</p>
          <div className="grid grid-cols-5 gap-2" role="radiogroup" aria-label="Daily goal">
            {[5, 10, 15, 20, 30].map((m) => (
              <button key={m} role="radio" aria-checked={goal === m} onClick={() => setGoal(m)} className={cx("rounded-[3px] border-2 py-4 text-center", goal === m ? "border-brand bg-brand-soft" : "border-line bg-surface hover:border-ink-2/40")}>
                <span className="block text-xl font-semibold">{m}</span>
                <span className="text-xs text-muted">min</span>
              </button>
            ))}
          </div>
          <p className="text-sm text-muted">
            Starting with <strong className="text-ink">{LESSON_BY_ID[startLesson]?.title}</strong>.
          </p>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => setStep("start")}>
              Back
            </Button>
            <Button onClick={finish} loading={busy} size="lg">
              Start learning
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

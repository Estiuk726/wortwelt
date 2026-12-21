"use client";
import { Wortel } from "./wortel";
import { topicForSkill } from "@/content/grammar";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Check, X, CornerDownLeft, Lightbulb, RotateCcw, ThumbsUp, Eye } from "lucide-react";
import type { Exercise } from "@/content/types";
import type { AttemptResponse } from "@/lib/types";
import { checkAnswer } from "@/lib/answer";
import { CATEGORY_LABEL } from "@/content/skills";
import { api, cx, seededShuffle } from "@/lib/client/api";
import { useSpeech } from "@/lib/client/speech";
import { Button, Badge, Kbd } from "./ui";
import { SpeakButton, Article } from "./german";
import { useLearner } from "./learner";

export interface ExerciseOutcome {
  correct: boolean;
  response: AttemptResponse;
  firstTry: boolean;
}

const TYPE_LABEL: Record<Exercise["type"], string> = {
  choice: "Choose the answer",
  fill: "Fill the gap",
  order: "Build the sentence",
  translate: "Translate",
  match: "Match the pairs",
  listen: "Listen",
  read: "Read",
  write: "Write",
  dialogue: "Complete the dialogue",
  errorfix: "Fix the mistake",
  article: "Der, die or das?",
  conjugate: "Conjugate",
};

/* ------------------------------------------------------------------ */

export function ExerciseCard({
  exercise,
  source,
  onContinue,
  onAnswered,
  continueLabel = "Continue",
  hideHeader,
}: {
  exercise: Exercise;
  source: string;
  onContinue?: (o: ExerciseOutcome) => void;
  onAnswered?: (o: ExerciseOutcome) => void;
  continueLabel?: string;
  hideHeader?: boolean;
}) {
  const [answer, setAnswer] = useState<unknown>(null);
  const [result, setResult] = useState<AttemptResponse | null>(null);
  const [checking, setChecking] = useState(false);
  const [offline, setOffline] = useState(false);
  const [selfGraded, setSelfGraded] = useState(false);
  const started = useRef(Date.now());
  const continueRef = useRef<HTMLButtonElement>(null);
  const { refresh } = useLearner();

  useEffect(() => {
    setAnswer(null);
    setResult(null);
    setSelfGraded(false);
    setOffline(false);
    started.current = Date.now();
  }, [exercise.id]);

  useEffect(() => {
    if (result) continueRef.current?.focus();
  }, [result]);

  const ready = answer !== null && answer !== "" && !(Array.isArray(answer) && answer.length === 0);

  async function submit(value: unknown = answer) {
    if (checking || result) return;
    if (value === null || value === "") return;
    // Order tokens are kept as "text\0index" so duplicate words work; send only the text.
    if (exercise.type === "order" && Array.isArray(value)) value = value.map((v) => String(v).split("\u0000")[0]);
    setChecking(true);
    let r: AttemptResponse;
    try {
      r = await api<AttemptResponse>("/api/attempt", { body: { exerciseId: exercise.id, answer: value, ms: Date.now() - started.current, source } });
    } catch {
      // Still give feedback if the request fails; it just isn't saved.
      r = { ...checkAnswer(exercise, value), xp: 0 };
      setOffline(true);
    }
    setResult(r);
    setChecking(false);
    onAnswered?.({ correct: r.correct, response: r, firstTry: true });
    if (r.xp || r.addedWord) refresh();
  }

  async function markSelfGraded() {
    try {
      await api("/api/attempt", { body: { exerciseId: exercise.id, answer: null, source, selfGraded: true } });
    } catch {}
    setSelfGraded(true);
  }

  const done = () => result && onContinue?.({ correct: result.correct || selfGraded, response: result, firstTry: true });

  // Global keys: Enter to check / continue.
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key !== "Enter" || e.shiftKey) return;
      const t = e.target as HTMLElement;
      if (t.tagName === "TEXTAREA" && exercise.type === "write") return;
      if (t.tagName === "BUTTON" && !result) return;
      if (result) {
        e.preventDefault();
        done();
      } else if (ready && t.tagName !== "BUTTON") {
        e.preventDefault();
        submit();
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  });

  const locked = !!result;

  return (
    <div className="space-y-5">
      {!hideHeader && (
        <div className="flex items-center gap-2 text-sm text-muted">
          <span className="font-medium text-ink-2">{TYPE_LABEL[exercise.type]}</span>
        </div>
      )}
      <p className="text-[19px] font-medium leading-snug">{exercise.prompt}</p>

      <ExerciseBody exercise={exercise} answer={answer} setAnswer={setAnswer} locked={locked} submit={submit} result={result} />

      {!result && (
        <div className="flex items-center justify-between gap-3 pt-1">
          <p className="hidden text-xs text-muted sm:block">
            Press <Kbd>Enter</Kbd> to check
          </p>
          {exercise.type !== "choice" && exercise.type !== "article" && exercise.type !== "dialogue" && exercise.type !== "read" && !(exercise.type === "listen" && exercise.mode === "choice") && (
            <Button onClick={() => submit()} disabled={!ready} loading={checking} className="ml-auto min-w-28">
              Check
            </Button>
          )}
        </div>
      )}

      {result && (
        <Feedback exercise={exercise} result={result} offline={offline} selfGraded={selfGraded} onSelfGrade={markSelfGraded}>
          {onContinue && (
            <Button ref={continueRef} onClick={done} className="min-w-32" icon={<CornerDownLeft className="size-4" />}>
              {continueLabel}
            </Button>
          )}
        </Feedback>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Feedback({ exercise, result, offline, selfGraded, onSelfGrade, children }: { exercise: Exercise; result: AttemptResponse; offline: boolean; selfGraded: boolean; onSelfGrade: () => void; children?: ReactNode }) {
  const ok = result.correct || selfGraded;
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18 }} className={cx("rounded-[3px] border p-4", ok ? "border-good/30 bg-good-soft" : "border-bad/25 bg-bad-soft")} role="status" aria-live="polite">
      <div className="flex items-start gap-3">
        <span className={cx("mt-0.5 grid size-6 shrink-0 place-items-center rounded-full", ok ? "bg-good text-white" : "bg-bad text-white")}>{ok ? <Check className="size-3.5" /> : <X className="size-3.5" />}</span>
        <div className="min-w-0 flex-1 space-y-2 text-[15px] leading-relaxed">
          <p className="font-semibold">{ok ? (selfGraded ? "Counted as correct" : "Richtig!") : "Not quite"}</p>
          {!ok && result.expected && exercise.type !== "write" && (
            <p>
              <span className="text-ink-2">Correct answer: </span>
              <span className="de font-semibold">{result.expected}</span>
            </p>
          )}
          {result.note && <p className="text-ink-2">{result.note}</p>}
          {!ok && result.why && <p className="text-ink-2">{result.why}</p>}
          {result.checklist && (
            <ul className="space-y-1">
              {result.checklist.map((c) => (
                <li key={c.label} className="flex items-center gap-2 text-sm">
                  {c.ok ? <Check className="size-4 text-good" /> : <X className="size-4 text-bad" />} {c.label}
                </li>
              ))}
            </ul>
          )}
          <p className="text-ink-2">{exercise.explain}</p>
          {exercise.type === "write" && (
            <div className="rounded-[3px] bg-surface/70 p-3">
              <p className="mb-1 text-xs font-medium text-muted">Model answer</p>
              <p className="de">{exercise.model}</p>
            </div>
          )}
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            {!ok && result.category && <Badge tone="bad">Mistake type: {CATEGORY_LABEL[result.category]}</Badge>}
            {result.xp > 0 && <Badge tone="brand">+{result.xp} XP</Badge>}
            {result.addedWord && <Badge tone="neutral">Word added to your review deck</Badge>}
            {offline && <Badge tone="warn">Couldn't save this answer – check your connection</Badge>}
          </div>
          {!ok && result.selfGradable && !selfGraded && (
            <div className="pt-1 text-sm">
              <button onClick={onSelfGrade} className="inline-flex items-center gap-1.5 rounded-[3px] border border-line-strong bg-surface px-2.5 py-1.5 text-ink-2 hover:text-ink">
                <ThumbsUp className="size-3.5" /> My translation means the same – count it
              </button>
              <p className="mt-1 text-xs text-muted">Translations can be phrased many ways. Self-graded answers are marked as such in your history.</p>
            </div>
          )}
        </div>
      </div>
      {children && <div className="mt-4 flex justify-end">{children}</div>}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */

function ExerciseBody({ exercise: ex, answer, setAnswer, locked, submit, result }: { exercise: Exercise; answer: unknown; setAnswer: (v: unknown) => void; locked: boolean; submit: (v?: unknown) => void; result: AttemptResponse | null }) {
  switch (ex.type) {
    case "choice":
      return (
        <div className="space-y-4">
          {ex.sentence && <GapSentence sentence={ex.sentence} value={locked ? String(answer ?? "") : undefined} />}
          {ex.audio && <SpeakButton text={ex.audio} size="md" />}
          <Options options={ex.options} seed={ex.id} value={answer as string} locked={locked} correct={result ? ex.answer : undefined} onPick={(o) => (setAnswer(o), submit(o))} />
        </div>
      );
    case "dialogue":
      return (
        <div className="space-y-4">
          <div className="space-y-2 rounded-[3px] border border-line bg-surface-2/60 p-4">
            {ex.lines.map((l, i) => (
              <div key={i} className="flex gap-3">
                <span className="w-16 shrink-0 pt-0.5 text-sm font-medium text-muted">{l.speaker}</span>
                <p className="de text-[17px]">{l.text.includes("___") ? <GapInline text={l.text} value={locked ? String(answer ?? "") : undefined} /> : l.text}</p>
              </div>
            ))}
          </div>
          <Options options={ex.options} seed={ex.id} value={answer as string} locked={locked} correct={result ? ex.answer : undefined} onPick={(o) => (setAnswer(o), submit(o))} />
        </div>
      );
    case "read":
      return (
        <div className="space-y-4">
          {ex.passage && <blockquote className="de rounded-[3px] border border-line bg-surface-2/60 p-4 text-[17px] leading-relaxed">{ex.passage}</blockquote>}
          <Options options={ex.options} seed={ex.id} value={answer as string} locked={locked} correct={result ? ex.answer : undefined} onPick={(o) => (setAnswer(o), submit(o))} />
        </div>
      );
    case "listen":
      return ex.mode === "choice" ? (
        <div className="space-y-4">
          {ex.audio && <ListenBox text={ex.audio} reveal={locked} />}
          <Options options={ex.options ?? []} seed={ex.id} value={answer as string} locked={locked} correct={result ? ex.answer : undefined} onPick={(o) => (setAnswer(o), submit(o))} />
        </div>
      ) : (
        <div className="space-y-4">
          <ListenBox text={ex.audio} reveal={locked} />
          <TextAnswer value={(answer as string) ?? ""} onChange={setAnswer} locked={locked} placeholder="Type what you hear…" multiline />
        </div>
      );
    case "article":
      return (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <p className="de text-3xl">{ex.noun}</p>
            <SpeakButton text={ex.noun} />
          </div>
          <p className="text-sm text-muted">{ex.meaning}</p>
          <div className="grid grid-cols-3 gap-2 sm:max-w-md">
            {(["der", "die", "das"] as const).map((a, i) => {
              const picked = answer === a;
              const isRight = result && a === ex.answer;
              return (
                <button
                  key={a}
                  disabled={locked}
                  onClick={() => (setAnswer(a), submit(a))}
                  className={cx(
                    "rounded-[3px] border-2 py-4 text-xl transition-colors",
                    !result && "border-line bg-surface hover:border-ink-2/40",
                    result && isRight && "border-good bg-good-soft",
                    result && picked && !isRight && "border-bad bg-bad-soft",
                    result && !picked && !isRight && "border-line opacity-60",
                  )}
                >
                  <Article a={a} />
                  <span className="sr-only"> (key {i + 1})</span>
                </button>
              );
            })}
          </div>
          <NumberKeys count={3} onPick={(i) => !locked && (setAnswer(["der", "die", "das"][i]), submit(["der", "die", "das"][i]))} />
        </div>
      );
    case "fill":
      return (
        <div className="space-y-3">
          <FillSentence sentence={ex.sentence} value={(answer as string) ?? ""} onChange={setAnswer} locked={locked} />
          {ex.translation && <p className="text-sm text-muted">{ex.translation}</p>}
          {ex.hint && !locked && <Hint>{ex.hint}</Hint>}
          {!locked && <UmlautBar onInsert={(c) => setAnswer(((answer as string) ?? "") + c)} />}
        </div>
      );
    case "conjugate":
      return (
        <div className="space-y-3">
          <p className="text-sm text-muted">
            <span className="de text-base text-ink">{ex.verb}</span> → <span className="de text-base text-ink">{ex.pronoun}</span>
          </p>
          {ex.sentence ? (
            <FillSentence sentence={ex.sentence} value={(answer as string) ?? ""} onChange={setAnswer} locked={locked} />
          ) : (
            <div className="flex items-center gap-2">
              <span className="de text-xl">{ex.pronoun}</span>
              <TextAnswer value={(answer as string) ?? ""} onChange={setAnswer} locked={locked} placeholder="…" className="max-w-56" />
            </div>
          )}
          {!locked && <UmlautBar onInsert={(c) => setAnswer(((answer as string) ?? "") + c)} />}
        </div>
      );
    case "translate":
      return (
        <div className="space-y-3">
          <div className="flex items-start gap-3 rounded-[3px] border border-line bg-surface-2/60 p-4">
            {ex.direction === "de-en" && <SpeakButton text={ex.source} />}
            <p className={cx("text-[18px]", ex.direction === "de-en" && "de")}>{ex.source}</p>
          </div>
          <TextAnswer value={(answer as string) ?? ""} onChange={setAnswer} locked={locked} placeholder={ex.direction === "en-de" ? "Auf Deutsch…" : "In English…"} multiline german={ex.direction === "en-de"} />
          {!locked && ex.direction === "en-de" && <UmlautBar onInsert={(c) => setAnswer(((answer as string) ?? "") + c)} />}
        </div>
      );
    case "errorfix":
      return (
        <div className="space-y-3">
          <p className="de rounded-[3px] border border-bad/30 bg-bad-soft/60 p-4 text-[18px] line-through decoration-bad/40 decoration-1">{ex.wrong}</p>
          <TextAnswer value={(answer as string) ?? (locked ? "" : "")} onChange={setAnswer} locked={locked} placeholder="Write the corrected sentence…" multiline german initial={ex.wrong} />
          {!locked && <UmlautBar onInsert={(c) => setAnswer(((answer as string) ?? ex.wrong) + c)} />}
        </div>
      );
    case "order":
      return <OrderBuilder ex={ex} value={(answer as string[]) ?? []} onChange={setAnswer} locked={locked} />;
    case "match":
      return <Matcher ex={ex} locked={locked} onComplete={(pairs) => setAnswer(JSON.stringify(pairs))} />;
    case "write":
      return (
        <div className="space-y-2">
          <TextAnswer value={(answer as string) ?? ""} onChange={setAnswer} locked={locked} placeholder="Schreib hier…" multiline rows={6} german />
          <p className="text-xs text-muted">
            {wc((answer as string) ?? "")} words · aim for at least {ex.minWords}. Try to use: {ex.mustInclude.map((m) => m.split("|")[0]).join(", ")}
          </p>
          {!locked && <UmlautBar onInsert={(c) => setAnswer(((answer as string) ?? "") + c)} />}
        </div>
      );
  }
}

const wc = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

/* ---------------- pieces ---------------- */

function Hint({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return open ? (
    <p className="flex items-start gap-2 rounded-[3px] bg-warn-soft px-3 py-2 text-sm text-ink-2">
      <Lightbulb className="mt-0.5 size-4 shrink-0 text-warn" /> {children}
    </p>
  ) : (
    <button onClick={() => setOpen(true)} className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink">
      <Lightbulb className="size-4" /> Show a hint
    </button>
  );
}

function NumberKeys({ count, onPick }: { count: number; onPick: (i: number) => void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA") return;
      const n = Number(e.key);
      if (n >= 1 && n <= count) onPick(n - 1);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  });
  return null;
}

export function Options({ options, seed, value, locked, correct, onPick }: { options: string[]; seed: string; value: string | null; locked: boolean; correct?: string; onPick: (o: string) => void }) {
  const shuffled = useMemo(() => seededShuffle(options, seed), [options, seed]);
  return (
    <div className={cx("grid gap-2", shuffled.every((o) => o.length < 24) ? "sm:grid-cols-2" : "")}>
      {shuffled.map((o, i) => {
        const picked = value === o;
        const isRight = correct !== undefined && o === correct;
        return (
          <button
            key={o}
            disabled={locked}
            onClick={() => onPick(o)}
            className={cx(
              "flex items-center gap-3 rounded-[3px] border-2 px-4 py-3 text-left text-[16px] transition-colors",
              !locked && "border-line bg-surface hover:border-ink-2/40",
              locked && isRight && "border-good bg-good-soft",
              locked && picked && !isRight && "border-bad bg-bad-soft",
              locked && !picked && !isRight && "border-line opacity-60",
            )}
          >
            <span className="grid size-6 shrink-0 place-items-center rounded-md border border-line-strong text-xs text-muted">{i + 1}</span>
            <span className={/[äöüßÄÖÜ]|^(der|die|das|ein|eine|ich|du|er|sie|wir)\b/i.test(o) || /\p{Lu}\p{Ll}+ \p{Ll}/u.test(o) ? "de" : ""}>{o}</span>
          </button>
        );
      })}
      <NumberKeys count={shuffled.length} onPick={(i) => !locked && onPick(shuffled[i])} />
    </div>
  );
}

function GapInline({ text, value }: { text: string; value?: string }) {
  const [a, b] = text.split("___");
  return (
    <>
      {a}
      <span className={cx("inline-block min-w-14 border-b-2 px-1 text-center", value ? "border-brand font-semibold" : "border-ink-2/40")}>{value || "\u00A0"}</span>
      {b}
    </>
  );
}

function GapSentence({ sentence, value }: { sentence: string; value?: string }) {
  return (
    <div className="flex items-start gap-3 rounded-[3px] border border-line bg-surface-2/60 p-4">
      <p className="de text-[19px] leading-relaxed">
        <GapInline text={sentence} value={value} />
      </p>
    </div>
  );
}

function FillSentence({ sentence, value, onChange, locked }: { sentence: string; value: string; onChange: (v: string) => void; locked: boolean }) {
  const [a, b] = sentence.split("___");
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => ref.current?.focus(), [sentence]);
  return (
    <p className="de rounded-[3px] border border-line bg-surface-2/60 p-4 text-[19px] leading-[2.2]">
      {a}
      <input
        ref={ref}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={locked}
        aria-label="Your answer"
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        lang="de"
        className="de mx-1 inline-block w-[min(12rem,40vw)] rounded-md border-b-2 border-brand bg-surface px-2 py-0.5 text-center text-[18px] focus:outline-none focus:ring-2 focus:ring-brand/20 disabled:opacity-90"
        style={{ width: `${Math.max(5, value.length + 2)}ch` }}
      />
      {b}
    </p>
  );
}

function TextAnswer({ value, onChange, locked, placeholder, multiline, rows = 3, className, german, initial }: { value: string; onChange: (v: string) => void; locked: boolean; placeholder?: string; multiline?: boolean; rows?: number; className?: string; german?: boolean; initial?: string }) {
  const ref = useRef<HTMLTextAreaElement & HTMLInputElement>(null);
  useEffect(() => {
    if (initial && !value) onChange(initial);
    ref.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const common = {
    ref,
    value,
    disabled: locked,
    placeholder,
    "aria-label": "Your answer",
    autoCapitalize: "off",
    autoComplete: "off",
    autoCorrect: "off",
    spellCheck: false,
    lang: german ? "de" : "en",
    className: cx("w-full rounded-[3px] border border-line-strong bg-surface px-3.5 py-2.5 text-[17px] focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 disabled:opacity-90", german && "de", className),
  };
  return multiline ? (
    <textarea {...common} rows={rows} onChange={(e) => onChange(e.target.value)} onKeyDown={(e) => rows <= 3 && e.key === "Enter" && !e.shiftKey && e.preventDefault()} />
  ) : (
    <input {...common} onChange={(e) => onChange(e.target.value)} />
  );
}

export function UmlautBar({ onInsert }: { onInsert: (c: string) => void }) {
  return (
    <div className="flex items-center gap-1" aria-label="Insert special characters">
      {["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"].map((c) => (
        <button key={c} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => onInsert(c)} className="de grid h-8 min-w-8 place-items-center rounded-md border border-line bg-surface text-[15px] hover:border-brand hover:text-brand">
          {c}
        </button>
      ))}
      <span className="ml-2 hidden text-xs text-muted sm:inline">or type ae, oe, ue, ss</span>
    </div>
  );
}

function ListenBox({ text, reveal }: { text: string; reveal: boolean }) {
  const { state } = useLearner();
  const { supported, hasGerman, speaking, speak, stop } = useSpeech(state?.profile.ttsRate ?? 1);
  const [slow, setSlow] = useState(false);
  const [plays, setPlays] = useState(0);
  const [show, setShow] = useState(false);
  if (supported === false)
    return <p className="rounded-[3px] bg-warn-soft p-4 text-sm">Your browser can't play speech. The transcript: <span className="de">{text}</span></p>;
  return (
    <div className="space-y-2 rounded-[3px] border border-line bg-surface-2/60 p-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="secondary"
          onClick={() => {
            if (speaking) return stop();
            speak(text, { rate: slow ? 0.7 : 0.95 });
            setPlays((p) => p + 1);
          }}
        >
          {speaking ? "Stop" : plays ? "Play again" : "Play audio"}
        </Button>
        <label className="flex items-center gap-2 text-sm text-ink-2">
          <input type="checkbox" checked={slow} onChange={(e) => setSlow(e.target.checked)} className="accent-[var(--brand)]" /> Slower
        </label>
        {!reveal && plays >= 2 && (
          <button onClick={() => setShow((s) => !s)} className="ml-auto inline-flex items-center gap-1 text-sm text-muted hover:text-ink">
            <Eye className="size-4" /> {show ? "Hide" : "Show"} transcript
          </button>
        )}
      </div>
      {hasGerman === false && <p className="text-xs text-warn">No German voice found on this device, so pronunciation may be off. Install a German voice in your system settings for better audio.</p>}
      {(reveal || show) && <p className="de pt-1 text-[16px] text-ink-2">{text}</p>}
    </div>
  );
}

function OrderBuilder({ ex, value, onChange, locked }: { ex: Extract<Exercise, { type: "order" }>; value: string[]; onChange: (v: string[]) => void; locked: boolean }) {
  const bank = useMemo(() => seededShuffle(ex.tokens.map((t, i) => ({ t, i })), ex.id + "o"), [ex]);
  const usedIdx = value.map((v) => v.split("\u0000")[1]);
  const tokens = value.map((v) => v.split("\u0000")[0]);
  const keyed = value;
  const setKeyed = (k: string[]) => onChange(k);
  // Store tokens as "text\0index" so duplicates work; submit just the text.
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted">{ex.translation}</p>
      <div className={cx("flex min-h-14 flex-wrap items-center gap-2 rounded-[3px] border-2 border-dashed p-3", locked ? "border-line" : "border-line-strong")} aria-label="Your sentence">
        {tokens.length === 0 && <span className="text-sm text-muted">Tap the words below in the right order</span>}
        {keyed.map((k, j) => (
          <button key={k} disabled={locked} onClick={() => setKeyed(keyed.filter((_, x) => x !== j))} className="de rounded-[3px] border border-brand/40 bg-brand-soft px-3 py-1.5 text-[17px] hover:bg-bad-soft">
            {k.split("\u0000")[0]}
          </button>
        ))}
        {!locked && tokens.length > 0 && (
          <button onClick={() => setKeyed([])} className="ml-auto text-muted hover:text-ink" aria-label="Clear sentence">
            <RotateCcw className="size-4" />
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {bank.map(({ t, i }) => {
          const used = usedIdx.includes(String(i));
          return (
            <button key={i} disabled={locked || used} onClick={() => setKeyed([...keyed, `${t}\u0000${i}`])} className={cx("de rounded-[3px] border px-3 py-1.5 text-[17px] transition-opacity", used ? "border-line opacity-30" : "border-line-strong bg-surface hover:border-brand")}>
              {t}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Matcher({ ex, locked, onComplete }: { ex: Extract<Exercise, { type: "match" }>; locked: boolean; onComplete: (pairs: [string, string][]) => void }) {
  const left = useMemo(() => seededShuffle(ex.pairs.map((p) => p[0]), ex.id + "l"), [ex]);
  const right = useMemo(() => seededShuffle(ex.pairs.map((p) => p[1]), ex.id + "r"), [ex]);
  const [sel, setSel] = useState<string | null>(null);
  const [pairs, setPairs] = useState<[string, string][]>([]);
  const pairedL = new Map(pairs);
  const pairedR = new Map(pairs.map(([a, b]) => [b, a]));
  const pick = (r: string) => {
    if (!sel || locked) return;
    const next = [...pairs.filter(([a, b]) => a !== sel && b !== r), [sel, r] as [string, string]];
    setPairs(next);
    setSel(null);
    if (next.length === ex.pairs.length) onComplete(next);
  };
  const want = new Map(ex.pairs);
  return (
    <div className="space-y-2">
      <p className="text-sm text-muted">Select a word on the left, then its match on the right. Tap a pair again to change it.</p>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          {left.map((l) => (
            <button
              key={l}
              disabled={locked}
              onClick={() => setSel(l)}
              className={cx(
                "de w-full rounded-[3px] border-2 px-3 py-2.5 text-left text-[16px]",
                sel === l ? "border-brand bg-brand-soft" : pairedL.has(l) ? "border-line bg-surface-2" : "border-line bg-surface hover:border-ink-2/40",
                locked && (want.get(l) === pairedL.get(l) ? "border-good" : "border-bad"),
              )}
            >
              {l}
              {pairedL.has(l) && <span className="mt-0.5 block font-sans text-xs text-muted">→ {pairedL.get(l)}</span>}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {right.map((r) => (
            <button key={r} disabled={locked || !sel} onClick={() => pick(r)} className={cx("w-full rounded-[3px] border-2 px-3 py-2.5 text-left text-[16px]", pairedR.has(r) ? "border-line bg-surface-2 text-muted" : "border-line bg-surface", sel && !locked && "hover:border-brand")}>
              {r}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* A run of exercises with progress and a mistake-review round          */
/* ------------------------------------------------------------------ */

export interface SessionSummary {
  total: number;
  firstTryCorrect: number;
  missed: Exercise[];
}

export function ExerciseRun({ exercises, source, onFinish, title, reviewMistakes = true }: { exercises: Exercise[]; source: string; onFinish: (s: SessionSummary) => void; title?: ReactNode; reviewMistakes?: boolean }) {
  const [queue, setQueue] = useState<Exercise[]>(exercises);
  const [idx, setIdx] = useState(0);
  const [firstTry, setFirstTry] = useState(0);
  const [missed, setMissed] = useState<Exercise[]>([]);
  const [round, setRound] = useState<"main" | "review">("main");
  const [wrongRun, setWrongRun] = useState<{ n: number; skill: Exercise["skill"] | null }>({ n: 0, skill: null });
  const seen = useRef(new Set<string>());

  useEffect(() => {
    setQueue(exercises);
    setIdx(0);
    setFirstTry(0);
    setMissed([]);
    setRound("main");
    seen.current = new Set();
  }, [exercises]);

  const ex = queue[idx];
  const progress = round === "main" ? idx / queue.length : 1;

  function next(o: ExerciseOutcome) {
    const isFirst = !seen.current.has(ex.id);
    seen.current.add(ex.id);
    setWrongRun((w) => (o.correct ? { n: 0, skill: null } : { n: w.n + 1, skill: ex.skill }));
    let newMissed = missed;
    if (isFirst && o.correct) setFirstTry((n) => n + 1);
    if (isFirst && !o.correct) {
      newMissed = [...missed, ex];
      setMissed(newMissed);
    }
    if (idx + 1 < queue.length) return setIdx(idx + 1);
    if (round === "main" && reviewMistakes && newMissed.length) {
      setRound("review");
      setQueue(newMissed);
      setIdx(0);
      return;
    }
    onFinish({ total: exercises.length, firstTryCorrect: firstTry + (isFirst && o.correct ? 1 : 0), missed: newMissed });
  }

  if (!ex) return null;
  return (
    <div>
      <div className="mb-6 flex items-center gap-3">
        {title}
        <div className="flex-1">
          <Progress value={progress} />
        </div>
        <span className="text-xs tabular-nums text-muted">{round === "main" ? `${idx + 1} / ${queue.length}` : `Review ${idx + 1} / ${queue.length}`}</span>
      </div>
      {round === "review" && idx === 0 && (
        <div className="mb-4 flex items-center gap-3 rounded-[3px] bg-warn-soft px-3 py-2 text-sm">
          <Wortel pose="thinking" size={56} title="Wortel is thinking" />
          Let's try the ones you missed once more. Second tries are where it sticks.
        </div>
      )}
      {wrongRun.n >= 2 && !(round === "review" && idx === 0) && <WortelNudge skill={wrongRun.skill} onClose={() => setWrongRun({ n: 0, skill: null })} />}
      <ExerciseCard key={ex.id + round} exercise={ex} source={source} onContinue={next} />
    </div>
  );
}

/** Wortel steps in after two misses in a row, with a reminder from the matching grammar topic. */
function WortelNudge({ skill, onClose }: { skill: Exercise["skill"] | null; onClose: () => void }) {
  const topic = skill ? topicForSkill(skill) : undefined;
  return (
    <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mb-5 flex items-start gap-3 border-l-[3px] border-accent bg-surface p-3 pr-4" role="status">
      <Wortel pose="encouraging" size={64} title="Wortel offers a hint" />
      <div className="min-w-0 flex-1 pt-1 text-[14.5px]">
        <p className="font-semibold">Two wrong in a row.</p>
        {topic ? (
          <p className="mt-0.5 text-ink-2">
            Quick reminder about <span className="font-medium">{topic.title.toLowerCase()}</span>: {topic.summary}
          </p>
        ) : (
          <p className="mt-0.5 text-ink-2">Read the explanation before the next one. Slower beats guessing.</p>
        )}
      </div>
      <button onClick={onClose} className="rounded-md p-1 text-muted hover:text-ink" aria-label="Dismiss hint">
        <X className="size-4" />
      </button>
    </motion.div>
  );
}

function Progress({ value }: { value: number }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-surface-2">
      <motion.div className="h-full rounded-full bg-brand" animate={{ width: `${Math.max(2, value * 100)}%` }} transition={{ duration: 0.3 }} />
    </div>
  );
}

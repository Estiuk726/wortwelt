"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Check, X, Sparkles, ClipboardCheck, ChevronDown } from "lucide-react";
import { WRITING_PROMPTS } from "@/content/extras";
import { useLearner } from "@/components/learner";
import { PageHeader, LocalTime, Card, Badge, Button, Notice, Textarea, EmptyState, Spinner } from "@/components/ui";
import { UmlautBar } from "@/components/exercise";
import { AiNotConfigured } from "@/components/conversation";
import { api, cx } from "@/lib/client/api";
import { CATEGORY_LABEL } from "@/content/skills";
import type { MistakeCategory } from "@/content/types";

interface AiFeedback {
  correctedText: string;
  mistakes: { original: string; correction: string; explanation: string; category: string }[];
  strengths: string[];
  suggestions: string[];
  improvedVersion: string;
  levelComment: string;
}
interface Submission {
  id: string;
  promptId: string;
  text: string;
  checks: { label: string; ok: boolean }[];
  feedback: AiFeedback | null;
  createdAt: string;
}

export function WritingStudio() {
  const params = useSearchParams();
  const promptId = params.get("prompt");
  const [subs, setSubs] = useState<Submission[] | null>(null);
  const load = useCallback(() => api<{ submissions: Submission[] }>("/api/writing").then((r) => setSubs(r.submissions)).catch(() => setSubs([])), []);
  useEffect(() => {
    load();
  }, [load]);
  if (promptId && WRITING_PROMPTS.some((p) => p.id === promptId)) return <Editor id={promptId} history={(subs ?? []).filter((s) => s.promptId === promptId)} onSaved={load} />;
  return (
    <div>
      <PageHeader title="Writing studio" description="Write short texts for real situations. Check them against the task yourself, compare with a model answer, and get detailed corrections if AI is set up." back={{ href: "/immersion", label: "Immersion" }} />
      {(["A1", "A2"] as const).map((lvl) => (
        <section key={lvl} className="mb-8">
          <h2 className="mb-3 serif text-[20px] font-medium">{lvl}</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {WRITING_PROMPTS.filter((p) => p.level === lvl).map((p) => {
              const n = subs?.filter((s) => s.promptId === p.id).length ?? 0;
              return (
                <Link key={p.id} href={`/immersion/write?prompt=${p.id}`} className="group">
                  <Card className="h-full p-4 transition-colors group-hover:border-line-strong">
                    <p className="font-semibold">{p.title}</p>
                    <p className="mt-1 text-sm text-muted">{p.task}</p>
                    <p className="mt-2 text-xs text-muted">
                      {p.minWords}+ words{n > 0 && ` · ${n} submission${n === 1 ? "" : "s"}`}
                    </p>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
      <section>
        <h2 className="mb-3 serif text-[20px] font-medium">Your history</h2>
        {subs === null ? <Spinner /> : subs.length === 0 ? <EmptyState pose="reading" title="Nothing submitted yet">Your texts and their feedback are kept here.</EmptyState> : <HistoryList subs={subs} showTitle />}
      </section>
    </div>
  );
}

function HistoryList({ subs, showTitle }: { subs: Submission[]; showTitle?: boolean }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <Card className="divide-y divide-line">
      {subs.map((s) => (
        <div key={s.id}>
          <button onClick={() => setOpen(open === s.id ? null : s.id)} className="flex w-full items-center gap-3 px-4 py-3 text-left" aria-expanded={open === s.id}>
            <span className="min-w-0 flex-1">
              {showTitle && <span className="block font-medium">{WRITING_PROMPTS.find((p) => p.id === s.promptId)?.title}</span>}
              <span className="de block truncate text-sm text-muted">{s.text}</span>
            </span>
            <span className="text-xs text-muted"><LocalTime value={s.createdAt} /></span>
            {s.feedback && <Badge tone="brand">AI feedback</Badge>}
            <ChevronDown className={cx("size-4 text-muted transition-transform", open === s.id && "rotate-180")} />
          </button>
          {open === s.id && (
            <div className="space-y-3 px-4 pb-4">
              <p className="de whitespace-pre-wrap rounded-[3px] bg-surface-2 p-3">{s.text}</p>
              <Checklist checks={s.checks} />
              {s.feedback && <FeedbackView fb={s.feedback} />}
            </div>
          )}
        </div>
      ))}
    </Card>
  );
}

function Checklist({ checks }: { checks: { label: string; ok: boolean }[] }) {
  return (
    <ul className="grid gap-1 text-sm sm:grid-cols-2">
      {checks.map((c) => (
        <li key={c.label} className="flex items-center gap-2">
          {c.ok ? <Check className="size-4 text-good" /> : <X className="size-4 text-bad" />} {c.label}
        </li>
      ))}
    </ul>
  );
}

function FeedbackView({ fb }: { fb: AiFeedback }) {
  return (
    <div className="space-y-4">
      <div>
        <p className="mb-1 text-sm font-medium">Corrected text</p>
        <p className="de whitespace-pre-wrap rounded-[3px] border border-good/30 bg-good-soft p-3">{fb.correctedText}</p>
      </div>
      {fb.mistakes.length > 0 ? (
        <div>
          <p className="mb-1 text-sm font-medium">Corrections ({fb.mistakes.length})</p>
          <ul className="space-y-2 text-sm">
            {fb.mistakes.map((m, i) => (
              <li key={i} className="rounded-[3px] border border-line p-3">
                <p>
                  <span className="de text-bad line-through decoration-1">{m.original}</span> → <span className="de font-medium text-good">{m.correction}</span>{" "}
                  {m.category in CATEGORY_LABEL && <Badge tone="neutral">{CATEGORY_LABEL[m.category as MistakeCategory]}</Badge>}
                </p>
                <p className="mt-1 text-ink-2">{m.explanation}</p>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="text-sm text-good">No errors found.</p>
      )}
      {fb.strengths.length > 0 && (
        <div>
          <p className="mb-1 text-sm font-medium">Strengths</p>
          <ul className="list-disc space-y-0.5 pl-5 text-sm text-ink-2">
            {fb.strengths.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      )}
      {fb.suggestions.length > 0 && (
        <div>
          <p className="mb-1 text-sm font-medium">Suggestions</p>
          <ul className="list-disc space-y-0.5 pl-5 text-sm text-ink-2">
            {fb.suggestions.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      )}
      <div>
        <p className="mb-1 text-sm font-medium">A more natural version</p>
        <p className="de whitespace-pre-wrap rounded-[3px] bg-surface-2 p-3">{fb.improvedVersion}</p>
      </div>
      <p className="text-sm text-ink-2">{fb.levelComment}</p>
      <p className="text-xs text-muted">AI feedback can occasionally be wrong. It isn't an exam grade.</p>
    </div>
  );
}

function Editor({ id, history, onSaved }: { id: string; history: Submission[]; onSaved: () => void }) {
  const p = WRITING_PROMPTS.find((x) => x.id === id)!;
  const router = useRouter();
  const { state, refresh } = useLearner();
  const draftKey = `satzbau-draft-${id}`;
  const [text, setText] = useState("");
  const [busy, setBusy] = useState<"check" | "ai" | null>(null);
  const [result, setResult] = useState<{ checks: { label: string; ok: boolean }[]; feedback: AiFeedback | null; aiError: string | null } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [model, setModel] = useState(false);
  const ref = useRef<HTMLTextAreaElement>(null);
  useEffect(() => setText(localStorage.getItem(draftKey) ?? ""), [draftKey]);
  useEffect(() => {
    localStorage.setItem(draftKey, text);
  }, [text, draftKey]);
  const words = text.trim().split(/\s+/).filter(Boolean).length;

  async function submit(wantAi: boolean) {
    setBusy(wantAi ? "ai" : "check");
    setError(null);
    try {
      const r = await api<{ checks: { label: string; ok: boolean }[]; feedback: AiFeedback | null; aiError: string | null }>("/api/writing", { body: { promptId: id, text, wantAi } });
      setResult(r);
      onSaved();
      refresh();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title={p.title} description={p.task} back={{ href: "/immersion/write", label: "Writing studio" }} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="p-4 text-sm">
          <p className="mb-1.5 font-medium">Include</p>
          <ul className="list-disc space-y-0.5 pl-5 text-ink-2">
            {p.points.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Card>
        <Card className="p-4 text-sm">
          <p className="mb-1.5 font-medium">Useful phrases</p>
          <ul className="de space-y-0.5 text-ink-2">
            {p.useful.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Card>
      </div>
      <div className="mt-5 space-y-2">
        <Textarea ref={ref} value={text} onChange={(e) => (setText(e.target.value), setResult(null))} rows={9} lang="de" spellCheck={false} className="de text-[17px]" placeholder="Schreib deinen Text hier…" aria-label="Your text" />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <UmlautBar onInsert={(c) => setText((t) => t + c)} />
          <span className={cx("text-sm tabular-nums", words >= p.minWords ? "text-good" : "text-muted")}>
            {words} / {p.minWords}+ words
          </span>
        </div>
      </div>
      {error && <Notice tone="bad" className="mt-3">{error}</Notice>}
      <div className="mt-4 flex flex-wrap gap-2">
        <Button variant="secondary" icon={<ClipboardCheck className="size-4" />} onClick={() => submit(false)} loading={busy === "check"} disabled={!text.trim() || !!busy}>
          Save & self-check
        </Button>
        {state?.ai.configured && (
          <Button icon={<Sparkles className="size-4" />} onClick={() => submit(true)} loading={busy === "ai"} disabled={!text.trim() || !!busy}>
            Get AI correction
          </Button>
        )}
        <Button variant="ghost" onClick={() => setModel((m) => !m)}>
          {model ? "Hide" : "Show"} model answer
        </Button>
      </div>
      {!state?.ai.configured && (
        <div className="mt-4">
          <AiNotConfigured feature="AI writing correction" />
        </div>
      )}
      {model && (
        <Card className="mt-4 p-4">
          <p className="mb-1 text-sm font-medium">Model answer</p>
          <p className="de text-ink-2">{p.model}</p>
        </Card>
      )}
      {result && (
        <Card className="mt-5 space-y-4 p-5">
          <p className="font-semibold">Self-check</p>
          <Checklist checks={result.checks} />
          <p className="text-xs text-muted">The self-check looks for the task's key elements. It can't judge grammar – compare with the model answer, or use AI correction.</p>
          {result.aiError && <Notice tone="warn">{result.aiError}</Notice>}
          {result.feedback && (
            <div className="border-t border-line pt-4">
              <p className="mb-3 font-semibold">AI correction</p>
              <FeedbackView fb={result.feedback} />
            </div>
          )}
          <div className="flex gap-2 border-t border-line pt-4">
            <Button variant="secondary" onClick={() => (localStorage.removeItem(draftKey), setText(""), setResult(null))}>
              Start a new version
            </Button>
            <Button variant="ghost" onClick={() => router.push("/immersion/write")}>
              Other tasks
            </Button>
          </div>
        </Card>
      )}
      {history.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 serif text-[20px] font-medium">Earlier versions</h2>
          <HistoryList subs={history} />
        </section>
      )}
    </div>
  );
}

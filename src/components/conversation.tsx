"use client";
import { useEffect, useRef, useState } from "react";
import { Send, Mic, MicOff, Languages, Lightbulb, Flag, Check, X } from "lucide-react";
import { api, ApiError, cx } from "@/lib/client/api";
import { useRecognition } from "@/lib/client/speech";
import { Button, Card, Notice, Spinner, Badge } from "./ui";
import { SpeakButton } from "./german";
import { UmlautBar } from "./exercise";
import { useLearner } from "./learner";

interface Turn {
  role: "user" | "assistant";
  content: string;
  translation?: string;
  correction?: { original: string; corrected: string; explanation: string } | null;
  hint?: string;
}
interface Feedback {
  summary: string;
  strengths: string[];
  mistakes: { original: string; corrected: string; explanation: string }[];
  usefulPhrases: { de: string; en: string }[];
  goalReached: boolean;
  score: number;
}

export function AiNotConfigured({ feature }: { feature: string }) {
  return (
    <Notice tone="warn" title={`${feature} needs an AI key on the server`}>
      This feature uses Claude through the server. It isn't configured yet: the administrator needs to set <code className="rounded bg-surface px-1">ANTHROPIC_API_KEY</code> in the server's environment (see the README) and restart the app. Everything else in Wortwelt works without it.
    </Notice>
  );
}

export function ConversationPanel({ mode, refId, objective, onFinished }: { mode: "scenario" | "free" | "guided"; refId: string; objective: string; onFinished?: (score: number) => void }) {
  const { state, refresh } = useLearner();
  const [conv, setConv] = useState<string | null>(null);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showEn, setShowEn] = useState<Set<number>>(new Set());
  const [finished, setFinished] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [fbBusy, setFbBusy] = useState(false);
  const rec = useRecognition();
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (rec.transcript) setText(rec.transcript);
  }, [rec.transcript]);
  useEffect(() => endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), [turns, busy]);

  async function send(message?: string) {
    setBusy(true);
    setError(null);
    try {
      const r = await api<{ conversationId: string; messages: Turn[]; finished: boolean }>("/api/ai/converse", { body: { conversationId: conv, mode, ref: refId, message } });
      setConv(r.conversationId);
      setTurns(r.messages);
      setFinished(r.finished);
      setText("");
    } catch (e) {
      setError((e as ApiError).message);
    } finally {
      setBusy(false);
    }
  }

  async function getFeedback() {
    if (!conv) return;
    setFbBusy(true);
    setError(null);
    try {
      const fb = await api<Feedback>("/api/ai/feedback", { body: { conversationId: conv } });
      setFeedback(fb);
      onFinished?.(fb.score);
      refresh();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setFbBusy(false);
    }
  }

  if (!state) return null;
  if (!state.ai.configured) return <AiNotConfigured feature="Free conversation" />;

  if (feedback)
    return (
      <Card className="space-y-5 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="serif text-[20px] font-medium">Conversation feedback</h3>
          <Badge tone={feedback.goalReached ? "good" : "warn"}>{feedback.goalReached ? "Goal reached" : "Goal not reached yet"}</Badge>
        </div>
        <p className="text-ink-2">{feedback.summary}</p>
        {feedback.strengths.length > 0 && (
          <div>
            <p className="mb-1 font-medium">What went well</p>
            <ul className="space-y-1 text-sm text-ink-2">
              {feedback.strengths.map((s) => (
                <li key={s} className="flex gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-good" /> {s}
                </li>
              ))}
            </ul>
          </div>
        )}
        {feedback.mistakes.length > 0 && (
          <div>
            <p className="mb-1 font-medium">To improve</p>
            <ul className="space-y-2 text-sm">
              {feedback.mistakes.map((m, i) => (
                <li key={i} className="rounded-[3px] bg-surface-2 p-3">
                  <p className="de text-bad line-through decoration-1">{m.original}</p>
                  <p className="de text-good">{m.corrected}</p>
                  <p className="mt-1 text-ink-2">{m.explanation}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
        {feedback.usefulPhrases.length > 0 && (
          <div>
            <p className="mb-1 font-medium">Useful phrases for next time</p>
            <ul className="space-y-1.5">
              {feedback.usefulPhrases.map((p) => (
                <li key={p.de} className="flex items-center gap-2">
                  <SpeakButton text={p.de} />
                  <span className="de">{p.de}</span> <span className="text-sm text-muted">– {p.en}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <p className="text-xs text-muted">Feedback is generated by AI and can occasionally be wrong. It is practice feedback, not an assessment.</p>
        <Button variant="secondary" onClick={() => (setFeedback(null), setTurns([]), setConv(null), setFinished(false))}>
          Start a new conversation
        </Button>
      </Card>
    );

  return (
    <Card className="flex flex-col">
      <div className="border-b border-line px-4 py-3 text-sm text-ink-2 sm:px-5">
        <span className="font-medium text-ink">Goal: </span>
        {objective}
      </div>
      <div className="max-h-[55dvh] min-h-48 space-y-3 overflow-y-auto px-4 py-4 sm:px-5" aria-live="polite">
        {turns.length === 0 && !busy && (
          <div className="py-6 text-center">
            <p className="text-muted">Your partner speaks first. Reply in German – short sentences are fine.</p>
            <Button className="mt-3" onClick={() => send()}>
              Start
            </Button>
          </div>
        )}
        {turns.map((t, i) =>
          t.role === "assistant" ? (
            <div key={i} className="flex items-start gap-2">
              <SpeakButton text={t.content} />
              <div className="max-w-[85%] rounded-[3px] rounded-tl-md border border-line bg-surface-2/60 px-4 py-2.5">
                <p className="de text-[17px] leading-snug">{t.content}</p>
                {showEn.has(i) && t.translation && <p className="mt-1 text-sm text-muted">{t.translation}</p>}
                <div className="mt-1.5 flex gap-3 text-xs text-muted">
                  {t.translation && (
                    <button onClick={() => setShowEn((s) => new Set(s.has(i) ? [...s].filter((x) => x !== i) : [...s, i]))} className="inline-flex items-center gap-1 hover:text-ink">
                      <Languages className="size-3.5" /> {showEn.has(i) ? "Hide" : "Translate"}
                    </button>
                  )}
                  {i === turns.length - 1 && t.hint && (
                    <details className="inline">
                      <summary className="inline-flex cursor-pointer items-center gap-1 hover:text-ink">
                        <Lightbulb className="size-3.5" /> Hint
                      </summary>
                      <span className="mt-1 block text-ink-2">{t.hint}</span>
                    </details>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div key={i} className="flex flex-col items-end">
              <div className="de max-w-[85%] rounded-[3px] rounded-tr-md bg-brand px-4 py-2.5 text-[17px] text-brand-ink">{t.content}</div>
              {t.correction && (
                <div className="mt-1 max-w-[85%] rounded-[3px] border border-warn/30 bg-warn-soft px-3 py-2 text-sm">
                  <p>
                    <span className="de text-bad line-through decoration-1">{t.correction.original}</span> → <span className="de font-medium text-good">{t.correction.corrected}</span>
                  </p>
                  <p className="text-ink-2">{t.correction.explanation}</p>
                </div>
              )}
            </div>
          ),
        )}
        {busy && <Spinner label="Thinking" />}
        <div ref={endRef} />
      </div>
      {error && <Notice tone="bad" className="mx-4 mb-3">{error}</Notice>}
      {turns.length > 0 && (
        <div className="space-y-2 border-t border-line px-4 py-3 sm:px-5">
          {finished && <p className="text-sm font-medium text-good">Your partner has wrapped up. Get feedback when you're ready.</p>}
          <form
            className="flex items-end gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (text.trim() && !busy) send(text.trim());
            }}
          >
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  if (text.trim() && !busy) send(text.trim());
                }
              }}
              rows={1}
              lang="de"
              placeholder="Auf Deutsch antworten…"
              aria-label="Your reply"
              className="de min-h-11 flex-1 resize-none rounded-[3px] border border-line-strong bg-surface px-3.5 py-2.5 text-[17px] focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
            {rec.supported && (
              <button type="button" onClick={rec.listening ? rec.stop : rec.start} className={cx("grid size-11 shrink-0 place-items-center rounded-[3px] border", rec.listening ? "border-bad bg-bad-soft text-bad" : "border-line-strong text-ink-2 hover:text-ink")} aria-label={rec.listening ? "Stop dictation" : "Speak your reply"} title="Uses your browser's speech recognition">
                {rec.listening ? <MicOff className="size-4" /> : <Mic className="size-4" />}
              </button>
            )}
            <Button type="submit" disabled={!text.trim() || busy} className="h-11" aria-label="Send">
              <Send className="size-4" />
            </Button>
          </form>
          {rec.error && <p className="text-xs text-bad">{rec.error}</p>}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <UmlautBar onInsert={(c) => setText((t) => t + c)} />
            <Button variant="ghost" size="sm" icon={<Flag className="size-4" />} onClick={getFeedback} loading={fbBusy} disabled={turns.filter((t) => t.role === "user").length < 2}>
              Finish & get feedback
            </Button>
          </div>
          {rec.supported === false && <p className="text-xs text-muted">Voice input isn't available in this browser, so this is text-only. Chrome, Edge and Safari support dictation.</p>}
        </div>
      )}
    </Card>
  );
}

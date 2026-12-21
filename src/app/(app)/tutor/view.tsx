"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Send, Plus, BookmarkPlus, Check, Search, History } from "lucide-react";
import { useLearner } from "@/components/learner";
import { PageHeader, LocalTime, Card, Button, Notice, Spinner, Input, useToast } from "@/components/ui";
import { AiNotConfigured } from "@/components/conversation";
import { Markdown } from "@/components/rich";
import { UmlautBar } from "@/components/exercise";
import { api, cx } from "@/lib/client/api";
import { GRAMMAR_TOPICS } from "@/content/grammar";
import { VOCAB, ARTICLE } from "@/content/vocab";
import { deUmlaut } from "@/lib/answer";

interface Turn {
  role: "user" | "assistant";
  content: string;
}
const VOCAB_RE = /\[\[VOCAB:\s*([^|\]]+)\|\s*([^\]]+)\]\]/g;

const STARTERS = ["When do I use dem and when den?", "Is it “Ich habe Hunger” or “Ich bin Hunger”?", "Explain weil vs. denn with examples.", "Correct this: Gestern ich bin ins Kino gegangen."];

export function TutorView() {
  const { state } = useLearner();
  const [convs, setConvs] = useState<{ id: string; messages: Turn[]; updatedAt: string }[]>([]);
  const [convId, setConvId] = useState<string | null>(null);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state?.ai.configured) api<{ conversations: typeof convs }>("/api/ai/tutor").then((r) => setConvs(r.conversations)).catch(() => {});
  }, [state?.ai.configured]);
  useEffect(() => endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), [turns, busy]);

  async function send(msg: string) {
    if (!msg.trim() || busy) return;
    setBusy(true);
    setError(null);
    setTurns((t) => [...t, { role: "user", content: msg }]);
    setText("");
    try {
      const r = await api<{ conversationId: string; reply: string }>("/api/ai/tutor", { body: { conversationId: convId, message: msg } });
      setConvId(r.conversationId);
      setTurns((t) => [...t, { role: "assistant", content: r.reply }]);
      api<{ conversations: typeof convs }>("/api/ai/tutor").then((x) => setConvs(x.conversations)).catch(() => {});
    } catch (e) {
      setError((e as Error).message);
      setTurns((t) => t.slice(0, -1));
      setText(msg);
    } finally {
      setBusy(false);
    }
  }

  if (!state) return null;
  if (!state.ai.configured)
    return (
      <div className="mx-auto max-w-3xl">
        <PageHeader title="AI Tutor" description="Ask about grammar, words or your own sentences." />
        <AiNotConfigured feature="The AI Tutor" />
        <NotesSearch />
      </div>
    );

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title="AI Tutor"
        description={`Ask anything about German. Answers are pitched at ${state.profile.level} and grounded in your course notes and your recent mistakes.`}
        actions={
          <>
            <Button variant="ghost" icon={<History className="size-4" />} onClick={() => setShowHistory((s) => !s)} aria-expanded={showHistory}>
              History
            </Button>
            <Button variant="secondary" icon={<Plus className="size-4" />} onClick={() => (setTurns([]), setConvId(null))}>
              New chat
            </Button>
          </>
        }
      />
      {showHistory && (
        <Card className="mb-4 divide-y divide-line">
          {convs.length === 0 && <p className="p-4 text-sm text-muted">No earlier chats.</p>}
          {convs.map((c) => (
            <button key={c.id} onClick={() => (setConvId(c.id), setTurns(c.messages), setShowHistory(false))} className={cx("block w-full px-4 py-2.5 text-left text-sm hover:bg-surface-2/60", c.id === convId && "bg-brand-soft/50")}>
              <span className="block truncate font-medium">{c.messages[0]?.content}</span>
              <span className="text-xs text-muted"><LocalTime value={c.updatedAt} mode="datetime" /></span>
            </button>
          ))}
        </Card>
      )}
      <Card className="flex flex-col">
        <div className="min-h-64 space-y-4 px-4 py-5 sm:px-6" aria-live="polite">
          {turns.length === 0 && (
            <div className="space-y-3">
              <p className="text-muted">Try one of these, or ask your own question:</p>
              <div className="flex flex-wrap gap-2">
                {STARTERS.map((s) => (
                  <button key={s} onClick={() => send(s)} className="rounded-[3px] border border-line bg-surface px-3 py-1.5 text-left text-sm hover:border-brand">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          {turns.map((t, i) => (t.role === "user" ? <UserBubble key={i} text={t.content} /> : <TutorBubble key={i} text={t.content} />))}
          {busy && <Spinner label="Thinking" />}
          <div ref={endRef} />
        </div>
        {error && <Notice tone="bad" className="mx-4 mb-3">{error}</Notice>}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(text);
          }}
          className="space-y-2 border-t border-line px-4 py-3 sm:px-6"
        >
          <div className="flex items-end gap-2">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(text);
                }
              }}
              rows={2}
              placeholder="Ask a question or paste a sentence to check…"
              aria-label="Message the tutor"
              className="min-h-11 flex-1 resize-none rounded-[3px] border border-line-strong bg-surface px-3.5 py-2.5 text-[16px] focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
            <Button type="submit" disabled={!text.trim() || busy} className="h-11" aria-label="Send">
              <Send className="size-4" />
            </Button>
          </div>
          <UmlautBar onInsert={(c) => setText((t) => t + c)} />
        </form>
      </Card>
      <p className="mt-3 text-xs text-muted">The tutor is an AI and can make mistakes. For anything important, check the grammar lab or a teacher.</p>
    </div>
  );
}

function UserBubble({ text }: { text: string }) {
  return (
    <div className="flex justify-end">
      <p className="max-w-[85%] whitespace-pre-wrap rounded-[3px] rounded-tr-md bg-ink px-4 py-2.5 text-paper">{text}</p>
    </div>
  );
}

function TutorBubble({ text }: { text: string }) {
  const words = [...text.matchAll(VOCAB_RE)].map((m) => ({ de: m[1].trim(), en: m[2].trim() }));
  const body = text.replace(VOCAB_RE, "").trim();
  return (
    <div className="max-w-[92%] space-y-3 text-[15px] leading-relaxed text-ink">
      <Markdown text={body} />
      {words.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-1">
          {words.map((w) => (
            <SaveWord key={w.de} de={w.de} en={w.en} />
          ))}
        </div>
      )}
    </div>
  );
}

function SaveWord({ de, en }: { de: string; en: string }) {
  const { refresh } = useLearner();
  const toast = useToast();
  const [saved, setSaved] = useState(false);
  async function save() {
    const m = de.match(/^(der|die|das)\s+(.+)$/i);
    const gender = m ? ({ der: "m", die: "f", das: "n" } as const)[m[1].toLowerCase() as "der"] : undefined;
    try {
      await api("/api/srs/cards", { body: { custom: { de: m ? m[2] : de, en, ...(gender ? { gender } : {}) }, source: "tutor" } });
      setSaved(true);
      refresh();
    } catch (e) {
      toast((e as Error).message, "bad");
    }
  }
  return (
    <button onClick={save} disabled={saved} className="inline-flex items-center gap-1.5 rounded-[3px] border border-line bg-surface px-2.5 py-1 text-sm hover:border-brand disabled:opacity-70">
      {saved ? <Check className="size-3.5 text-good" /> : <BookmarkPlus className="size-3.5 text-brand" />}
      <span className="de">{de}</span> <span className="text-muted">– {en}</span>
    </button>
  );
}

/** Works without AI: a plain search over the course's own grammar notes and dictionary. */
function NotesSearch() {
  const [q, setQ] = useState("");
  const res = useMemo(() => {
    const n = deUmlaut(q.trim().toLowerCase());
    if (n.length < 2) return null;
    const topics = GRAMMAR_TOPICS.filter((t) => deUmlaut([t.title, t.summary, ...t.keyPoints, ...t.examples.flat()].join(" ").toLowerCase()).includes(n)).slice(0, 5);
    const words = VOCAB.filter((v) => deUmlaut(v.de.toLowerCase()).includes(n) || v.en.toLowerCase().includes(n)).slice(0, 8);
    return { topics, words };
  }, [q]);
  return (
    <section className="mt-6">
      <h2 className="mb-1 serif text-[20px] font-medium">Search the course notes instead</h2>
      <p className="mb-3 text-sm text-muted">This is a plain search of Wortwelt's grammar notes and dictionary – no AI involved.</p>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. dative, weil, Perfekt, Tisch" className="pl-9" aria-label="Search course notes" />
      </div>
      {res && (
        <div className="mt-4 space-y-3">
          {res.topics.map((t) => (
            <Link key={t.id} href={`/practice/grammar/${t.id}`}>
              <Card className="mb-2 p-4 hover:border-line-strong">
                <p className="font-medium">{t.title}</p>
                <p className="text-sm text-muted">{t.summary}</p>
              </Card>
            </Link>
          ))}
          {res.words.length > 0 && (
            <Card className="divide-y divide-line">
              {res.words.map((v) => (
                <p key={v.id} className="px-4 py-2 text-sm">
                  <span className="de font-medium">{v.gender ? `${ARTICLE[v.gender]} ${v.de}` : v.de}</span> – {v.en}
                </p>
              ))}
            </Card>
          )}
          {!res.topics.length && !res.words.length && <p className="text-sm text-muted">Nothing found for “{q}”.</p>}
        </div>
      )}
    </section>
  );
}

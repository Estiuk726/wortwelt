"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { useLearner } from "@/components/learner";
import { PageHeader, Button, ButtonLink, Card, EmptyState, Segmented, Badge, Kbd, useToast } from "@/components/ui";
import { Noun, SpeakButton, Article } from "@/components/german";
import { UmlautBar } from "@/components/exercise";
import { preview, isDue, type ReviewRating } from "@/lib/srs";
import { api, cx } from "@/lib/client/api";
import { normalize, deUmlaut } from "@/lib/answer";
import { wordOf, spoken, type WordView } from "@/lib/client/words";
import { useSpeech } from "@/lib/client/speech";
import { ARTICLE, VOCAB, withArticle } from "@/content/vocab";
import { Wortel } from "@/components/wortel";
import type { CardView } from "@/lib/types";

type Mode = "flash" | "recall" | "listen" | "article";
const MODES: { value: Mode; label: string }[] = [
  { value: "flash", label: "Flashcards" },
  { value: "recall", label: "Type it" },
  { value: "listen", label: "Listen" },
  { value: "article", label: "Articles" },
];
const RATINGS: { r: ReviewRating; label: string; cls: string }[] = [
  { r: "again", label: "Again", cls: "border-bad/40 text-bad hover:bg-bad-soft" },
  { r: "hard", label: "Hard", cls: "border-warn/40 text-warn hover:bg-warn-soft" },
  { r: "good", label: "Good", cls: "border-brand/40 text-brand hover:bg-brand-soft" },
  { r: "easy", label: "Easy", cls: "border-der/40 text-der hover:bg-der-soft" },
];

const SESSION = 20;

export function ReviewSession() {
  const { state, refresh } = useLearner();
  const toast = useToast();
  const [mode, setMode] = useState<Mode>("flash");
  const [queue, setQueue] = useState<CardView[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [typed, setTyped] = useState("");
  const [verdict, setVerdict] = useState<null | boolean>(null);
  const [busy, setBusy] = useState(false);
  const [stats, setStats] = useState({ done: 0, again: 0 });
  const [extra, setExtra] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { speak } = useSpeech(state?.profile.ttsRate ?? 1);

  const build = (m: Mode, includeAhead: boolean) => {
    if (!state) return [];
    const now = new Date();
    let cards = state.cards.filter((c) => (includeAhead ? true : isDue(c.card, now)));
    if (m === "article") cards = cards.filter((c) => wordOf(c)?.gender);
    if (includeAhead) cards = cards.sort((a, b) => b.card.difficulty - a.card.difficulty);
    else cards = cards.sort((a, b) => a.due.localeCompare(b.due));
    return cards.slice(0, SESSION);
  };

  useEffect(() => {
    if (state && queue === null) setQueue(build(mode, false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  const card = queue?.[idx];
  const word = card ? wordOf(card) : null;
  const intervals = useMemo(() => (card ? preview(card.card) : null), [card]);

  useEffect(() => {
    setRevealed(false);
    setTyped("");
    setVerdict(null);
    if (word && mode === "listen") setTimeout(() => speak(spoken(word)), 250);
    if (mode === "recall" || mode === "listen") setTimeout(() => inputRef.current?.focus(), 50);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [card?.wordId, idx, mode]);

  function switchMode(m: Mode) {
    setMode(m);
    setQueue(build(m, extra));
    setIdx(0);
  }

  async function rate(r: ReviewRating) {
    if (!card || busy) return;
    setBusy(true);
    try {
      const res = await api<{ card: CardView["card"] }>("/api/srs/review", { body: { wordId: card.wordId, rating: r, mode } });
      setStats((s) => ({ done: s.done + 1, again: s.again + (r === "again" ? 1 : 0) }));
      // Cards due again within this session come back at the end of the queue.
      const soon = new Date(res.card.due).getTime() - Date.now() < 10 * 60_000;
      setQueue((q) => (q && soon ? [...q, { ...card, card: res.card, due: res.card.due }] : q));
      setIdx((i) => i + 1);
    } catch (e) {
      toast((e as Error).message, "bad");
    } finally {
      setBusy(false);
    }
  }

  function checkTyped() {
    if (!word) return;
    const want = mode === "listen" || mode === "recall" ? spoken(word) : word.de;
    const n = (s: string) => deUmlaut(normalize(s).toLowerCase());
    const ok = n(typed) === n(want) || (!word.gender && n(typed) === n(word.de)) || (mode === "listen" && n(typed) === n(word.de));
    setVerdict(ok);
    setRevealed(true);
  }

  function pickArticle(a: string) {
    if (!word?.gender || revealed) return;
    const ok = a === ARTICLE[word.gender];
    setVerdict(ok);
    setRevealed(true);
  }

  // keyboard shortcuts
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t.tagName === "INPUT" || t.tagName === "TEXTAREA";
      if (!card) return;
      if (!revealed) {
        if (mode === "flash" && (e.key === " " || e.key === "Enter")) {
          e.preventDefault();
          setRevealed(true);
        }
        if ((mode === "recall" || mode === "listen") && e.key === "Enter" && typing) {
          e.preventDefault();
          checkTyped();
        }
        if (mode === "article" && ["1", "2", "3"].includes(e.key)) pickArticle(["der", "die", "das"][Number(e.key) - 1]);
        return;
      }
      if (typing && e.key !== "Enter") return;
      const i = ["1", "2", "3", "4"].indexOf(e.key);
      if (i >= 0) rate(RATINGS[i].r);
      if (e.key === "Enter" && verdict !== null) {
        e.preventDefault();
        rate(verdict ? "good" : "again");
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  });

  if (!state) return null;
  const header = (
    <PageHeader
      title="Vocabulary review"
      description="Spaced repetition (FSRS). Rate honestly: the schedule adapts to how well you actually remember each word."
      back={{ href: "/practice", label: "Practice" }}
      actions={<Segmented label="Review mode" value={mode} onChange={switchMode} options={MODES} />}
    />
  );

  if (!state.cards.length)
    return (
      <div className="mx-auto max-w-3xl">
        {header}
        <EmptyState pose="card" title="Your review deck is empty" action={<ButtonLink href="/learn">Go to lessons</ButtonLink>}>
          Words are added when you finish a lesson, save a word while reading, or add one yourself in Vocabulary.
        </EmptyState>
      </div>
    );

  if (!queue || idx >= queue.length)
    return (
      <div className="mx-auto max-w-3xl">
        {header}
        <Card className="p-6">
          <div className="flex flex-wrap items-center gap-5">
          <Wortel pose={stats.done ? "celebrating" : "card"} size={110} />
          <div className="min-w-0 flex-1">
          <p className="display text-[28px] leading-tight">{stats.done ? "Session complete" : "Nothing due right now"}</p>
          <p className="mt-1 text-ink-2">
            {stats.done ? `${stats.done} reviews · ${stats.done - stats.again} remembered.` : "Come back later – the next words are scheduled for when you're about to forget them."} {state.dueCount > 0 && `${state.dueCount} more are due.`}
          </p>
          </div>
          </div>
          {!stats.done && state.dueCount === 0 && <NewWordSuggestion />}
          <div className="mt-5 flex flex-wrap gap-2">
            {state.dueCount > 0 && (
              <Button onClick={() => (setExtra(false), setQueue(build(mode, false)), setIdx(0), refresh())}>Continue reviewing</Button>
            )}
            <Button variant="secondary" onClick={() => (setExtra(true), setQueue(build(mode, true)), setIdx(0))}>
              Practise hardest words early
            </Button>
            <ButtonLink href="/practice" variant="ghost">
              Done
            </ButtonLink>
          </div>
          {extra && <p className="mt-3 text-xs text-muted">Reviewing early still updates the schedule, but intervals grow less than on-time reviews.</p>}
        </Card>
      </div>
    );

  return (
    <div className="mx-auto max-w-3xl">
      {header}
      <div className="mb-4 flex items-center gap-3 text-sm text-muted">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-2">
          <div className="h-full rounded-full bg-brand transition-[width]" style={{ width: `${(idx / queue.length) * 100}%` }} />
        </div>
        <span className="tabular-nums">
          {idx + 1} / {queue.length}
        </span>
        <Badge tone={card!.status === "difficult" ? "bad" : card!.status === "new" ? "brand" : "neutral"}>{card!.status}</Badge>
      </div>
      {word && (
        <Card className="p-6 sm:p-8">
          <FrontSide word={word} mode={mode} revealed={revealed} onArticle={pickArticle} verdict={verdict} />
          {(mode === "recall" || mode === "listen") && !revealed && (
            <div className="mt-6 space-y-2">
              <input
                ref={inputRef}
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                placeholder={mode === "listen" ? "Type what you hear (with article for nouns)" : "German, with article for nouns"}
                className="de w-full rounded-[3px] border border-line-strong bg-surface px-4 py-3 text-xl focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                autoCapitalize="off"
                autoComplete="off"
                spellCheck={false}
                lang="de"
                aria-label="Your answer"
              />
              <div className="flex items-center justify-between gap-2">
                <UmlautBar onInsert={(c) => (setTyped((t) => t + c), inputRef.current?.focus())} />
                <div className="flex gap-2">
                  {mode === "listen" && (
                    <Button variant="ghost" onClick={() => speak(spoken(word), { rate: 0.7 })}>
                      Slower
                    </Button>
                  )}
                  <Button onClick={checkTyped} disabled={!typed.trim()}>
                    Check
                  </Button>
                </div>
              </div>
            </div>
          )}
          {mode === "flash" && !revealed && (
            <div className="mt-8 flex items-center justify-center gap-3">
              <Button size="lg" onClick={() => setRevealed(true)}>
                Show answer
              </Button>
              <span className="hidden text-xs text-muted sm:inline">
                <Kbd>Space</Kbd>
              </span>
            </div>
          )}
          {revealed && <BackSide word={word} typed={mode === "recall" || mode === "listen" ? typed : null} verdict={verdict} />}
          {revealed && intervals && (
            <div className="mt-8">
              <p className="mb-2 text-center text-sm text-muted">{verdict === null ? "How well did you remember it?" : verdict ? "Correct – how easy was it?" : "Not this time. Choose Again to see it soon."}</p>
              <div className="grid grid-cols-4 gap-2">
                {RATINGS.map((x, i) => (
                  <button key={x.r} disabled={busy} onClick={() => rate(x.r)} className={cx("rounded-[3px] border-2 bg-surface px-2 py-2.5 text-center transition-colors disabled:opacity-50", x.cls, verdict !== null && ((verdict && x.r === "good") || (!verdict && x.r === "again")) && "ring-2 ring-offset-2 ring-offset-surface")}>
                    <span className="block font-semibold">{x.label}</span>
                    <span className="text-xs text-muted">
                      {intervals[x.r]} · <span className="hidden sm:inline">key </span>
                      {i + 1}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}

function FrontSide({ word, mode, revealed, onArticle, verdict }: { word: WordView; mode: Mode; revealed: boolean; onArticle: (a: string) => void; verdict: boolean | null }) {
  if (mode === "flash")
    return (
      <div className="flex flex-col items-center gap-3 text-center">
        <Noun entry={word} className="text-4xl" />
        <SpeakButton text={spoken(word)} size="md" />
      </div>
    );
  if (mode === "recall")
    return (
      <div className="text-center">
        <p className="text-sm text-muted">How do you say this in German?</p>
        <p className="mt-2 text-3xl font-medium">{word.en}</p>
        {word.gender && <p className="mt-1 text-sm text-muted">noun – include the article</p>}
      </div>
    );
  if (mode === "listen")
    return (
      <div className="flex flex-col items-center gap-3 text-center">
        <p className="text-sm text-muted">Listen and type the word</p>
        <SpeakButton text={spoken(word)} size="md" />
      </div>
    );
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <p className="de text-4xl">{word.de}</p>
      <p className="text-muted">{word.en}</p>
      <div className="grid w-full max-w-sm grid-cols-3 gap-2">
        {(["der", "die", "das"] as const).map((a) => {
          const right = word.gender && ARTICLE[word.gender] === a;
          return (
            <button key={a} disabled={revealed} onClick={() => onArticle(a)} className={cx("rounded-[3px] border-2 py-3 text-xl", !revealed && "border-line hover:border-ink-2/40", revealed && right && "border-good bg-good-soft", revealed && !right && "border-line opacity-50")}>
              <Article a={a} />
            </button>
          );
        })}
      </div>
      {verdict !== null && <p className={cx("text-sm font-medium", verdict ? "text-good" : "text-bad")}>{verdict ? "Richtig!" : `It's ${ARTICLE[word.gender!]} ${word.de}.`}</p>}
    </div>
  );
}

function BackSide({ word, typed, verdict }: { word: WordView; typed: string | null; verdict: boolean | null }) {
  return (
    <div className="mt-6 space-y-3 border-t border-line pt-6 text-center">
      {typed !== null && (
        <p className={cx("flex items-center justify-center gap-2 font-medium", verdict ? "text-good" : "text-bad")}>
          {verdict ? <Check className="size-4" /> : <X className="size-4" />} {verdict ? "Correct" : <>You wrote “<span className="de">{typed}</span>”</>}
        </p>
      )}
      <div className="flex items-center justify-center gap-2">
        <Noun entry={word} showPlural className="text-2xl" />
        <SpeakButton text={spoken(word)} />
      </div>
      <p className="text-lg">{word.en}</p>
      {word.forms && <p className="text-sm text-muted">{word.forms}</p>}
      {word.example && (
        <div className="mx-auto max-w-md rounded-[3px] bg-surface-2 px-4 py-3">
          <p className="de">{word.example}</p>
          {word.exampleEn && <p className="text-sm text-muted">{word.exampleEn}</p>}
        </div>
      )}
    </div>
  );
}

/** When nothing is due, Wortel suggests one new word from the learner's level that isn't in the deck yet. */
function NewWordSuggestion() {
  const { state, refresh } = useLearner();
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const word = useMemo(() => {
    if (!state) return null;
    const have = new Set(state.cards.map((c) => c.wordId));
    const pool = VOCAB.filter((v) => v.level === state.profile.level && !have.has(v.id) && v.pos !== "phrase");
    // stable for the day: pick by date so it doesn't jump around on every render
    const seed = state.today.day.split("-").reduce((a, b) => a + Number(b), 0);
    return pool.length ? pool[seed % pool.length] : null;
  }, [state]);
  if (!word) return null;
  async function add() {
    setBusy(true);
    try {
      await api("/api/srs/cards", { body: { wordId: word!.id, source: "suggested" } });
      await refresh();
      toast(`Added “${withArticle(word!)}” to your deck`, "good");
    } catch (e) {
      toast((e as Error).message, "bad");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="mt-5 flex flex-wrap items-center gap-4 rounded-[3px] bg-butter-soft px-4 py-3">
      <div className="min-w-0 flex-1">
        <p className="text-sm text-muted">Wortel suggests a new word</p>
        <p className="de text-xl">{withArticle(word)}</p>
        <p className="text-sm text-ink-2">{word.en}</p>
      </div>
      <SpeakButton text={withArticle(word)} />
      <Button variant="secondary" loading={busy} onClick={add}>
        Add to my deck
      </Button>
    </div>
  );
}

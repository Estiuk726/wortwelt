"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Volume2, Square, Plus, Check, BookmarkPlus } from "lucide-react";
import type { Gender, SentenceBlock, VocabEntry } from "@/content/types";
import { ARTICLE, pluralLabel } from "@/content/vocab";
import { useSpeech, type SpeakOpts } from "@/lib/client/speech";
import { api, cx } from "@/lib/client/api";
import { lookupWord } from "@/lib/lookup";
import { useLearner } from "./learner";
import { useToast } from "./ui";

/* ---------------- Gender colour coding ---------------- */

export const GENDER_TEXT: Record<Gender, string> = { m: "text-der", f: "text-die", n: "text-das" };
export const GENDER_BG: Record<Gender, string> = { m: "bg-der-soft text-der", f: "bg-die-soft text-die", n: "bg-das-soft text-das" };
const ARTICLE_GENDER: Record<string, Gender> = { der: "m", die: "f", das: "n" };

export function Article({ a, className }: { a: "der" | "die" | "das" | string; className?: string }) {
  const g = ARTICLE_GENDER[a];
  return <span className={cx("de font-semibold", g ? GENDER_TEXT[g] : "text-pl", className)}>{a}</span>;
}

/** A noun with its article in gender colour, e.g. “der Tisch”. */
export function Noun({ entry, showPlural, className }: { entry: Pick<VocabEntry, "de" | "gender" | "plural" | "pos">; showPlural?: boolean; className?: string }) {
  const pl = showPlural && entry.pos === "noun" ? pluralLabel(entry as VocabEntry) : null;
  return (
    <span className={cx("de", className)}>
      {entry.gender && (
        <>
          <span className={cx("font-semibold", GENDER_TEXT[entry.gender])}>{ARTICLE[entry.gender]}</span>{" "}
        </>
      )}
      <span>{entry.de}</span>
      {pl && <span className="ml-1.5 text-[0.85em] text-pl">· {pl}</span>}
    </span>
  );
}

/* ---------------- Sentence blocks: the visual grammar signature ---------------- */

const ROLE: Record<SentenceBlock["role"], { label: string; cls: string }> = {
  subject: { label: "subject", cls: "border-nom/40 bg-nom-soft text-ink" },
  verb: { label: "verb", cls: "border-brand bg-brand text-brand-ink" },
  verb2: { label: "verb part", cls: "border-brand bg-brand-soft text-brand-strong border-dashed" },
  "object-akk": { label: "accusative", cls: "border-akk/50 bg-akk-soft text-ink" },
  "object-dat": { label: "dative", cls: "border-dat/50 bg-dat-soft text-ink" },
  time: { label: "time", cls: "border-line-strong bg-surface text-ink" },
  place: { label: "place", cls: "border-line-strong bg-surface text-ink" },
  manner: { label: "how", cls: "border-line-strong bg-surface text-ink" },
  negation: { label: "negation", cls: "border-bad/40 bg-bad-soft text-bad" },
  conj: { label: "connector", cls: "border-gen/40 bg-gen-soft text-ink" },
  other: { label: "", cls: "border-line bg-surface-2 text-ink" },
};

export function SentenceBlocks({ blocks, en, compact, speak = true }: { blocks: SentenceBlock[]; en?: string; compact?: boolean; speak?: boolean }) {
  const text = blocks.map((b) => b.text).join(" ");
  return (
    <figure className="space-y-2">
      <div className="flex flex-wrap items-end gap-x-1.5 gap-y-3">
        {blocks.map((b, i) => {
          const r = ROLE[b.role];
          return (
            <div key={i} className="flex flex-col items-center" title={b.note}>
              <span className={cx("de rounded-[3px] border px-2.5 py-1.5 leading-tight", compact ? "text-base" : "text-lg", r.cls)}>{b.text}</span>
              {!compact && <span className="mt-1 text-[11px] leading-none text-muted">{b.note ?? r.label}</span>}
            </div>
          );
        })}
        {speak && <SpeakButton text={text} className="mb-5 ml-1" />}
      </div>
      {en && <figcaption className="text-sm text-muted">{en}</figcaption>}
    </figure>
  );
}

export function BlockLegend() {
  const items: SentenceBlock["role"][] = ["subject", "verb", "verb2", "object-akk", "object-dat", "negation", "conj"];
  return (
    <div className="flex flex-wrap gap-2 text-xs text-muted">
      {items.map((k) => (
        <span key={k} className="inline-flex items-center gap-1.5">
          <span className={cx("inline-block size-3 rounded-sm border", ROLE[k].cls)} /> {ROLE[k].label}
        </span>
      ))}
    </div>
  );
}

/* ---------------- Audio ---------------- */

export function SpeakButton({ text, opts, className, label = "Listen", size = "sm" }: { text: string; opts?: SpeakOpts; className?: string; label?: string; size?: "sm" | "md" }) {
  const { state } = useLearner();
  const { supported, hasGerman, speaking, speak, stop } = useSpeech(state?.profile.ttsRate ?? 1);
  if (supported === false) return null;
  const noVoice = hasGerman === false;
  return (
    <button
      type="button"
      onClick={() => (speaking ? stop() : speak(text, opts))}
      className={cx(
        "inline-flex shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink-2 transition-colors hover:border-brand hover:text-brand",
        size === "sm" ? "size-8" : "size-11",
        className,
      )}
      aria-label={speaking ? "Stop audio" : `${label}: ${text}`}
      title={noVoice ? "No German voice is installed on this device; your browser may use another voice." : label}
    >
      {speaking ? <Square className="size-3.5 fill-current" /> : <Volume2 className={size === "sm" ? "size-4" : "size-5"} />}
    </button>
  );
}

export function DeLine({ de, en, speak = true, className }: { de: string; en?: string; speak?: boolean; className?: string }) {
  return (
    <div className={cx("flex items-start gap-3", className)}>
      {speak && <SpeakButton text={de} />}
      <div className="min-w-0 pt-0.5">
        <p className="de text-[17px] leading-snug">{de}</p>
        {en && <p className="mt-0.5 text-sm text-muted">{en}</p>}
      </div>
    </div>
  );
}

/* ---------------- Clickable German text with dictionary popover ---------------- */

export function ClickableText({ text, glossary, source = "reading", className }: { text: string; glossary?: Record<string, string>; source?: string; className?: string }) {
  const [open, setOpen] = useState<{ word: string; key: number } | null>(null);
  const parts = text.split(/(\s+)/);
  return (
    <span className={cx("de", className)}>
      {parts.map((p, i) =>
        /^\s+$/.test(p) || !/\p{L}/u.test(p) ? (
          <span key={i}>{p}</span>
        ) : (
          <span key={i} className="relative">
            <button
              type="button"
              className={cx("rounded-sm decoration-brand/50 decoration-dotted underline-offset-4 hover:bg-brand-soft hover:underline", open?.key === i && "bg-brand-soft")}
              onClick={() => setOpen(open?.key === i ? null : { word: p, key: i })}
            >
              {p}
            </button>
            {open?.key === i && <WordPopover word={p} sentence={sentenceAround(parts, i)} glossary={glossary} source={source} onClose={() => setOpen(null)} />}
          </span>
        ),
      )}
    </span>
  );
}

/** The sentence that contains part i, for opening it in Wort für Wort. */
function sentenceAround(parts: string[], i: number) {
  let a = i;
  while (a > 0 && !/[.!?]["“”»]?$/.test(parts[a - 1])) a--;
  let b = i;
  while (b < parts.length - 1 && !/[.!?]["“”»]?$/.test(parts[b])) b++;
  return parts.slice(a, b + 1).join("").trim();
}

function WordPopover({ word, sentence, glossary, source, onClose }: { word: string; sentence: string; glossary?: Record<string, string>; source: string; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { state, refresh } = useLearner();
  const toast = useToast();
  const [saving, setSaving] = useState(false);
  const res = lookupWord(word, glossary);
  const e = res.entry;
  const inDeck = e && state?.cards.some((c) => c.wordId === e.id);

  useEffect(() => {
    const h = (ev: MouseEvent) => ref.current && !ref.current.contains(ev.target as Node) && onClose();
    const k = (ev: KeyboardEvent) => ev.key === "Escape" && onClose();
    setTimeout(() => document.addEventListener("mousedown", h), 0);
    document.addEventListener("keydown", k);
    return () => {
      document.removeEventListener("mousedown", h);
      document.removeEventListener("keydown", k);
    };
  }, [onClose]);

  async function save() {
    if (!e) return;
    setSaving(true);
    try {
      await api("/api/srs/cards", { body: { wordId: e.id, source } });
      await refresh();
      toast(`Saved “${e.de}” to your review deck`, "good");
    } catch (err) {
      toast((err as Error).message, "bad");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div ref={ref} role="dialog" aria-label={`Meaning of ${res.word}`} className="absolute left-0 top-full z-30 mt-1 w-64 rounded-[3px] border border-line bg-surface p-3 font-sans text-sm">
      {e ? (
        <>
          <div className="flex items-start justify-between gap-2">
            <div>
              <Noun entry={e} showPlural className="text-base" />
              <p className="text-ink-2">{e.en}</p>
            </div>
            <SpeakButton text={e.gender ? `${ARTICLE[e.gender]} ${e.de}` : e.de} />
          </div>
          {e.forms && <p className="mt-1 text-xs text-muted">{e.forms}</p>}
          {res.word.toLowerCase() !== e.de.toLowerCase() && <p className="mt-1 text-xs text-muted">“{res.word}” is a form of “{e.de}”.</p>}
          <button onClick={save} disabled={saving || inDeck} className="mt-2 inline-flex items-center gap-1.5 rounded-[3px] bg-brand-soft px-2.5 py-1.5 text-xs font-medium text-brand-strong hover:brightness-95 disabled:opacity-70">
            {inDeck ? <Check className="size-3.5" /> : <BookmarkPlus className="size-3.5" />}
            {inDeck ? "In your review deck" : "Save to review"}
          </button>
        </>
      ) : res.gloss ? (
        <>
          <p className="de text-base">{res.word}</p>
          <p className="text-ink-2">{res.gloss}</p>
        </>
      ) : (
        <>
          <p className="de text-base">{res.word}</p>
          <p className="text-muted">This word isn't in the course dictionary yet.</p>
          <a className="mt-1 inline-flex items-center gap-1 text-xs text-brand hover:underline" href={`/vocabulary?add=${encodeURIComponent(res.word)}`}>
            <Plus className="size-3" /> Add it as a custom word
          </a>
        </>
      )}
      {sentence.split(/\s+/).length > 1 && sentence.length <= 240 && (
        <a href={`/wortfuerwort?s=${encodeURIComponent(sentence)}`} className="mt-2 block border-t border-line pt-2 text-xs font-medium text-brand hover:underline">
          Explain this sentence word by word
        </a>
      )}
    </div>
  );
}

export function GermanText({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cx("de", className)}>{children}</span>;
}

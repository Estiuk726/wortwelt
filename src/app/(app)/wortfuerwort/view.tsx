"use client";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Sparkles, BookOpen, Info } from "lucide-react";
import { useLearner } from "@/components/learner";
import { PageHeader, Button, Notice, Segmented, Textarea } from "@/components/ui";
import { SpeakButton } from "@/components/german";
import { Wortel } from "@/components/wortel";
import { api, ApiError, cx } from "@/lib/client/api";
import { lookupWord } from "@/lib/lookup";
import { withArticle } from "@/content/vocab";
import { WFW_SENTENCES, POS_LABEL, CASE_LABEL, GENDER_LABEL, sentenceText, type ChunkKind, type WfwSentence, type WfwToken, type WfwCase, type WfwGender, type WfwPos } from "@/content/wortfuerwort";

/** What the explorer shows: a curated sentence, an AI analysis or a plain dictionary lookup. */
interface Analysis {
  tokens: (Omit<WfwToken, "pos" | "case" | "gender" | "lemma" | "plural" | "prep" | "adj" | "verb"> & { pos: WfwPos | string; case?: WfwCase | null; gender?: WfwGender | null; lemma?: string | null; plural?: string | null; prep?: string | null; adj?: WfwToken["adj"] | null; verb?: (WfwToken["verb"] & { irregular?: string | null }) | null; known?: boolean })[];
  chunks: { label: string; kind: ChunkKind | string }[] | null;
  natural: string | null;
  grammar: string[];
  why: string[];
  end: string;
  commaAfter?: number;
}

const KIND_STYLE: Record<string, { fg: string; bg: string }> = {
  subject: { fg: "var(--nom)", bg: "var(--nom-soft)" },
  verb: { fg: "var(--brand)", bg: "var(--brand-soft)" },
  akk: { fg: "var(--akk)", bg: "var(--akk-soft)" },
  dat: { fg: "var(--dat)", bg: "var(--dat-soft)" },
  time: { fg: "var(--warn)", bg: "var(--warn-soft)" },
  place: { fg: "var(--gen)", bg: "var(--gen-soft)" },
};
const styleOf = (kind?: string) => KIND_STYLE[kind ?? ""] ?? { fg: "var(--muted)", bg: "var(--surface-2)" };
const GENDER_COLOR: Record<string, string> = { m: "var(--der)", f: "var(--die)", n: "var(--das)", pl: "var(--pl)" };

function fromCurated(s: WfwSentence): Analysis {
  return { tokens: s.tokens, chunks: s.chunks, natural: s.natural, grammar: s.grammar, why: s.why, end: s.end, commaAfter: s.commaAfter };
}

/* Small words the vocabulary list doesn't index: pronouns, articles and possessives. */
const PRON: Record<string, [string, string]> = {
  ich: ["I", "pronoun"], du: ["you (informal)", "pronoun"], er: ["he / it", "pronoun"], sie: ["she / they / it", "pronoun"], es: ["it", "pronoun"], wir: ["we", "pronoun"], ihr: ["you (plural) / her / their", "pronoun"], Sie: ["you (formal)", "pronoun"],
  mich: ["me", "pronoun"], dich: ["you", "pronoun"], ihn: ["him / it", "pronoun"], uns: ["us / to us", "pronoun"], euch: ["you / to you (plural)", "pronoun"], mir: ["me / to me", "pronoun"], dir: ["you / to you", "pronoun"], ihm: ["him / to him", "pronoun"], ihnen: ["them / to them", "pronoun"], Ihnen: ["you / to you (formal)", "pronoun"],
  der: ["the", "article"], die: ["the", "article"], das: ["the / that", "article"], den: ["the", "article"], dem: ["the / to the", "article"], des: ["of the", "article"],
  ein: ["a", "article"], eine: ["a", "article"], einen: ["a", "article"], einem: ["a / to a", "article"], einer: ["a / of a", "article"], eines: ["of a", "article"],
};
const POSS: [RegExp, string][] = [[/^mein/, "my"], [/^dein/, "your"], [/^sein/, "his / its"], [/^ihr/, "her / their"], [/^Ihr/, "your (formal)"], [/^unser/, "our"], [/^eu(e)?r/, "your (plural)"], [/^kein/, "no / not a"]];

function fromDictionary(text: string): Analysis {
  const trimmed = text.trim();
  const end = /[?!]$/.test(trimmed) ? trimmed.slice(-1) : ".";
  const words = trimmed.replace(/[.?!]+$/, "").split(/\s+/).filter(Boolean);
  const commaAfter = words.findIndex((w) => w.endsWith(","));
  return {
    end,
    commaAfter: commaAfter >= 0 ? commaAfter : undefined,
    chunks: null,
    natural: null,
    grammar: [],
    why: [],
    tokens: words.map((raw, i) => {
      const { word, entry } = lookupWord(raw);
      const small = PRON[word] ?? PRON[word.toLowerCase()];
      const poss = !entry && !small ? POSS.find(([re]) => re.test(word) || re.test(word.toLowerCase())) : undefined;
      if (!entry && (small || poss)) {
        return {
          w: word,
          chunk: i,
          known: true,
          en: small ? small[0] : poss![1],
          pos: small ? small[1] : "possessive",
          note: `A common ${small ? small[1] : "possessive"}. Its ending changes with case and gender; dictionary mode doesn't work out which case it is in your sentence.`,
        };
      }
      return {
        w: word,
        chunk: i,
        known: !!entry,
        en: entry?.en ?? "?",
        pos: entry?.pos ?? "unknown",
        lemma: entry ? (entry.pos === "noun" ? withArticle(entry) : entry.de) : null,
        gender: entry?.gender ?? null,
        plural: entry?.plural ?? null,
        note: entry
          ? `Found in the Wortwelt dictionary${entry.forms ? ` (forms: ${entry.forms})` : ""}. Dictionary mode shows the word's general meaning; it doesn't work out its role or case in your sentence.`
          : "This word isn't in the Wortwelt dictionary yet, so there's nothing reliable to show. It may be a form we don't index, a name or a typo.",
        example: entry ? ([entry.example, entry.exampleEn] as [string, string]) : undefined,
      };
    }),
  };
}

export function WortFuerWortView() {
  const { state } = useLearner();
  const params = useSearchParams();
  const [mode, setMode] = useState<"examples" | "own">(params.get("s") ? "own" : "examples");
  const [sid, setSid] = useState(WFW_SENTENCES[0].id);
  const [own, setOwn] = useState(params.get("s") ?? "");
  const [ownResult, setOwnResult] = useState<{ a: Analysis; via: "ai" | "dictionary"; corrected?: string | null } | null>(() => {
    const s = params.get("s");
    return s ? { a: fromDictionary(s), via: "dictionary" } : null;
  });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const curated = WFW_SENTENCES.find((s) => s.id === sid)!;
  const analysis = mode === "examples" ? fromCurated(curated) : ownResult?.a ?? null;
  const text = mode === "examples" ? sentenceText(curated) : own;

  async function explainWithAi() {
    setBusy(true);
    setErr(null);
    try {
      const r = await api<{ isGerman: boolean; corrected: string | null } & Analysis>("/api/ai/wfw", { body: { sentence: own } });
      if (!r.isGerman) {
        setErr("That doesn't look like a German sentence. Try one in German.");
        setOwnResult(null);
      } else setOwnResult({ a: { ...r, commaAfter: undefined }, via: "ai", corrected: r.corrected });
    } catch (e) {
      setErr(e instanceof ApiError ? e.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <PageHeader
        title={
          <>
            Wort für Wort
          </>
        }
        description="Tap any word to see what it means, what it is and why it has exactly this form here. Then see how the whole sentence is built."
        actions={<Segmented label="Sentences" value={mode} onChange={setMode} options={[{ value: "examples", label: "Annotated sentences" }, { value: "own", label: "Your own sentence" }]} />}
      />

      {mode === "examples" ? (
        <nav aria-label="Choose a sentence" className="-mx-1 mb-8 flex gap-2 overflow-x-auto px-1 pb-2 scrollbar-thin">
          {WFW_SENTENCES.map((s) => (
            <button
              key={s.id}
              onClick={() => setSid(s.id)}
              aria-pressed={s.id === sid}
              className={cx("shrink-0 rounded-[3px] border px-3.5 py-1.5 text-left text-sm transition-colors", s.id === sid ? "border-brand bg-brand text-brand-ink" : "border-line-strong bg-surface hover:border-ink-2/40")}
            >
              <span className="mr-1.5 text-[11px] font-semibold opacity-70">{s.level}</span>
              {s.topic}
            </button>
          ))}
        </nav>
      ) : (
        <div className="mb-8 max-w-2xl">
          <label htmlFor="own" className="text-sm font-semibold">
            Type or paste a German sentence
          </label>
          <Textarea id="own" rows={2} value={own} onChange={(e) => (setOwn(e.target.value), setOwnResult(null))} placeholder="z. B. Morgen fahre ich mit meiner Schwester nach Hamburg." className="de mt-1.5 text-lg" maxLength={240} />
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Button variant="secondary" icon={<BookOpen className="size-4" />} disabled={own.trim().length < 2} onClick={() => setOwnResult({ a: fromDictionary(own), via: "dictionary" })}>
              Look up each word
            </Button>
            {state?.ai.configured ? (
              <Button icon={<Sparkles className="size-4" />} loading={busy} disabled={own.trim().length < 2} onClick={explainWithAi}>
                Explain with AI
              </Button>
            ) : (
              <span className="text-sm text-muted">Full grammar analysis of your own sentences needs the AI tutor, which isn't configured on this server.</span>
            )}
          </div>
          {err && <Notice tone="bad" className="mt-3">{err}</Notice>}
          {ownResult?.via === "ai" && (
            <p className="mt-3 flex items-start gap-2 text-sm text-muted">
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden /> AI analysis: usually right, but it can make mistakes. The annotated sentences were checked by hand.
            </p>
          )}
          {ownResult?.corrected && (
            <Notice tone="warn" className="mt-3">
              Your sentence had a mistake, so this explains the corrected version: <span className="de font-medium">{ownResult.corrected}</span>
            </Notice>
          )}
        </div>
      )}

      {analysis ? (
        <Explorer key={mode === "examples" ? sid : text + (ownResult?.via ?? "")} a={analysis} text={ownResult?.corrected ?? text} dictionaryOnly={mode === "own" && ownResult?.via === "dictionary"} />
      ) : (
        <div className="flex items-center gap-4 rounded-[var(--radius-card)] border border-dashed border-line-strong p-6">
          <Wortel pose="thinking" size={96} />
          <p className="max-w-md text-muted">Type a sentence above, then look up each word. If the AI is set up, it can also explain each word's role and case.</p>
        </div>
      )}
    </div>
  );
}

function Explorer({ a, text, dictionaryOnly }: { a: Analysis; text: string; dictionaryOnly: boolean }) {
  const [sel, setSel] = useState(0);
  const [showGloss, setShowGloss] = useState(true);
  const [showRoles, setShowRoles] = useState(true);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const tok = a.tokens[sel];
  const chunkOf = (i: number) => (a.chunks ? a.chunks[a.tokens[i].chunk] : undefined);
  useEffect(() => setSel(0), [a]);

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = a.tokens.length;
    let j = -1;
    if (e.key === "ArrowRight") j = (i + 1) % n;
    if (e.key === "ArrowLeft") j = (i - 1 + n) % n;
    if (e.key === "Home") j = 0;
    if (e.key === "End") j = n - 1;
    if (j >= 0) {
      e.preventDefault();
      setSel(j);
      refs.current[j]?.focus();
    }
  };

  const literal = useMemo(() => a.tokens.map((t) => t.en.split(" / ")[0]).join(" "), [a]);

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
      <div className="min-w-0">
        {/* The sentence */}
        <div className="flex items-center gap-3">
          <SpeakButton text={text} size="md" label="Listen to the sentence" />
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <label className="flex items-center gap-1.5">
              <input type="checkbox" checked={showGloss} onChange={(e) => setShowGloss(e.target.checked)} className="accent-[var(--brand)]" /> English under each word
            </label>
            {a.chunks && (
              <label className="flex items-center gap-1.5">
                <input type="checkbox" checked={showRoles} onChange={(e) => setShowRoles(e.target.checked)} className="accent-[var(--brand)]" /> Colour by role
              </label>
            )}
          </div>
        </div>
        <div role="toolbar" aria-label="Words in the sentence. Use the arrow keys to move between words." className="mt-6 flex flex-wrap items-start gap-x-2 gap-y-5">
          {a.tokens.map((t, i) => {
            const st = styleOf(chunkOf(i)?.kind);
            const active = i === sel;
            const last = i === a.tokens.length - 1;
            return (
              <span key={i} className="inline-flex items-start">
                <button
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setSel(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  aria-pressed={active}
                  aria-label={`${t.w}: ${t.en}`}
                  className={cx("group flex flex-col items-center rounded-[3px] px-1.5 pb-1.5 pt-1 transition-colors", active ? "bg-butter-soft shadow-[0_0_0_2px_var(--butter)]" : "hover:bg-surface-2")}
                >
                  <span
                    className="de text-[30px] leading-tight sm:text-[38px]"
                    style={{
                      textDecoration: showRoles && a.chunks ? "underline" : undefined,
                      textDecorationColor: st.fg,
                      textDecorationThickness: 3,
                      textUnderlineOffset: 8,
                      color: t.pos === "noun" && t.gender ? GENDER_COLOR[t.gender] : undefined,
                    }}
                  >
                    {t.w}
                  </span>
                  {showGloss && <span className={cx("mt-2 max-w-[9rem] text-center text-[12.5px] leading-tight", (t as { known?: boolean }).known === false ? "text-bad" : "text-muted")}>{t.en}</span>}
                </button>
                {(a.commaAfter === i || last) && <span className="de -ml-1.5 pt-1 text-[30px] leading-tight sm:text-[38px]">{last ? a.end : ","}</span>}
              </span>
            );
          })}
        </div>

        {/* Sentence-level explanation */}
        <div className="mt-12 space-y-8">
          {a.natural && (
            <section>
              <h2 className="text-sm text-muted">Natural English</h2>
              <p className="serif mt-1 text-[24px] leading-snug">{a.natural}</p>
            </section>
          )}
          <section>
            <h2 className="text-sm text-muted">Literal, word by word</h2>
            <p className="mt-1 text-[17px]">{literal}</p>
            <p className="mt-1.5 text-sm text-muted">Word-for-word English shows how German is built. It's rarely how you'd say it in English.</p>
          </section>
          {a.chunks && (
            <section>
              <h2 className="serif text-[21px] font-medium">How the sentence is built</h2>
              <ol className="mt-3 flex flex-wrap gap-2">
                {a.chunks.map((c, ci) => {
                  const words = a.tokens.filter((t) => t.chunk === ci).map((t) => t.w);
                  if (!words.length) return null;
                  const st = styleOf(c.kind);
                  return (
                    <li key={ci} className="rounded-[3px] border-b-[3px] px-3 py-2" style={{ background: st.bg, borderColor: st.fg }}>
                      <span className="block text-[11.5px] font-semibold" style={{ color: st.fg }}>
                        {ci + 1}. {c.label}
                      </span>
                      <span className="de text-[17px]">{words.join(" ")}</span>
                    </li>
                  );
                })}
              </ol>
            </section>
          )}
          {(a.grammar.length > 0 || a.why.length > 0) && (
            <section className="grid gap-8 sm:grid-cols-2">
              {a.grammar.length > 0 && (
                <div>
                  <h2 className="serif text-[21px] font-medium">Grammar in this sentence</h2>
                  <ul className="mt-2 space-y-2 text-[15px] text-ink-2">
                    {a.grammar.map((g) => (
                      <li key={g} className="flex gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden /> {g}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {a.why.length > 0 && (
                <div>
                  <h2 className="serif text-[21px] font-medium">Why these forms?</h2>
                  <ul className="mt-2 space-y-2 text-[15px] text-ink-2">
                    {a.why.map((g) => (
                      <li key={g} className="flex gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" aria-hidden /> {g}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}
        </div>
      </div>

      {/* Word panel */}
      <aside className="lg:sticky lg:top-6 lg:self-start" aria-live="polite">
        {tok && <WordPanel t={tok} chunk={chunkOf(sel)} dictionaryOnly={dictionaryOnly} />}
      </aside>
    </div>
  );
}

function WordPanel({ t, chunk, dictionaryOnly }: { t: Analysis["tokens"][number]; chunk?: { label: string; kind: string }; dictionaryOnly: boolean }) {
  const posLabel = POS_LABEL[t.pos as WfwPos] ?? (t.pos === "unknown" ? "Unknown" : t.pos.replace(/^./, (c) => c.toUpperCase()));
  const rows: [string, React.ReactNode][] = [];
  if (t.lemma && t.lemma !== t.w) rows.push(["Dictionary form", <span key="l" className="de">{t.lemma}</span>]);
  if (t.gender) rows.push(["Gender", <span key="g" style={{ color: GENDER_COLOR[t.gender] }} className="font-medium">{GENDER_LABEL[t.gender as WfwGender]}</span>]);
  if (t.plural) rows.push(["Plural", <span key="p" className="de">{t.plural.startsWith("plural") || t.plural.startsWith("usually") || t.plural === "—" ? t.plural : `die ${t.plural}`}</span>]);
  if (t.case) rows.push(["Case here", <span key="c" className="rounded-md px-1.5 py-0.5 text-xs font-semibold" style={{ color: `var(--${t.case})`, background: `var(--${t.case}-soft)` }}>{CASE_LABEL[t.case as WfwCase]}</span>]);
  if (t.verb) {
    rows.push(["Infinitive", <span key="i" className="de">{t.verb.infinitive}</span>]);
    rows.push(["Person", t.verb.person]);
    rows.push(["Tense", t.verb.tense]);
  }
  if (chunk) rows.push(["Role", chunk.label]);
  return (
    <div className="rounded-[var(--radius-card)] border border-line bg-surface p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs text-muted">{posLabel}</p>
          <p className="de text-[34px] leading-tight" style={{ color: t.pos === "noun" && t.gender ? GENDER_COLOR[t.gender] : undefined }}>
            {t.w}
          </p>
          <p className="text-[17px]">{t.en}</p>
        </div>
        <SpeakButton text={t.w} label="Listen" />
      </div>
      {rows.length > 0 && (
        <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 border-t border-line pt-4 text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-muted">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      )}
      {t.prep && (
        <p className="mt-4 rounded-[3px] bg-dat-soft/60 px-3 py-2 text-sm">
          <span className="font-semibold">Case: </span>
          {t.prep}
        </p>
      )}
      {t.adj && (
        <p className="mt-4 rounded-[3px] bg-akk-soft/60 px-3 py-2 text-sm">
          <span className="de font-semibold">{t.adj.base}</span> + <span className="font-semibold">{t.adj.ending}</span>: {t.adj.why}
        </p>
      )}
      {t.verb?.irregular && (
        <p className="mt-4 text-sm">
          <span className="font-semibold">Good to know: </span>
          {t.verb.irregular}
        </p>
      )}
      <p className="mt-4 text-[15px] leading-relaxed text-ink-2">
        <span className="font-semibold text-ink">{dictionaryOnly ? "Dictionary: " : "In this sentence: "}</span>
        {t.note}
      </p>
      {t.example && (
        <div className="mt-4 border-l-2 border-butter pl-3">
          <p className="de text-[16px]">{t.example[0]}</p>
          <p className="text-sm text-muted">{t.example[1]}</p>
        </div>
      )}
    </div>
  );
}

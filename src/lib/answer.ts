/**
 * Answer checking shared by client and server.
 * Strict where grammar is at stake (den vs dem), forgiving on things that aren't the point
 * of the exercise (punctuation, missing umlaut keys, capitalisation – with a note).
 */
import type { Exercise, MistakeCategory } from "@/content/types";
import { ARTICLE_FORMS } from "@/content/grammar";

export interface CheckResult {
  correct: boolean;
  /** Canonical correct answer to show. */
  expected: string;
  /** Short note shown even when correct (capitalisation, umlaut typing, typo). */
  note?: string;
  /** Specific explanation for this wrong answer when we have one. */
  why?: string;
  category?: MistakeCategory;
  /** For free-text answers we couldn't match exactly: the learner may self-grade. */
  selfGradable?: boolean;
  /** Per-requirement results for writing tasks. */
  checklist?: { label: string; ok: boolean }[];
}

export function normalize(s: string): string {
  return s
    .normalize("NFC")
    .replace(/[\u00AD]/g, "")
    .replace(/[„“”"«»‚‘’]/g, "")
    .replace(/[.!?,;:–—-]+(\s|$)/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function deUmlaut(s: string): string {
  return s.replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/Ä/g, "Ae").replace(/Ö/g, "Oe").replace(/Ü/g, "Ue").replace(/ß/g, "ss");
}

export function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}

type MatchLevel = "exact" | "case" | "umlaut" | "typo" | "none";

function matchText(given: string, expected: string, opts: { typo?: boolean } = {}): MatchLevel {
  const g = normalize(given);
  const e = normalize(expected);
  if (!g) return "none";
  if (g === e) return "exact";
  // first letter of a sentence may be lower-cased by the learner without penalty
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  if (cap(g) === cap(e)) return "exact";
  if (g.toLowerCase() === e.toLowerCase()) return "case";
  if (deUmlaut(g).toLowerCase() === deUmlaut(e).toLowerCase()) return "umlaut";
  if (opts.typo && e.length >= 8) {
    const dist = levenshtein(g.toLowerCase(), e.toLowerCase());
    if (dist <= Math.max(1, Math.floor(e.length / 15))) return "typo";
  }
  return "none";
}

function bestMatch(given: string, answers: string[], opts: { typo?: boolean } = {}): { level: MatchLevel; answer: string } {
  const order: MatchLevel[] = ["exact", "case", "umlaut", "typo"];
  let best: { level: MatchLevel; answer: string } = { level: "none", answer: answers[0] };
  for (const a of answers) {
    const lv = matchText(given, a, opts);
    if (lv !== "none" && (best.level === "none" || order.indexOf(lv) < order.indexOf(best.level))) best = { level: lv, answer: a };
  }
  return best;
}

const NOTES: Record<Exclude<MatchLevel, "exact" | "none">, string> = {
  case: "Accepted – but check the capital letters. In German all nouns (and formal Sie) are capitalised.",
  umlaut: "Accepted – you typed ae/oe/ue/ss. Try ä, ö, ü, ß: on most phones, long-press a, o, u or s.",
  typo: "Accepted with a small spelling slip – compare carefully with the correct version.",
};

/** Classify an article mix-up as a gender error or a case error. */
export function classifyArticle(expected: string, given: string): MistakeCategory | null {
  const e = ARTICLE_FORMS[expected.toLowerCase()];
  const g = ARTICLE_FORMS[given.toLowerCase()];
  if (!e || !g) return null;
  const expectedGenders = new Set(e.map((x) => x.g));
  // If the learner's article can express the right gender in some case, they picked the wrong case.
  return g.some((x) => expectedGenders.has(x.g)) ? "case" : "gender";
}

export function wordCount(s: string): number {
  return s.trim().split(/\s+/).filter(Boolean).length;
}

export function checkAnswer(ex: Exercise, raw: unknown): CheckResult {
  const given = typeof raw === "string" ? raw : Array.isArray(raw) ? raw.join(" ") : "";
  switch (ex.type) {
    case "choice":
    case "dialogue":
    case "read": {
      const correct = given === ex.answer;
      const res: CheckResult = { correct, expected: ex.answer };
      if (!correct) {
        res.why = ex.type === "choice" ? ex.why?.[given] : undefined;
        res.category = classifyArticle(ex.answer, given) ?? ex.category;
      }
      return res;
    }
    case "listen": {
      if (ex.mode === "choice") return { correct: given === ex.answer, expected: ex.answer, category: ex.category };
      const m = bestMatch(given, [ex.answer], { typo: true });
      return { correct: m.level !== "none", expected: ex.answer, note: m.level !== "exact" && m.level !== "none" ? NOTES[m.level] : undefined, category: m.level === "none" ? "listening" : undefined };
    }
    case "article": {
      const correct = given === ex.answer;
      return { correct, expected: `${ex.answer} ${ex.noun}`, category: correct ? undefined : "gender" };
    }
    case "fill":
    case "conjugate": {
      const m = bestMatch(given, ex.answers);
      if (m.level === "none") {
        const cat = classifyArticle(ex.answers[0], given.trim()) ?? ex.category;
        return { correct: false, expected: ex.answers[0], category: cat };
      }
      return { correct: true, expected: m.answer, note: m.level !== "exact" ? NOTES[m.level as "case"] : undefined };
    }
    case "order": {
      const tokens = Array.isArray(raw) ? (raw as string[]) : given.split(" ");
      const joined = normalize(tokens.join(" "));
      const options = [ex.tokens, ...(ex.alternatives ?? [])].map((t) => normalize(t.join(" ")));
      const correct = options.some((o) => o === joined || o.toLowerCase() === joined.toLowerCase());
      return { correct, expected: ex.tokens.join(" "), category: correct ? undefined : "word-order" };
    }
    case "translate":
    case "errorfix": {
      const m = bestMatch(given, ex.answers);
      if (m.level === "none") return { correct: false, expected: ex.answers[0], category: ex.category, selfGradable: ex.type === "translate" };
      return { correct: true, expected: m.answer, note: m.level !== "exact" ? NOTES[m.level as "case"] : undefined };
    }
    case "match": {
      // answer: JSON string of [left, right][]
      let pairs: [string, string][] = [];
      try {
        pairs = typeof raw === "string" ? JSON.parse(raw) : (raw as [string, string][]);
      } catch {
        pairs = [];
      }
      const want = new Map(ex.pairs);
      const correct = pairs.length === ex.pairs.length && pairs.every(([l, r]) => want.get(l) === r);
      return { correct, expected: ex.pairs.map(([a, b]) => `${a} = ${b}`).join(" · "), category: correct ? undefined : ex.category };
    }
    case "write": {
      const text = given;
      const lower = text.toLowerCase();
      const checklist = [
        { label: `At least ${ex.minWords} words (you wrote ${wordCount(text)})`, ok: wordCount(text) >= ex.minWords },
        ...ex.mustInclude.map((p) => ({ label: `Uses: ${p.split("|").join(" / ")}`, ok: p.split("|").some((alt) => lower.includes(alt.toLowerCase())) })),
      ];
      return { correct: checklist.every((c) => c.ok), expected: ex.model, checklist, category: "construction" };
    }
  }
}

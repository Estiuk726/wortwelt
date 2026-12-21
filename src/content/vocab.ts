import type { Gender, PartOfSpeech, VocabEntry, CefrLevel } from "./types";
import { VOCAB_DATA } from "./vocab-data";

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function parse(): VocabEntry[] {
  const out: VocabEntry[] = [];
  const seen = new Set<string>();
  for (const raw of VOCAB_DATA.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    const parts = line.split("|").map((p) => p.trim());
    const [de, g, pl, en, pos, level, topic, example, exampleEn, extras = ""] = parts;
    const entry: VocabEntry = {
      id: "",
      de,
      en,
      pos: pos as PartOfSpeech,
      level: level as CefrLevel,
      topic,
      example,
      exampleEn,
    };
    if (g === "m" || g === "f" || g === "n") entry.gender = g as Gender;
    if (entry.pos === "noun") entry.plural = pl === "~" ? null : pl;
    for (const kv of extras.split(";")) {
      const i = kv.indexOf("=");
      if (i < 0) continue;
      const k = kv.slice(0, i).trim();
      const v = kv.slice(i + 1).trim();
      if (k === "forms") entry.forms = v;
      else if (k === "family") entry.family = v.split(",").map((s) => s.trim());
      else if (k === "coll") entry.collocations = v.split(",").map((s) => s.trim());
      else if (k === "comp") entry.compound = v;
      else if (k === "reg") entry.register = v as "formal" | "informal";
      else if (k === "note") entry.note = v;
      else if (k === "ipa") entry.ipa = v;
    }
    let id = slugify(de) + (entry.gender ? "-" + entry.gender : "");
    while (seen.has(id)) id += "-x";
    seen.add(id);
    entry.id = id;
    out.push(entry);
  }
  return out;
}

export const VOCAB: VocabEntry[] = parse();
export const VOCAB_BY_ID: Record<string, VocabEntry> = Object.fromEntries(VOCAB.map((v) => [v.id, v]));

export const ARTICLE: Record<Gender, "der" | "die" | "das"> = { m: "der", f: "die", n: "das" };

/** "der Tisch", "die Eltern" (plural-only), or bare lemma for non-nouns. */
export function withArticle(v: VocabEntry): string {
  if (v.pos !== "noun") return v.de;
  if (v.gender) return `${ARTICLE[v.gender]} ${v.de}`;
  return `die ${v.de}`;
}

export function pluralLabel(v: VocabEntry): string | null {
  if (v.pos !== "noun") return null;
  if (!v.gender) return "plural only";
  if (v.plural === null || v.plural === undefined) return "no plural";
  return `die ${v.plural}`;
}

/** Find vocab by lemma (case-insensitive), used by content files and the reader. */
export function findVocab(lemma: string): VocabEntry | undefined {
  const l = lemma.toLowerCase();
  return VOCAB.find((v) => v.de.toLowerCase() === l);
}

/** Ids by lemma list, throws in dev if one is missing so content stays valid. */
export function vocabIds(...lemmas: string[]): string[] {
  return lemmas.map((l) => {
    const [lemma, g] = l.split(":");
    const hit = VOCAB.find((v) => v.de === lemma && (!g || v.gender === g));
    if (!hit) throw new Error(`Unknown vocab lemma in content: ${l}`);
    return hit.id;
  });
}

export const VOCAB_TOPICS: { id: string; label: string }[] = [
  { id: "communication", label: "Communication" },
  { id: "everyday", label: "Everyday life" },
  { id: "family", label: "Family" },
  { id: "relationships", label: "Relationships" },
  { id: "food", label: "Food & drink" },
  { id: "shopping", label: "Shopping" },
  { id: "home", label: "Home" },
  { id: "places", label: "Places" },
  { id: "transport", label: "Transport" },
  { id: "travel", label: "Travel" },
  { id: "work", label: "Work" },
  { id: "education", label: "Education" },
  { id: "health", label: "Health & body" },
  { id: "time", label: "Time" },
  { id: "weather", label: "Weather" },
  { id: "hobbies", label: "Hobbies" },
  { id: "numbers", label: "Numbers" },
  { id: "verbs", label: "Verbs" },
  { id: "adjectives", label: "Adjectives" },
  { id: "prepositions", label: "Prepositions" },
];

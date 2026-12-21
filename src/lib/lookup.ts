import { VOCAB, VOCAB_BY_ID, findVocab } from "@/content/vocab";
import type { VocabEntry } from "@/content/types";

/** Index of surface forms → dictionary entries (lemma, plural, listed verb forms). */
let index: Map<string, VocabEntry> | null = null;
function getIndex() {
  if (index) return index;
  index = new Map();
  const add = (k: string, v: VocabEntry) => {
    const key = k.toLowerCase().trim();
    if (key && !index!.has(key)) index!.set(key, v);
  };
  for (const v of VOCAB) {
    add(v.de, v);
    if (v.plural) add(v.plural, v);
    if (v.forms) for (const f of v.forms.split(/[,;/]/)) add(f.replace(/^(ist|hat|er|sie|es)\s+/i, ""), v);
  }
  // Second pass: simple verb endings (lernen → lerne, lernst, lernt) for regular verbs.
  for (const v of VOCAB) {
    if (v.pos !== "verb" || !/en$/.test(v.de) || v.de.includes(" ")) continue;
    const stem = v.de.slice(0, -2);
    for (const end of ["e", "st", "t", "en"]) add(stem + end, v);
    add("ge" + stem + "t", v);
  }
  return index;
}

export interface Lookup {
  word: string;
  entry?: VocabEntry;
  gloss?: string;
}

export function lookupWord(surface: string, glossary?: Record<string, string>): Lookup {
  const word = surface.replace(/[^\p{L}\p{N}-]/gu, "");
  const lower = word.toLowerCase();
  const g = glossary?.[lower];
  if (g) {
    if (g.startsWith("@")) {
      const e = findVocab(g.slice(1));
      return { word, entry: e, gloss: e ? undefined : g.slice(1) };
    }
    return { word, gloss: g };
  }
  const e = getIndex().get(lower);
  return { word, entry: e };
}

export { VOCAB_BY_ID };

/** Central lookup of every exercise across the product, used for server-side answer validation. */
import type { Exercise } from "./types";
import { ALL_LESSON_EXERCISES } from "./curriculum";
import { CLOZE } from "./cloze";
import { READINGS, LISTENINGS } from "./immersion";
import { PLACEMENT, EXAMS } from "./extras";
import { VOCAB, ARTICLE } from "./vocab";

export function EXTRA_EXERCISE_SOURCES(): Exercise[] {
  const out: Exercise[] = [...CLOZE];
  for (const r of READINGS) for (const q of r.questions) out.push({ ...q, passage: r.sentences.map((s) => s[0]).join(" ") } as Exercise);
  for (const l of LISTENINGS) {
    for (const q of l.questions) out.push({ ...q, audio: l.lines.map((x) => x.de).join(" ") } as Exercise);
    l.dictation.forEach((d, i) =>
      out.push({ id: `${l.id}-d${i + 1}`, type: "listen", mode: "dictation", audio: d, answer: d, prompt: "Listen and type what you hear.", explain: `Transcript: ${d}`, skill: "listening", category: "listening" }),
    );
  }
  for (const p of PLACEMENT) out.push(p.exercise);
  for (const e of EXAMS) for (const t of e.tasks) for (const x of t.exercises ?? []) out.push(x);
  out.push(...VOCAB_DRILLS);
  return out;
}

/** Article and plural drills generated from the dictionary, so trainers can use every noun. */
export const VOCAB_DRILLS: Exercise[] = VOCAB.filter((v) => v.pos === "noun" && v.gender).flatMap((v) => {
  const art = ARTICLE[v.gender!];
  const list: Exercise[] = [
    {
      id: `vocab-art-${v.id}`,
      type: "article",
      skill: "gender",
      category: "gender",
      prompt: "Which article?",
      noun: v.de,
      answer: art,
      meaning: v.en,
      explain: `${art} ${v.de}${v.plural ? `, plural: die ${v.plural}` : ""}. ${v.example}`,
    },
  ];
  if (v.plural)
    list.push({
      id: `vocab-pl-${v.id}`,
      type: "fill",
      skill: "plural",
      category: "plural",
      prompt: `What is the plural of “${art} ${v.de}”? (${v.en})`,
      sentence: "die ___",
      answers: [v.plural],
      explain: `${art} ${v.de} → die ${v.plural}. In the plural, the article is always die.`,
    });
  return list;
});

let cache: Map<string, Exercise> | null = null;
export function getExercise(id: string): Exercise | undefined {
  if (!cache) {
    cache = new Map();
    for (const e of ALL_LESSON_EXERCISES) cache.set(e.id, e);
    for (const e of EXTRA_EXERCISE_SOURCES()) cache.set(e.id, e);
  }
  return cache.get(id);
}

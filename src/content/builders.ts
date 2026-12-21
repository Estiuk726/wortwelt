/**
 * Authoring helpers so curriculum files stay readable. They only build plain data;
 * ids are assigned by `lesson()` from the lesson id and position.
 */
import type {
  Exercise,
  Lesson,
  MistakeCategory,
  SkillId,
  Unit,
  CefrLevel,
} from "./types";

export const DEFAULT_CATEGORY: Record<SkillId, MistakeCategory> = {
  alphabet: "spelling",
  pronunciation: "spelling",
  greetings: "vocabulary",
  numbers: "vocabulary",
  gender: "gender",
  plural: "plural",
  "articles-definite": "gender",
  "articles-indefinite": "gender",
  nominative: "case",
  accusative: "case",
  dative: "case",
  "two-way-prepositions": "case",
  prepositions: "preposition",
  "conjugation-present": "conjugation",
  "sein-haben": "conjugation",
  "irregular-verbs": "conjugation",
  "modal-verbs": "conjugation",
  "separable-verbs": "word-order",
  "reflexive-verbs": "construction",
  "word-order": "word-order",
  "subordinate-clauses": "word-order",
  conjunctions: "construction",
  questions: "word-order",
  negation: "construction",
  pronouns: "case",
  possessives: "case",
  "adjective-endings": "case",
  perfekt: "conjugation",
  imperative: "conjugation",
  comparison: "construction",
  "time-expressions": "vocabulary",
  future: "construction",
  vocabulary: "vocabulary",
  listening: "listening",
  reading: "vocabulary",
  writing: "construction",
  speaking: "construction",
};

type Opt = { skill?: SkillId; category?: MistakeCategory; prompt?: string };
// Draft exercises: no id yet, skill/category optional (filled from the lesson).
type Draft = Omit<Exercise, "id" | "skill" | "category"> & { skill?: SkillId; category?: MistakeCategory };

export const ch = (
  prompt: string,
  options: string[],
  answer: string,
  explain: string,
  o: Opt & { sentence?: string; why?: Record<string, string>; audio?: string } = {},
): Draft => ({ type: "choice", prompt, options, answer, explain, ...o }) as Draft;

export const fill = (
  sentence: string,
  answers: string | string[],
  explain: string,
  o: Opt & { translation?: string; hint?: string } = {},
): Draft =>
  ({
    type: "fill",
    prompt: o.prompt ?? "Fill in the gap.",
    sentence,
    answers: Array.isArray(answers) ? answers : [answers],
    explain,
    ...o,
  }) as Draft;

export const ord = (
  sentence: string,
  translation: string,
  explain: string,
  o: Opt & { alternatives?: string[] } = {},
): Draft =>
  ({
    type: "order",
    prompt: o.prompt ?? "Put the words in the correct order.",
    tokens: sentence.split(" "),
    alternatives: o.alternatives?.map((a) => a.split(" ")),
    translation,
    explain,
    skill: o.skill,
    category: o.category,
  }) as Draft;

export const tr = (
  direction: "en-de" | "de-en",
  source: string,
  answers: string[],
  explain: string,
  o: Opt = {},
): Draft =>
  ({
    type: "translate",
    prompt: o.prompt ?? (direction === "en-de" ? "Translate into German." : "Translate into English."),
    direction,
    source,
    answers,
    explain,
    ...o,
  }) as Draft;

export const match = (pairs: [string, string][], explain: string, o: Opt = {}): Draft =>
  ({ type: "match", prompt: o.prompt ?? "Match the pairs.", pairs, explain, ...o }) as Draft;

export const listen = (
  audio: string,
  question: string,
  options: string[],
  answer: string,
  explain: string,
  o: Opt = {},
): Draft =>
  ({ type: "listen", mode: "choice", audio, prompt: question, options, answer, explain, skill: "listening", category: "listening", ...o }) as Draft;

export const dictation = (audio: string, explain: string, o: Opt = {}): Draft =>
  ({
    type: "listen",
    mode: "dictation",
    audio,
    prompt: o.prompt ?? "Listen and type what you hear.",
    answer: audio,
    explain,
    skill: "listening",
    category: "listening",
    ...o,
  }) as Draft;

export const read = (
  passage: string,
  question: string,
  options: string[],
  answer: string,
  explain: string,
  o: Opt & { passageTranslation?: string } = {},
): Draft =>
  ({ type: "read", passage, prompt: question, options, answer, explain, skill: "reading", category: "vocabulary", ...o }) as Draft;

export const fix = (wrong: string, answers: string | string[], explain: string, o: Opt = {}): Draft =>
  ({
    type: "errorfix",
    prompt: o.prompt ?? "Find and correct the mistake. Type the whole correct sentence.",
    wrong,
    answers: Array.isArray(answers) ? answers : [answers],
    explain,
    ...o,
  }) as Draft;

export const dlg = (
  lines: [string, string][],
  options: string[],
  answer: string,
  explain: string,
  o: Opt = {},
): Draft =>
  ({
    type: "dialogue",
    prompt: o.prompt ?? "Complete the dialogue.",
    lines: lines.map(([speaker, text]) => ({ speaker, text })),
    options,
    answer,
    explain,
    ...o,
  }) as Draft;

export const write = (
  prompt: string,
  mustInclude: string[],
  model: string,
  minWords: number,
  explain: string,
  o: Opt = {},
): Draft =>
  ({ type: "write", prompt, mustInclude, model, minWords, explain, skill: "writing", category: "construction", ...o }) as Draft;

export const art = (noun: string, answer: "der" | "die" | "das", meaning: string, explain: string): Draft =>
  ({
    type: "article",
    prompt: "Choose the article.",
    noun,
    answer,
    meaning,
    explain,
    skill: "gender",
    category: "gender",
  }) as Draft;

export const conj = (
  verb: string,
  pronoun: string,
  answers: string | string[],
  explain: string,
  o: Opt & { sentence?: string } = {},
): Draft =>
  ({
    type: "conjugate",
    prompt: o.prompt ?? "Conjugate the verb.",
    verb,
    pronoun,
    answers: Array.isArray(answers) ? answers : [answers],
    explain,
    skill: o.skill ?? "conjugation-present",
    category: "conjugation",
    sentence: o.sentence,
  }) as Draft;

type LessonDraft = Omit<Lesson, "practice" | "assessment"> & { practice: Draft[]; assessment: Draft[] };

export function lesson(l: LessonDraft): Lesson {
  const finish = (d: Draft, i: number, kind: "p" | "a"): Exercise => {
    const skill = d.skill ?? l.skill;
    return { ...d, id: `${l.id}-${kind}${i + 1}`, skill, category: d.category ?? DEFAULT_CATEGORY[skill] } as Exercise;
  };
  return {
    ...l,
    practice: l.practice.map((d, i) => finish(d, i, "p")),
    assessment: l.assessment.map((d, i) => finish(d, i, "a")),
  };
}

export function unit(level: CefrLevel, number: number, title: string, description: string, lessons: Lesson[]): Unit {
  return { id: `${level.toLowerCase()}-u${number}`, level, number, title, description, lessons };
}

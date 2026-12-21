/**
 * Content model for Wortwelt.
 *
 * All learning content lives in /src/content as typed data, independent of UI
 * components. Levels, units, lessons and exercises are addressed by stable ids so
 * learner progress survives content edits. New CEFR levels (B1+) or explanation
 * languages can be added by adding data, not by changing components.
 */

export type CefrLevel = "A1" | "A2"; // extend with "B1" | "B2" ... when content exists
export type Gender = "m" | "f" | "n";
export type Case = "nom" | "akk" | "dat" | "gen";

/** Skills are the unit of the learner model. Every exercise maps to one. */
export type SkillId =
  | "alphabet"
  | "pronunciation"
  | "greetings"
  | "numbers"
  | "gender"
  | "plural"
  | "articles-definite"
  | "articles-indefinite"
  | "nominative"
  | "accusative"
  | "dative"
  | "two-way-prepositions"
  | "prepositions"
  | "conjugation-present"
  | "sein-haben"
  | "irregular-verbs"
  | "modal-verbs"
  | "separable-verbs"
  | "reflexive-verbs"
  | "word-order"
  | "subordinate-clauses"
  | "conjunctions"
  | "questions"
  | "negation"
  | "pronouns"
  | "possessives"
  | "adjective-endings"
  | "perfekt"
  | "imperative"
  | "comparison"
  | "time-expressions"
  | "future"
  | "vocabulary"
  | "listening"
  | "reading"
  | "writing"
  | "speaking";

export type MistakeCategory =
  | "gender"
  | "plural"
  | "case"
  | "conjugation"
  | "word-order"
  | "preposition"
  | "vocabulary"
  | "spelling"
  | "listening"
  | "construction";

/** Text with an optional explanation-language map, so English can be swapped later. */
export type Localized = string;

interface ExerciseBase {
  id: string;
  skill: SkillId;
  /** Default mistake category when the answer is wrong. */
  category: MistakeCategory;
  prompt: string;
  /** Explanation shown after answering (why the correct answer is correct). */
  explain: string;
  /** Optional German text to speak (listening). */
  audio?: string;
}

export interface MultipleChoiceExercise extends ExerciseBase {
  type: "choice";
  /** Optional German sentence shown above the options, may contain ___ */
  sentence?: string;
  options: string[];
  answer: string;
  /** Option-specific explanations for wrong choices. */
  why?: Record<string, string>;
}

export interface FillExercise extends ExerciseBase {
  type: "fill";
  /** Sentence with a single ___ gap. */
  sentence: string;
  answers: string[];
  hint?: string;
  translation?: string;
}

export interface OrderExercise extends ExerciseBase {
  type: "order";
  /** Correct order of tokens. Extra accepted orders may be supplied. */
  tokens: string[];
  alternatives?: string[][];
  translation: string;
}

export interface TranslateExercise extends ExerciseBase {
  type: "translate";
  source: string;
  direction: "en-de" | "de-en";
  answers: string[];
}

export interface MatchExercise extends ExerciseBase {
  type: "match";
  pairs: [string, string][];
}

export interface ListenExercise extends ExerciseBase {
  type: "listen";
  audio: string;
  /** "choice": answer a question; "dictation": type what you hear. */
  mode: "choice" | "dictation";
  options?: string[];
  answer: string;
}

export interface ReadExercise extends ExerciseBase {
  type: "read";
  passage: string;
  passageTranslation?: string;
  options: string[];
  answer: string;
}

export interface WriteExercise extends ExerciseBase {
  type: "write";
  /** Words/patterns that a good answer should contain (checked case-insensitively). */
  mustInclude: string[];
  model: string;
  minWords: number;
}

export interface DialogueExercise extends ExerciseBase {
  type: "dialogue";
  lines: { speaker: string; text: string }[]; // one line contains ___
  options: string[];
  answer: string;
}

export interface ErrorFixExercise extends ExerciseBase {
  type: "errorfix";
  wrong: string;
  answers: string[];
}

export interface ArticleExercise extends ExerciseBase {
  type: "article";
  noun: string; // without article
  answer: "der" | "die" | "das";
  meaning: string;
}

export interface ConjugateExercise extends ExerciseBase {
  type: "conjugate";
  verb: string;
  pronoun: string;
  answers: string[];
  sentence?: string;
}

export type Exercise =
  | MultipleChoiceExercise
  | FillExercise
  | OrderExercise
  | TranslateExercise
  | MatchExercise
  | ListenExercise
  | ReadExercise
  | WriteExercise
  | DialogueExercise
  | ErrorFixExercise
  | ArticleExercise
  | ConjugateExercise;

export type ExerciseType = Exercise["type"];

/** A colour-coded sentence block for visual grammar. */
export interface SentenceBlock {
  text: string;
  role:
    | "subject"
    | "verb"
    | "verb2"
    | "object-akk"
    | "object-dat"
    | "time"
    | "place"
    | "manner"
    | "negation"
    | "conj"
    | "other";
  note?: string;
}

export type LessonSection =
  | { kind: "text"; title?: string; body: string }
  | { kind: "examples"; title?: string; items: [string, string][] }
  | { kind: "table"; title?: string; head: string[]; rows: string[][]; caption?: string }
  | { kind: "blocks"; title?: string; sentences: { blocks: SentenceBlock[]; en: string }[]; caption?: string }
  | { kind: "pattern"; title?: string; formula: string; examples: [string, string][] }
  | { kind: "mistakes"; title?: string; items: { wrong: string; right: string; why: string }[] }
  | { kind: "tip"; body: string };

export interface Lesson {
  id: string;
  title: string;
  /** German title shown with the English one. */
  titleDe?: string;
  topic: string;
  skill: SkillId;
  minutes: number;
  objectives: string[];
  intro: string;
  sections: LessonSection[];
  /** Guided examples: a short walkthrough of applying the concept. */
  guided?: { question: string; steps: string[]; answer: string }[];
  /** Vocabulary ids introduced in this lesson (added to review on completion). */
  vocab: string[];
  practice: Exercise[];
  realLife: { situation: string; dialogue: { speaker: string; de: string; en: string }[] };
  assessment: Exercise[];
  summary: string[];
}

export interface Unit {
  id: string;
  level: CefrLevel;
  number: number;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface Level {
  id: CefrLevel;
  title: string;
  description: string;
  canDo: string[];
  units: Unit[];
}

export type PartOfSpeech =
  | "noun"
  | "verb"
  | "adjective"
  | "adverb"
  | "preposition"
  | "pronoun"
  | "phrase"
  | "conjunction"
  | "number"
  | "question"
  | "other";

export interface VocabEntry {
  id: string;
  de: string; // lemma without article
  gender?: Gender;
  plural?: string | null; // null = no plural / only singular
  en: string;
  pos: PartOfSpeech;
  level: CefrLevel;
  topic: string;
  example: string;
  exampleEn: string;
  ipa?: string;
  /** Extra info like verb forms "fährt, fuhr, ist gefahren" */
  forms?: string;
  register?: "formal" | "informal";
  family?: string[];
  collocations?: string[];
  compound?: string; // "Schlaf + Zimmer"
  note?: string;
}

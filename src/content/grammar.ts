import type { CefrLevel, SkillId, Gender, Case } from "./types";

export interface GrammarTopic {
  id: string;
  title: string;
  level: CefrLevel;
  skills: SkillId[];
  summary: string;
  keyPoints: string[];
  examples: [string, string][];
  /** Lesson where this topic is first taught. Used to gate it to the learner's progression. */
  introducedIn: string;
}

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: "articles",
    title: "Articles and noun gender",
    level: "A1",
    skills: ["gender", "articles-definite", "articles-indefinite"],
    summary: "Every noun is der, die or das. Endings like -ung (die) and -chen (das) predict it.",
    keyPoints: ["Learn every noun with its article", "-ung, -heit, -keit, -ion, -tät → die", "-chen, -lein, -um → das", "Compounds: the last word decides"],
    examples: [["die Zeitung", "the newspaper"], ["das Mädchen", "the girl"], ["der Kühlschrank", "the fridge (kühl + der Schrank)"]],
    introducedIn: "a1-u4-l1",
  },
  {
    id: "nominative",
    title: "Nominative case",
    level: "A1",
    skills: ["nominative", "sein-haben"],
    summary: "The subject – the person or thing doing the action – is in the nominative.",
    keyPoints: ["Ask: Who/what does it?", "After sein the noun is also nominative: Das ist der Lehrer", "Articles: der, die, das, die"],
    examples: [["Der Mann liest.", "The man is reading."], ["Das ist ein Hund.", "That is a dog."]],
    introducedIn: "a1-u2-l1",
  },
  {
    id: "accusative",
    title: "Accusative case",
    level: "A1",
    skills: ["accusative"],
    summary: "The direct object is in the accusative. Only masculine changes: der → den, ein → einen.",
    keyPoints: ["Ask: Whom/what?", "der → den, ein → einen, kein → keinen", "Feminine, neuter, plural don't change", "für, ohne, durch, gegen, um + accusative"],
    examples: [["Ich kaufe den Tisch.", "I'm buying the table."], ["Wir haben einen Hund.", "We have a dog."]],
    introducedIn: "a1-u6-l2",
  },
  {
    id: "dative",
    title: "Dative case",
    level: "A1",
    skills: ["dative"],
    summary: "The dative marks the receiver and follows certain verbs and prepositions.",
    keyPoints: ["dem, der, dem, den …-n", "mit, zu, aus, bei, nach, von, seit + dative", "helfen, danken, gefallen, gehören + dative", "Person (Dat) before thing (Akk)"],
    examples: [["Ich helfe dem Mann.", "I help the man."], ["Ich fahre mit dem Bus.", "I go by bus."]],
    introducedIn: "a1-u7-l2",
  },
  {
    id: "genitive",
    title: "Genitive (awareness)",
    level: "A2",
    skills: ["possessives"],
    summary: "At A1–A2 you mostly need to recognise the genitive – in speech, von + dative is more common.",
    keyPoints: ["Names + s: Annas Auto", "des Mannes, der Frau (recognition only)", "Spoken alternative: das Auto von meinem Bruder"],
    examples: [["Das ist Peters Fahrrad.", "That's Peter's bike."], ["das Auto von meiner Mutter", "my mother's car"]],
    introducedIn: "a2-u3-l1",
  },
  {
    id: "conjugation",
    title: "Verb conjugation",
    level: "A1",
    skills: ["conjugation-present", "irregular-verbs", "sein-haben"],
    summary: "Stem + ending: -e, -st, -t, -en, -t, -en. Some verbs change their vowel with du and er.",
    keyPoints: ["Stem in -t/-d: du arbeitest", "Vowel change only for du and er/sie/es", "sein and haben are irregular"],
    examples: [["du sprichst", "you speak"], ["er fährt", "he drives"]],
    introducedIn: "a1-u3-l1",
  },
  {
    id: "sentence-structure",
    title: "Sentence structure (V2 and the bracket)",
    level: "A1",
    skills: ["word-order"],
    summary: "The conjugated verb is always the second element. Modals, separable verbs and the Perfekt create a bracket.",
    keyPoints: ["Statement: verb in position 2", "Yes/no question: verb first", "Second verb part at the end"],
    examples: [["Heute lerne ich Deutsch.", "Today I'm learning German."], ["Ich muss heute arbeiten.", "I have to work today."]],
    introducedIn: "a1-u2-l3",
  },
  {
    id: "word-order",
    title: "Word order in subordinate clauses",
    level: "A2",
    skills: ["subordinate-clauses"],
    summary: "After weil, dass, wenn, ob the conjugated verb goes to the end.",
    keyPoints: ["…, weil ich müde bin.", "Sub-clause first → verb, comma, verb", "Relative clauses: verb at the end too"],
    examples: [["Ich bleibe hier, weil es regnet.", "I'm staying here because it's raining."], ["Wenn ich Zeit habe, komme ich.", "If I have time, I'll come."]],
    introducedIn: "a2-u7-l1",
  },
  {
    id: "modal-verbs",
    title: "Modal verbs",
    level: "A1",
    skills: ["modal-verbs"],
    summary: "können, müssen, wollen, dürfen, sollen, möchten + infinitive at the end.",
    keyPoints: ["ich/er forms identical, no ending", "nicht müssen = don't have to; nicht dürfen = must not", "Past: konnte, musste, wollte"],
    examples: [["Ich kann schwimmen.", "I can swim."], ["Hier darf man nicht parken.", "You can't park here."]],
    introducedIn: "a1-u6-l1",
  },
  {
    id: "separable-verbs",
    title: "Separable verbs",
    level: "A1",
    skills: ["separable-verbs"],
    summary: "Prefixes like an-, auf-, ein-, mit- go to the end of a main clause.",
    keyPoints: ["Ich rufe dich an.", "With modals: Ich muss dich anrufen.", "Perfekt: angerufen (ge in the middle)"],
    examples: [["Der Film fängt um acht an.", "The film starts at eight."], ["Ich habe eingekauft.", "I went shopping."]],
    introducedIn: "a1-u10-l3",
  },
  {
    id: "reflexive-verbs",
    title: "Reflexive verbs",
    level: "A2",
    skills: ["reflexive-verbs"],
    summary: "Verbs like sich freuen need a reflexive pronoun: mich, dich, sich, uns, euch, sich.",
    keyPoints: ["Ich freue mich.", "Dative mir/dir with a second object: Ich wasche mir die Hände.", "Learn the preposition: sich freuen auf"],
    examples: [["Wir treffen uns um acht.", "We're meeting at eight."]],
    introducedIn: "a2-u2-l2",
  },
  {
    id: "prepositions",
    title: "Prepositions",
    level: "A1",
    skills: ["prepositions", "two-way-prepositions"],
    summary: "Each preposition takes a fixed case – except the nine two-way prepositions.",
    keyPoints: ["Dative: aus, bei, mit, nach, seit, von, zu", "Accusative: durch, für, gegen, ohne, um", "Two-way: Wo? → Dat, Wohin? → Akk"],
    examples: [["Ich gehe ins Kino.", "I'm going to the cinema."], ["Ich bin im Kino.", "I'm at the cinema."]],
    introducedIn: "a1-u7-l2",
  },
  {
    id: "adjective-endings",
    title: "Adjective endings",
    level: "A2",
    skills: ["adjective-endings"],
    summary: "Before a noun, adjectives take endings. The gender signal appears once – on the article or on the adjective.",
    keyPoints: ["der neue Tisch / ein neuer Tisch", "das neue Auto / ein neues Auto", "Dative and plural after an article: -en"],
    examples: [["ein großes Haus", "a big house"], ["mit dem neuen Auto", "with the new car"]],
    introducedIn: "a2-u3-l4",
  },
  {
    id: "negation",
    title: "Negation",
    level: "A1",
    skills: ["negation"],
    summary: "kein for nouns without a definite article, nicht for everything else.",
    keyPoints: ["Ich habe keine Zeit.", "Ich komme nicht.", "nicht … sondern …"],
    examples: [["Das ist kein Problem.", "That's no problem."], ["Er ist nicht hier.", "He isn't here."]],
    introducedIn: "a1-u4-l2",
  },
  {
    id: "past-tense",
    title: "Past tense (Perfekt)",
    level: "A2",
    skills: ["perfekt"],
    summary: "haben/sein + participle at the end. sein for movement and change.",
    keyPoints: ["ge-…-t (regular), ge-…-en (irregular)", "No ge- for -ieren and be-/ver-/er-", "war/hatte for sein/haben"],
    examples: [["Ich habe Pizza gegessen.", "I ate pizza."], ["Wir sind nach Wien gefahren.", "We went to Vienna."]],
    introducedIn: "a2-u1-l1",
  },
  {
    id: "questions",
    title: "Questions",
    level: "A1",
    skills: ["questions"],
    summary: "W-questions: question word + verb. Yes/no: verb first. doch answers negative questions.",
    keyPoints: ["Wo wohnst du?", "Kommst du mit?", "Kommst du nicht? – Doch!"],
    examples: [["Woher kommen Sie?", "Where are you from?"]],
    introducedIn: "a1-u2-l2",
  },
  {
    id: "conjunctions",
    title: "Conjunctions and connectors",
    level: "A2",
    skills: ["conjunctions"],
    summary: "aber, denn, und, sondern, oder keep normal order; deshalb, trotzdem take position 1; weil/dass send the verb to the end.",
    keyPoints: ["…, denn ich bin müde.", "…, deshalb bin ich müde.", "…, weil ich müde bin."],
    examples: [["Es regnet, trotzdem gehe ich raus.", "It's raining, but I'm going out anyway."]],
    introducedIn: "a2-u7-l2",
  },
  {
    id: "pronouns",
    title: "Pronouns and possessives",
    level: "A1",
    skills: ["pronouns", "possessives"],
    summary: "Personal pronouns and possessive articles change with case just like der/ein.",
    keyPoints: ["ich – mich – mir", "er – ihn – ihm", "mein/dein/sein/ihr work like ein"],
    examples: [["Ich sehe ihn.", "I see him."], ["Ich helfe ihm.", "I help him."]],
    introducedIn: "a1-u5-l1",
  },
  {
    id: "comparison",
    title: "Comparatives and superlatives",
    level: "A2",
    skills: ["comparison"],
    summary: "schnell – schneller – am schnellsten; + als for comparison, so … wie for equality.",
    keyPoints: ["Short adjectives often add an umlaut: älter", "gut – besser – am besten", "Never “mehr” + adjective"],
    examples: [["Berlin ist größer als Wien.", "Berlin is bigger than Vienna."]],
    introducedIn: "a2-u8-l1",
  },
];

export const GRAMMAR_BY_ID = Object.fromEntries(GRAMMAR_TOPICS.map((t) => [t.id, t]));

export function topicForSkill(skill: SkillId): GrammarTopic | undefined {
  return GRAMMAR_TOPICS.find((t) => t.skills.includes(skill));
}

/* ---------- Case visualizer ---------- */

export interface CaseToken {
  text: string;
  case?: Case;
  role?: "subject" | "direct object" | "indirect object" | "verb" | "preposition object" | "possessor";
  gender?: Gender | "pl";
  why?: string;
}

export interface CaseSentence {
  id: string;
  level: CefrLevel;
  de: string;
  en: string;
  tokens: CaseToken[];
}

export const CASE_SENTENCES: CaseSentence[] = [
  {
    id: "cs1",
    level: "A2",
    de: "Der Mann gibt dem Kind den Ball.",
    en: "The man gives the child the ball.",
    tokens: [
      { text: "Der Mann", case: "nom", role: "subject", gender: "m", why: "Who gives? The man – the subject is always nominative. der Mann stays der Mann." },
      { text: "gibt", role: "verb", why: "geben – a verb with two objects: someone (dative) gets something (accusative)." },
      { text: "dem Kind", case: "dat", role: "indirect object", gender: "n", why: "To whom? The child receives the ball → dative. das Kind → dem Kind." },
      { text: "den Ball", case: "akk", role: "direct object", gender: "m", why: "What is given? The ball → accusative. der Ball → den Ball." },
    ],
  },
  {
    id: "cs2",
    level: "A1",
    de: "Die Frau kauft einen Apfel.",
    en: "The woman buys an apple.",
    tokens: [
      { text: "Die Frau", case: "nom", role: "subject", gender: "f", why: "Who buys? The woman → nominative." },
      { text: "kauft", role: "verb" },
      { text: "einen Apfel", case: "akk", role: "direct object", gender: "m", why: "What does she buy? → accusative. Masculine ein → einen." },
    ],
  },
  {
    id: "cs3",
    level: "A1",
    de: "Ich fahre mit dem Bus zur Arbeit.",
    en: "I go to work by bus.",
    tokens: [
      { text: "Ich", case: "nom", role: "subject", why: "The subject: ich (nominative)." },
      { text: "fahre", role: "verb" },
      { text: "mit dem Bus", case: "dat", role: "preposition object", gender: "m", why: "mit always takes the dative: der Bus → dem Bus." },
      { text: "zur Arbeit", case: "dat", role: "preposition object", gender: "f", why: "zu always takes the dative: zu der Arbeit → zur Arbeit." },
    ],
  },
  {
    id: "cs4",
    level: "A2",
    de: "Ich lege das Handy auf den Tisch.",
    en: "I put the phone on the table.",
    tokens: [
      { text: "Ich", case: "nom", role: "subject" },
      { text: "lege", role: "verb", why: "legen = to put (lying down) – an action with movement." },
      { text: "das Handy", case: "akk", role: "direct object", gender: "n", why: "What do I put? → accusative. das stays das." },
      { text: "auf den Tisch", case: "akk", role: "preposition object", gender: "m", why: "auf is two-way. Wohin? (movement to a place) → accusative: den Tisch." },
    ],
  },
  {
    id: "cs5",
    level: "A2",
    de: "Das Handy liegt auf dem Tisch.",
    en: "The phone is lying on the table.",
    tokens: [
      { text: "Das Handy", case: "nom", role: "subject", gender: "n", why: "The subject is the phone → nominative." },
      { text: "liegt", role: "verb", why: "liegen = to lie – a position, no movement." },
      { text: "auf dem Tisch", case: "dat", role: "preposition object", gender: "m", why: "Wo? (position) → dative: dem Tisch." },
    ],
  },
  {
    id: "cs6",
    level: "A2",
    de: "Die Lehrerin erklärt den Studenten die Grammatik.",
    en: "The teacher explains the grammar to the students.",
    tokens: [
      { text: "Die Lehrerin", case: "nom", role: "subject", gender: "f", why: "Who explains? → nominative." },
      { text: "erklärt", role: "verb" },
      { text: "den Studenten", case: "dat", role: "indirect object", gender: "pl", why: "To whom? The students (plural) → dative den …-n. Studenten already ends in -n." },
      { text: "die Grammatik", case: "akk", role: "direct object", gender: "f", why: "What is explained? → accusative. Feminine die stays die." },
    ],
  },
  {
    id: "cs7",
    level: "A2",
    de: "Den Kuchen hat meine Oma gebacken.",
    en: "My grandma baked the cake.",
    tokens: [
      { text: "Den Kuchen", case: "akk", role: "direct object", gender: "m", why: "Position 1 but NOT the subject: den shows accusative. German can put the object first for emphasis." },
      { text: "hat", role: "verb" },
      { text: "meine Oma", case: "nom", role: "subject", gender: "f", why: "The real subject, after the verb. meine = nominative feminine." },
      { text: "gebacken", role: "verb", why: "Participle at the end (Perfekt)." },
    ],
  },
  {
    id: "cs8",
    level: "A2",
    de: "Das Kleid gefällt meiner Schwester.",
    en: "My sister likes the dress.",
    tokens: [
      { text: "Das Kleid", case: "nom", role: "subject", gender: "n", why: "With gefallen, the thing liked is the subject (nominative)." },
      { text: "gefällt", role: "verb", why: "gefallen is a dative verb." },
      { text: "meiner Schwester", case: "dat", role: "indirect object", gender: "f", why: "The person who likes it is in the dative: meine → meiner." },
    ],
  },
];

/* ---------- Reference tables ---------- */

export const CASES: Case[] = ["nom", "akk", "dat", "gen"];
export const CASE_LABEL: Record<Case, string> = { nom: "Nominativ", akk: "Akkusativ", dat: "Dativ", gen: "Genitiv" };
export const CASE_QUESTION: Record<Case, string> = { nom: "Wer? Was?", akk: "Wen? Was?", dat: "Wem?", gen: "Wessen?" };

type Row = Record<"m" | "f" | "n" | "pl", string>;
export const TABLES: Record<string, { title: string; note: string; rows: Record<Case, Row> }> = {
  definite: {
    title: "Definite articles (the)",
    note: "Masculine changes in every case. Dative plural adds -n to the noun.",
    rows: {
      nom: { m: "der", f: "die", n: "das", pl: "die" },
      akk: { m: "den", f: "die", n: "das", pl: "die" },
      dat: { m: "dem", f: "der", n: "dem", pl: "den (+n)" },
      gen: { m: "des (+s)", f: "der", n: "des (+s)", pl: "der" },
    },
  },
  indefinite: {
    title: "Indefinite articles (a / an) and kein",
    note: "kein follows the same pattern and also has a plural: keine, keine, keinen, keiner.",
    rows: {
      nom: { m: "ein", f: "eine", n: "ein", pl: "– / keine" },
      akk: { m: "einen", f: "eine", n: "ein", pl: "– / keine" },
      dat: { m: "einem", f: "einer", n: "einem", pl: "– / keinen" },
      gen: { m: "eines", f: "einer", n: "eines", pl: "– / keiner" },
    },
  },
  possessive: {
    title: "Possessive articles (mein = my)",
    note: "dein, sein, ihr, unser, euer, Ihr take exactly the same endings.",
    rows: {
      nom: { m: "mein", f: "meine", n: "mein", pl: "meine" },
      akk: { m: "meinen", f: "meine", n: "mein", pl: "meine" },
      dat: { m: "meinem", f: "meiner", n: "meinem", pl: "meinen" },
      gen: { m: "meines", f: "meiner", n: "meines", pl: "meiner" },
    },
  },
};

export const PRONOUN_TABLE: { nom: string; akk: string; dat: string; en: string }[] = [
  { nom: "ich", akk: "mich", dat: "mir", en: "I / me" },
  { nom: "du", akk: "dich", dat: "dir", en: "you (informal)" },
  { nom: "er", akk: "ihn", dat: "ihm", en: "he / him" },
  { nom: "sie", akk: "sie", dat: "ihr", en: "she / her" },
  { nom: "es", akk: "es", dat: "ihm", en: "it" },
  { nom: "wir", akk: "uns", dat: "uns", en: "we / us" },
  { nom: "ihr", akk: "euch", dat: "euch", en: "you (plural)" },
  { nom: "sie", akk: "sie", dat: "ihnen", en: "they / them" },
  { nom: "Sie", akk: "Sie", dat: "Ihnen", en: "you (formal)" },
];

/** Which forms an article could be – used to classify article mistakes as gender vs case. */
export const ARTICLE_FORMS: Record<string, { g: Gender | "pl"; c: Case }[]> = (() => {
  const map: Record<string, { g: Gender | "pl"; c: Case }[]> = {};
  for (const key of ["definite", "indefinite", "possessive"] as const) {
    for (const c of CASES) {
      for (const g of ["m", "f", "n", "pl"] as const) {
        for (const form of TABLES[key].rows[c][g].split(" / ")) {
          const f = form.replace(/\s*\(.*\)/, "").trim();
          if (!f || f === "–") continue;
          (map[f] ??= []).push({ g, c });
        }
      }
    }
  }
  return map;
})();

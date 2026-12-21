import type { CefrLevel } from "./types";

/**
 * Wort für Wort: hand-annotated sentences. Every token says what it means, what it is,
 * and why it has this form in this sentence. Chunks group tokens into the sentence's
 * building blocks (subject, verb, objects, time, place) for the structure view.
 */

export type WfwPos = "pronoun" | "verb" | "noun" | "article" | "preposition" | "adjective" | "adverb" | "conjunction" | "possessive" | "determiner" | "particle" | "number" | "name";
export type WfwCase = "nom" | "akk" | "dat" | "gen";
export type WfwGender = "m" | "f" | "n" | "pl";
export type ChunkKind = "subject" | "verb" | "akk" | "dat" | "time" | "place" | "manner" | "conj" | "other";

export interface WfwToken {
  w: string;
  en: string;
  pos: WfwPos;
  chunk: number;
  lemma?: string;
  case?: WfwCase;
  gender?: WfwGender;
  plural?: string;
  verb?: { infinitive: string; person: string; tense: string; irregular?: string };
  prep?: string;
  adj?: { base: string; ending: string; why: string };
  /** Grammatical role and explanation in this sentence. */
  note: string;
  example?: [string, string];
}

export interface WfwChunk {
  label: string;
  kind: ChunkKind;
}

export interface WfwSentence {
  id: string;
  level: CefrLevel;
  topic: string;
  tokens: WfwToken[];
  /** Trailing punctuation, shown after the last word. */
  end: "." | "?" | "!";
  /** Index of the token after which a comma is shown, if any. */
  commaAfter?: number;
  chunks: WfwChunk[];
  natural: string;
  grammar: string[];
  why: string[];
}

export const POS_LABEL: Record<WfwPos, string> = {
  pronoun: "Pronoun",
  verb: "Verb",
  noun: "Noun",
  article: "Article",
  preposition: "Preposition",
  adjective: "Adjective",
  adverb: "Adverb",
  conjunction: "Conjunction",
  possessive: "Possessive",
  determiner: "Determiner",
  particle: "Particle",
  number: "Number",
  name: "Name",
};

export const CASE_LABEL: Record<WfwCase, string> = { nom: "Nominative", akk: "Accusative", dat: "Dative", gen: "Genitive" };
export const GENDER_LABEL: Record<WfwGender, string> = { m: "masculine (der)", f: "feminine (die)", n: "neuter (das)", pl: "plural (die)" };

export const WFW_SENTENCES: WfwSentence[] = [
  {
    id: "stadt",
    level: "A1",
    topic: "Going out",
    end: ".",
    tokens: [
      { w: "Ich", en: "I", pos: "pronoun", chunk: 0, lemma: "ich", case: "nom", note: "Subject: the person doing the going. Personal pronoun, 1st person singular." },
      { w: "gehe", en: "go / am going", pos: "verb", chunk: 1, lemma: "gehen", verb: { infinitive: "gehen", person: "1st person singular (ich)", tense: "Present", irregular: "Regular in the present. The Perfekt is irregular: ich bin gegangen." }, note: "The conjugated verb, in position 2. The German present covers both 'I go' and 'I am going'.", example: ["Wir gehen nach Hause.", "We're going home."] },
      { w: "heute", en: "today", pos: "adverb", chunk: 2, note: "Time expression. In the middle of a sentence, time usually comes before manner and place." },
      { w: "mit", en: "with", pos: "preposition", chunk: 3, prep: "Always takes the dative.", note: "Starts the phrase 'mit meinem Freund' (with whom?).", example: ["Ich fahre mit dem Bus.", "I'm going by bus."] },
      { w: "meinem", en: "my", pos: "possessive", chunk: 3, lemma: "mein", case: "dat", gender: "m", note: "mein + -em: the masculine dative ending, because mit takes the dative." },
      { w: "Freund", en: "friend", pos: "noun", chunk: 3, lemma: "Freund", gender: "m", plural: "Freunde", case: "dat", note: "Dative after mit. Masculine singular nouns don't change their own ending here; the possessive shows the case." },
      { w: "in", en: "into / in", pos: "preposition", chunk: 4, prep: "Two-way preposition: accusative for direction (wohin?), dative for location (wo?). Here it's movement into the town, so accusative.", note: "Starts the phrase 'in die Stadt' (where to?).", example: ["Ich bin in der Stadt.", "I'm in town. (location, dative)"] },
      { w: "die", en: "the", pos: "article", chunk: 4, case: "akk", gender: "f", note: "Feminine accusative. It looks the same as the nominative: die." },
      { w: "Stadt", en: "city / town", pos: "noun", chunk: 4, lemma: "Stadt", gender: "f", plural: "Städte", case: "akk", note: "Accusative, because in shows direction here." },
    ],
    chunks: [
      { label: "Who?", kind: "subject" },
      { label: "Verb", kind: "verb" },
      { label: "When?", kind: "time" },
      { label: "With whom? (dative)", kind: "dat" },
      { label: "Where to? (accusative)", kind: "akk" },
    ],
    natural: "I'm going into town with my friend today.",
    grammar: ["Verb second: the conjugated verb is always the second building block.", "mit always takes the dative.", "in + accusative for direction (wohin?), in + dative for location (wo?)."],
    why: ["meinem, not mein: Freund is masculine and mit needs the dative, so the possessive ends in -em.", "die Stadt, not der Stadt: in shows movement here, so it's accusative, and feminine accusative is die."],
  },
  {
    id: "helfen",
    level: "A1",
    topic: "Family",
    end: ".",
    tokens: [
      { w: "Ich", en: "I", pos: "pronoun", chunk: 0, lemma: "ich", case: "nom", note: "Subject: the person who helps." },
      { w: "helfe", en: "help / am helping", pos: "verb", chunk: 1, lemma: "helfen", verb: { infinitive: "helfen", person: "1st person singular (ich)", tense: "Present", irregular: "Stem change e → i in the du and er/sie/es forms: du hilfst, er hilft." }, note: "helfen always takes a dative object: jemandem helfen.", example: ["Kannst du mir helfen?", "Can you help me?"] },
      { w: "meinem", en: "my", pos: "possessive", chunk: 2, lemma: "mein", case: "dat", gender: "m", note: "Masculine dative ending -em, because helfen takes the dative." },
      { w: "Bruder", en: "brother", pos: "noun", chunk: 2, lemma: "Bruder", gender: "m", plural: "Brüder", case: "dat", note: "Dative object: the person being helped." },
    ],
    chunks: [
      { label: "Who?", kind: "subject" },
      { label: "Verb", kind: "verb" },
      { label: "Whom? (dative)", kind: "dat" },
    ],
    natural: "I'm helping my brother.",
    grammar: ["A few common verbs take a dative object instead of an accusative one: helfen, danken, gefallen, gehören, antworten."],
    why: ["meinem Bruder, not meinen Bruder: helfen is a dative verb, so the object is dative even though English treats it as a normal direct object.", "Learn the verb together with its case: jemandem helfen (to help someone, dative)."],
  },
  {
    id: "ball",
    level: "A2",
    topic: "Cases",
    end: ".",
    tokens: [
      { w: "Der", en: "the", pos: "article", chunk: 0, case: "nom", gender: "m", note: "Masculine nominative: this marks the subject." },
      { w: "Mann", en: "man", pos: "noun", chunk: 0, lemma: "Mann", gender: "m", plural: "Männer", case: "nom", note: "Subject: the one who gives." },
      { w: "gibt", en: "gives", pos: "verb", chunk: 1, lemma: "geben", verb: { infinitive: "geben", person: "3rd person singular (er)", tense: "Present", irregular: "Stem change e → i: du gibst, er gibt. Perfekt: hat gegeben." }, note: "Conjugated verb in position 2. geben takes a dative (the receiver) and an accusative (the thing)." },
      { w: "dem", en: "the / to the", pos: "article", chunk: 2, case: "dat", gender: "n", note: "das becomes dem in the dative. The dative marks the receiver." },
      { w: "Kind", en: "child", pos: "noun", chunk: 2, lemma: "Kind", gender: "n", plural: "Kinder", case: "dat", note: "Dative (indirect) object: the person who receives something." },
      { w: "den", en: "the", pos: "article", chunk: 3, case: "akk", gender: "m", note: "der becomes den in the accusative. Only masculine articles change between nominative and accusative." },
      { w: "Ball", en: "ball", pos: "noun", chunk: 3, lemma: "Ball", gender: "m", plural: "Bälle", case: "akk", note: "Accusative (direct) object: the thing being given." },
    ],
    chunks: [
      { label: "Who gives? (nominative)", kind: "subject" },
      { label: "Verb", kind: "verb" },
      { label: "To whom? (dative)", kind: "dat" },
      { label: "What? (accusative)", kind: "akk" },
    ],
    natural: "The man gives the child the ball.",
    grammar: ["Nominative = subject, dative = receiver, accusative = the thing acted on.", "With two noun objects, the dative usually comes before the accusative."],
    why: ["The articles carry the roles: der (who gives), dem (who receives), den (what is given).", "Because the case shows the role, German can reorder for emphasis: Den Ball gibt der Mann dem Kind. still means the same."],
  },
  {
    id: "wochenende",
    level: "A1",
    topic: "Free time",
    end: ".",
    tokens: [
      { w: "Am", en: "at the / on the", pos: "preposition", chunk: 0, lemma: "an + dem", case: "dat", prep: "an + dem = am. With days and parts of the week, an takes the dative: am Montag, am Wochenende.", note: "A contraction of an and dem." },
      { w: "Wochenende", en: "weekend", pos: "noun", chunk: 0, lemma: "Wochenende", gender: "n", plural: "Wochenenden", case: "dat", note: "Dative after an (time)." },
      { w: "besuche", en: "visit / am visiting", pos: "verb", chunk: 1, lemma: "besuchen", verb: { infinitive: "besuchen", person: "1st person singular (ich)", tense: "Present", irregular: "Regular. The prefix be- is inseparable, so the Perfekt has no ge-: ich habe besucht." }, note: "Conjugated verb, still in position 2 even though the sentence starts with a time phrase." },
      { w: "ich", en: "I", pos: "pronoun", chunk: 2, lemma: "ich", case: "nom", note: "Subject. It comes after the verb because 'Am Wochenende' took position 1 (inversion)." },
      { w: "meine", en: "my", pos: "possessive", chunk: 3, lemma: "mein", case: "akk", gender: "pl", note: "Plural accusative ending -e." },
      { w: "Großeltern", en: "grandparents", pos: "noun", chunk: 3, lemma: "Großeltern", gender: "pl", plural: "plural only", case: "akk", note: "Accusative object of besuchen: the people visited." },
    ],
    chunks: [
      { label: "When?", kind: "time" },
      { label: "Verb", kind: "verb" },
      { label: "Who?", kind: "subject" },
      { label: "Whom? (accusative)", kind: "akk" },
    ],
    natural: "I'm visiting my grandparents at the weekend.",
    grammar: ["Verb second: any building block can go first, but the verb stays in position 2.", "If something other than the subject goes first, the subject moves behind the verb."],
    why: ["ich comes after besuche because the sentence opens with the time phrase.", "meine Großeltern is accusative: besuchen takes a direct object. Plural possessives end in -e."],
  },
  {
    id: "salz",
    level: "A1",
    topic: "At the table",
    end: "?",
    tokens: [
      { w: "Kannst", en: "can", pos: "verb", chunk: 0, lemma: "können", verb: { infinitive: "können", person: "2nd person singular, informal (du)", tense: "Present", irregular: "Modal verb: ich kann, du kannst, er kann. The ich and er forms have no ending." }, note: "Modal verb in position 1: yes/no questions start with the conjugated verb." },
      { w: "du", en: "you", pos: "pronoun", chunk: 1, lemma: "du", case: "nom", note: "Subject, informal you. Use Sie with strangers: Können Sie …?" },
      { w: "mir", en: "me / to me", pos: "pronoun", chunk: 2, lemma: "ich", case: "dat", note: "Dative of ich: the person who receives. The accusative would be mich." },
      { w: "bitte", en: "please", pos: "particle", chunk: 3, note: "Softens the request. It usually sits in the middle of the sentence." },
      { w: "das", en: "the", pos: "article", chunk: 4, case: "akk", gender: "n", note: "Neuter accusative: same form as the nominative." },
      { w: "Salz", en: "salt", pos: "noun", chunk: 4, lemma: "Salz", gender: "n", plural: "usually no plural", case: "akk", note: "Accusative object: the thing being passed." },
      { w: "geben", en: "give / pass", pos: "verb", chunk: 5, lemma: "geben", verb: { infinitive: "geben", person: "infinitive", tense: "Infinitive after a modal verb", irregular: "e → i: du gibst, er gibt." }, note: "The main verb goes to the very end as an infinitive when there's a modal verb." },
    ],
    chunks: [
      { label: "Modal verb", kind: "verb" },
      { label: "Who?", kind: "subject" },
      { label: "To whom? (dative)", kind: "dat" },
      { label: "Politeness", kind: "other" },
      { label: "What? (accusative)", kind: "akk" },
      { label: "Main verb (end)", kind: "verb" },
    ],
    natural: "Can you pass me the salt, please?",
    grammar: ["Modal verbs build a bracket: the modal in position 2 (or 1 in questions), the infinitive at the end.", "Yes/no questions start with the conjugated verb."],
    why: ["geben is at the end because kannst is the conjugated verb.", "mir, not mich: you give something to someone, so the receiver is dative."],
  },
  {
    id: "spaziergang",
    level: "A2",
    topic: "Past experiences",
    end: ".",
    tokens: [
      { w: "Wir", en: "we", pos: "pronoun", chunk: 0, lemma: "wir", case: "nom", note: "Subject." },
      { w: "haben", en: "have", pos: "verb", chunk: 1, lemma: "haben", verb: { infinitive: "haben", person: "1st person plural (wir)", tense: "Present, used as the Perfekt helper" }, note: "Auxiliary verb in position 2. Perfekt = haben or sein + past participle." },
      { w: "gestern", en: "yesterday", pos: "adverb", chunk: 2, note: "Time expression in the middle field." },
      { w: "einen", en: "a", pos: "article", chunk: 3, lemma: "ein", case: "akk", gender: "m", note: "ein + -en: masculine accusative." },
      { w: "langen", en: "long", pos: "adjective", chunk: 3, lemma: "lang", adj: { base: "lang", ending: "-en", why: "After einen (masculine accusative) the adjective ends in -en." }, case: "akk", gender: "m", note: "Describes Spaziergang." },
      { w: "Spaziergang", en: "walk", pos: "noun", chunk: 3, lemma: "Spaziergang", gender: "m", plural: "Spaziergänge", case: "akk", note: "Accusative object of machen." },
      { w: "gemacht", en: "made / done", pos: "verb", chunk: 4, lemma: "machen", verb: { infinitive: "machen", person: "past participle", tense: "Perfekt (past)", irregular: "Regular: ge- + mach + -t." }, note: "Past participle, always at the end of the clause." },
    ],
    chunks: [
      { label: "Who?", kind: "subject" },
      { label: "Helper verb", kind: "verb" },
      { label: "When?", kind: "time" },
      { label: "What? (accusative)", kind: "akk" },
      { label: "Participle (end)", kind: "verb" },
    ],
    natural: "We went for a long walk yesterday.",
    grammar: ["Perfekt: haben/sein in position 2, past participle at the end.", "Adjective endings depend on the article, gender and case."],
    why: ["einen langen: masculine accusative, so the article and the adjective both end in -en.", "English says 'go for a walk'; German says einen Spaziergang machen (make a walk). Word for word, it doesn't translate."],
  },
  {
    id: "aufstehen",
    level: "A1",
    topic: "Daily routine",
    end: ".",
    tokens: [
      { w: "Ich", en: "I", pos: "pronoun", chunk: 0, lemma: "ich", case: "nom", note: "Subject." },
      { w: "stehe", en: "get (up)", pos: "verb", chunk: 1, lemma: "aufstehen", verb: { infinitive: "aufstehen", person: "1st person singular (ich)", tense: "Present", irregular: "Separable verb: the prefix auf goes to the end. Perfekt: ich bin aufgestanden." }, note: "The verb part of aufstehen, in position 2. Its prefix waits at the end." },
      { w: "jeden", en: "every", pos: "determiner", chunk: 2, lemma: "jeder", case: "akk", gender: "m", note: "Time phrases without a preposition are accusative: jeden Morgen, nächsten Montag." },
      { w: "Morgen", en: "morning", pos: "noun", chunk: 2, lemma: "Morgen", gender: "m", plural: "Morgen", case: "akk", note: "der Morgen = the morning. (morgen, lower case, means tomorrow.)" },
      { w: "um", en: "at", pos: "preposition", chunk: 3, prep: "um + clock time. um always takes the accusative.", note: "Starts the clock time." },
      { w: "sieben", en: "seven", pos: "number", chunk: 3, note: "Number." },
      { w: "Uhr", en: "o'clock", pos: "noun", chunk: 3, lemma: "Uhr", gender: "f", plural: "Uhren", note: "die Uhr = clock or watch; in times it means o'clock." },
      { w: "auf", en: "up", pos: "particle", chunk: 4, lemma: "aufstehen", note: "Separable prefix of aufstehen, sent to the end of the clause." },
    ],
    chunks: [
      { label: "Who?", kind: "subject" },
      { label: "Verb", kind: "verb" },
      { label: "How often?", kind: "time" },
      { label: "What time?", kind: "time" },
      { label: "Prefix (end)", kind: "verb" },
    ],
    natural: "I get up at seven o'clock every morning.",
    grammar: ["Separable verbs split: the main part in position 2, the prefix at the end.", "Time phrases without a preposition use the accusative."],
    why: ["auf is at the end because aufstehen is separable.", "jeden, not jeder: jeden Morgen is an accusative time phrase."],
  },
  {
    id: "liegen",
    level: "A2",
    topic: "Where things are",
    end: ".",
    tokens: [
      { w: "Das", en: "the", pos: "article", chunk: 0, case: "nom", gender: "n", note: "Neuter nominative: marks the subject." },
      { w: "Buch", en: "book", pos: "noun", chunk: 0, lemma: "Buch", gender: "n", plural: "Bücher", case: "nom", note: "Subject." },
      { w: "liegt", en: "lies / is lying", pos: "verb", chunk: 1, lemma: "liegen", verb: { infinitive: "liegen", person: "3rd person singular (es)", tense: "Present", irregular: "Perfekt: hat gelegen (in the south often ist gelegen)." }, note: "liegen = to be lying somewhere (a position). Its partner legen = to put something down (a movement)." },
      { w: "auf", en: "on", pos: "preposition", chunk: 2, prep: "Two-way preposition. liegen describes a location (wo?), so dative.", note: "Starts the place phrase." },
      { w: "dem", en: "the", pos: "article", chunk: 2, case: "dat", gender: "m", note: "der becomes dem in the dative." },
      { w: "Tisch", en: "table", pos: "noun", chunk: 2, lemma: "Tisch", gender: "m", plural: "Tische", case: "dat", note: "Dative: the place where the book is." },
    ],
    chunks: [
      { label: "What?", kind: "subject" },
      { label: "Verb", kind: "verb" },
      { label: "Where? (dative)", kind: "dat" },
    ],
    natural: "The book is on the table.",
    grammar: ["Two-way prepositions (in, an, auf, über, unter, vor, hinter, neben, zwischen): wo? → dative, wohin? → accusative.", "Position verbs (liegen, stehen, hängen) go with the dative."],
    why: ["auf dem Tisch: the book is already there, no movement, so dative.", "Compare the next sentence: Ich lege das Buch auf den Tisch. (movement → accusative)."],
  },
  {
    id: "legen",
    level: "A2",
    topic: "Where things go",
    end: ".",
    tokens: [
      { w: "Ich", en: "I", pos: "pronoun", chunk: 0, lemma: "ich", case: "nom", note: "Subject." },
      { w: "lege", en: "put / lay", pos: "verb", chunk: 1, lemma: "legen", verb: { infinitive: "legen", person: "1st person singular (ich)", tense: "Present", irregular: "Regular: ich habe gelegt." }, note: "legen = to put something down flat (a movement). Its partner liegen = to be lying." },
      { w: "das", en: "the", pos: "article", chunk: 2, case: "akk", gender: "n", note: "Neuter accusative: same form as the nominative." },
      { w: "Buch", en: "book", pos: "noun", chunk: 2, lemma: "Buch", gender: "n", plural: "Bücher", case: "akk", note: "Accusative object: the thing being moved." },
      { w: "auf", en: "onto", pos: "preposition", chunk: 3, prep: "Two-way preposition. legen is a movement to a place (wohin?), so accusative.", note: "Starts the destination phrase." },
      { w: "den", en: "the", pos: "article", chunk: 3, case: "akk", gender: "m", note: "der becomes den in the accusative." },
      { w: "Tisch", en: "table", pos: "noun", chunk: 3, lemma: "Tisch", gender: "m", plural: "Tische", case: "akk", note: "Accusative: the destination." },
    ],
    chunks: [
      { label: "Who?", kind: "subject" },
      { label: "Verb", kind: "verb" },
      { label: "What? (accusative)", kind: "akk" },
      { label: "Where to? (accusative)", kind: "akk" },
    ],
    natural: "I put the book on the table.",
    grammar: ["Movement verbs (legen, stellen, hängen, setzen) go with the accusative after a two-way preposition."],
    why: ["auf den Tisch: the book moves onto the table (wohin?), so accusative.", "das Buch doesn't change between nominative and accusative; only masculine articles do (der → den)."],
  },
  {
    id: "weil",
    level: "A2",
    topic: "Reasons",
    end: ".",
    commaAfter: 2,
    tokens: [
      { w: "Ich", en: "I", pos: "pronoun", chunk: 0, lemma: "ich", case: "nom", note: "Subject of the main clause." },
      { w: "lerne", en: "learn / am learning", pos: "verb", chunk: 1, lemma: "lernen", verb: { infinitive: "lernen", person: "1st person singular (ich)", tense: "Present", irregular: "Regular: ich habe gelernt." }, note: "Conjugated verb of the main clause, in position 2." },
      { w: "Deutsch", en: "German", pos: "noun", chunk: 2, lemma: "Deutsch", gender: "n", case: "akk", note: "Languages are neuter and usually have no article: Ich lerne Deutsch." },
      { w: "weil", en: "because", pos: "conjunction", chunk: 3, note: "Starts a subordinate clause and sends its conjugated verb to the end." },
      { w: "ich", en: "I", pos: "pronoun", chunk: 4, lemma: "ich", case: "nom", note: "Subject of the weil clause, right after weil." },
      { w: "in", en: "in", pos: "preposition", chunk: 5, prep: "Location (wo?), so dative. City names have no article, so you don't see the case.", note: "Starts the place phrase." },
      { w: "Berlin", en: "Berlin", pos: "name", chunk: 5, note: "City name, used without an article." },
      { w: "arbeiten", en: "work", pos: "verb", chunk: 6, lemma: "arbeiten", verb: { infinitive: "arbeiten", person: "infinitive", tense: "Infinitive after möchte" }, note: "Infinitive, just before the conjugated verb at the end." },
      { w: "möchte", en: "would like", pos: "verb", chunk: 6, lemma: "möchten", verb: { infinitive: "möchten (from mögen)", person: "1st person singular (ich)", tense: "Polite form (Konjunktiv II of mögen)", irregular: "ich möchte, du möchtest, er möchte: no ending in the ich and er forms." }, note: "Conjugated verb of the weil clause, at the very end." },
    ],
    chunks: [
      { label: "Who?", kind: "subject" },
      { label: "Verb", kind: "verb" },
      { label: "What?", kind: "akk" },
      { label: "Connector", kind: "conj" },
      { label: "Who?", kind: "subject" },
      { label: "Where?", kind: "place" },
      { label: "Verbs (end)", kind: "verb" },
    ],
    natural: "I'm learning German because I'd like to work in Berlin.",
    grammar: ["weil, dass, wenn and ob send the conjugated verb to the end of their clause.", "A comma always separates the main clause from the subordinate clause."],
    why: ["möchte is last because of weil; the infinitive arbeiten sits right before it.", "Spoken German sometimes keeps the verb second after weil, but in writing and in exams put it at the end."],
  },
  {
    id: "katze",
    level: "A1",
    topic: "Family",
    end: ".",
    tokens: [
      { w: "Meine", en: "my", pos: "possessive", chunk: 0, lemma: "mein", case: "nom", gender: "f", note: "Feminine nominative ending -e, like eine." },
      { w: "Schwester", en: "sister", pos: "noun", chunk: 0, lemma: "Schwester", gender: "f", plural: "Schwestern", case: "nom", note: "Subject." },
      { w: "hat", en: "has", pos: "verb", chunk: 1, lemma: "haben", verb: { infinitive: "haben", person: "3rd person singular (sie)", tense: "Present", irregular: "ich habe, du hast, er/sie/es hat." }, note: "Conjugated verb in position 2. haben takes an accusative object." },
      { w: "eine", en: "a", pos: "article", chunk: 2, lemma: "ein", case: "akk", gender: "f", note: "Feminine: eine in both nominative and accusative." },
      { w: "kleine", en: "small / little", pos: "adjective", chunk: 2, lemma: "klein", case: "akk", gender: "f", adj: { base: "klein", ending: "-e", why: "After eine (feminine accusative) the adjective ends in -e." }, note: "Describes Katze." },
      { w: "Katze", en: "cat", pos: "noun", chunk: 2, lemma: "Katze", gender: "f", plural: "Katzen", case: "akk", note: "Accusative object of haben." },
    ],
    chunks: [
      { label: "Who?", kind: "subject" },
      { label: "Verb", kind: "verb" },
      { label: "What? (accusative)", kind: "akk" },
    ],
    natural: "My sister has a little cat.",
    grammar: ["Possessives (mein, dein, sein, ihr …) take the same endings as ein/kein."],
    why: ["eine kleine Katze: haben needs the accusative, but feminine forms look the same as the nominative.", "With a masculine noun it would change: Sie hat einen kleinen Hund."],
  },
  {
    id: "zug",
    level: "A2",
    topic: "Travel",
    end: ".",
    tokens: [
      { w: "Im", en: "in the", pos: "preposition", chunk: 0, lemma: "in + dem", case: "dat", prep: "in + dem = im. Months and seasons use im (dative): im Sommer, im Mai.", note: "Contraction of in and dem." },
      { w: "Sommer", en: "summer", pos: "noun", chunk: 0, lemma: "Sommer", gender: "m", plural: "Sommer", case: "dat", note: "Dative after in (time)." },
      { w: "fahren", en: "go / travel", pos: "verb", chunk: 1, lemma: "fahren", verb: { infinitive: "fahren", person: "1st person plural (wir)", tense: "Present", irregular: "a → ä in the du and er forms: du fährst, er fährt. Perfekt: ist gefahren." }, note: "fahren = to go by vehicle. On foot you'd use gehen." },
      { w: "wir", en: "we", pos: "pronoun", chunk: 2, lemma: "wir", case: "nom", note: "Subject, after the verb because the sentence opens with 'Im Sommer'." },
      { w: "mit", en: "with / by", pos: "preposition", chunk: 3, prep: "Always dative. mit + transport: mit dem Zug, mit dem Bus.", note: "How? By train." },
      { w: "dem", en: "the", pos: "article", chunk: 3, case: "dat", gender: "m", note: "Masculine dative." },
      { w: "Zug", en: "train", pos: "noun", chunk: 3, lemma: "Zug", gender: "m", plural: "Züge", case: "dat", note: "Dative after mit." },
      { w: "nach", en: "to", pos: "preposition", chunk: 4, prep: "nach + countries and cities without an article. nach takes the dative.", note: "Where to?" },
      { w: "Österreich", en: "Austria", pos: "name", chunk: 4, note: "Country name without an article. (Countries with an article use in: in die Schweiz.)" },
    ],
    chunks: [
      { label: "When?", kind: "time" },
      { label: "Verb", kind: "verb" },
      { label: "Who?", kind: "subject" },
      { label: "How? (dative)", kind: "dat" },
      { label: "Where to?", kind: "place" },
    ],
    natural: "In the summer we're going to Austria by train.",
    grammar: ["The middle field often follows time, manner, place: im Sommer, mit dem Zug, nach Österreich."],
    why: ["wir follows fahren because 'Im Sommer' is in position 1.", "English 'by train' is German mit dem Zug: with the train."],
  },
];

export const WFW_BY_ID = Object.fromEntries(WFW_SENTENCES.map((s) => [s.id, s]));

export function sentenceText(s: Pick<WfwSentence, "tokens" | "end" | "commaAfter">) {
  return s.tokens.map((t, i) => t.w + (s.commaAfter === i ? "," : "")).join(" ") + s.end;
}

import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { GRAMMAR_TOPICS } from "@/content/grammar";
import { VOCAB, withArticle } from "@/content/vocab";
import { ALL_LESSONS } from "@/content/curriculum";
import type { CefrLevel } from "@/content/types";
import { HttpError } from "./auth";

/**
 * Claude integration. Everything here runs on the server; the API key is read from the
 * environment and never sent to the browser. When ANTHROPIC_API_KEY is missing, callers get
 * a 503 with `configured: false` and the UI shows a "not configured" state instead of faking it.
 */

export const DEFAULT_MODEL = "claude-opus-5-5";
/** Models that support server-side refusal fallbacks (`fallbacks: "default"`). */
const FALLBACK_MODELS = new Set(["claude-opus-5-5", "claude-opus-5", "claude-sonnet-5-5", "claude-fable-5-1", "claude-fable-5-2"]);

export function aiConfigured() {
  return !!process.env.ANTHROPIC_API_KEY;
}

let client: Anthropic | null = null;
function getClient() {
  if (!aiConfigured()) throw new HttpError(503, "AI features are not configured on this server (ANTHROPIC_API_KEY is missing).");
  client ??= new Anthropic({ maxRetries: 2, timeout: 90_000 });
  return client;
}

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

async function callClaude(opts: {
  system: string;
  messages: ChatTurn[];
  maxTokens?: number;
  effort?: "low" | "medium" | "high";
  schema?: Record<string, unknown>;
}): Promise<string> {
  const model = process.env.ANTHROPIC_MODEL?.trim() || DEFAULT_MODEL;
  const useFallbacks = FALLBACK_MODELS.has(model);
  try {
    const res = await getClient().beta.messages.create({
      model,
      max_tokens: opts.maxTokens ?? 4000,
      system: opts.system,
      messages: opts.messages,
      output_config: {
        effort: opts.effort ?? "low",
        ...(opts.schema ? { format: { type: "json_schema" as const, schema: opts.schema } } : {}),
      },
      ...(useFallbacks ? { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" as const } : {}),
    });
    if (res.stop_reason === "refusal") {
      throw new HttpError(422, "The AI declined to answer this request. Try rephrasing it.");
    }
    const text = res.content
      .filter((b): b is Extract<(typeof res.content)[number], { type: "text" }> => b.type === "text")
      .map((b) => b.text)
      .join("")
      .trim();
    if (!text) throw new HttpError(502, "The AI returned an empty answer. Please try again.");
    if (res.stop_reason === "max_tokens" && opts.schema) throw new HttpError(502, "The AI answer was cut off. Please try a shorter text.");
    return text;
  } catch (err) {
    if (err instanceof HttpError) throw err;
    if (err instanceof Anthropic.AuthenticationError) throw new HttpError(503, "The AI key configured on the server was rejected. Check ANTHROPIC_API_KEY.");
    if (err instanceof Anthropic.RateLimitError) throw new HttpError(429, "The AI is busy right now. Please wait a moment and try again.");
    if (err instanceof Anthropic.APIConnectionError) throw new HttpError(502, "Couldn't reach the AI service. Check the server's network connection.");
    if (err instanceof Anthropic.APIError) throw new HttpError(502, `The AI service returned an error (${err.status ?? "unknown"}).`);
    throw err;
  }
}

function parseJson<T>(text: string): T {
  try {
    return JSON.parse(text) as T;
  } catch {
    const m = text.match(/\{[\s\S]*\}/);
    if (m) return JSON.parse(m[0]) as T;
    throw new HttpError(502, "The AI answer could not be read. Please try again.");
  }
}

/* ------------------------------------------------------------------ */
/* Grounding: retrieve curated notes relevant to the learner's message */
/* ------------------------------------------------------------------ */

const tokenize = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-zäöüß0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2);

export function retrieveNotes(query: string, level: CefrLevel): string {
  const q = new Set(tokenize(query));
  const scored = GRAMMAR_TOPICS.map((t) => {
    const hay = tokenize([t.title, t.summary, ...t.keyPoints, ...t.examples.flat(), ...t.skills].join(" "));
    let score = 0;
    for (const w of hay) if (q.has(w)) score++;
    if (t.level === level) score += 0.5;
    return { t, score };
  })
    .filter((x) => x.score >= 1.5)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const words = [...q];
  const vocabHits = VOCAB.filter((v) => words.includes(v.de.toLowerCase())).slice(0, 6);

  const parts: string[] = [];
  for (const { t } of scored) {
    const lesson = ALL_LESSONS.find((l) => l.id === t.introducedIn);
    parts.push(
      `Topic: ${t.title} (${t.level})\n${t.summary}\n- ${t.keyPoints.join("\n- ")}\nExamples: ${t.examples.map(([de, en]) => `${de} (${en})`).join("; ")}${lesson ? `\nTaught in lesson: "${lesson.title}"` : ""}`,
    );
  }
  for (const v of vocabHits) {
    parts.push(`Dictionary: ${withArticle(v)}${v.plural ? `, plural ${v.plural}` : ""} – ${v.en}. Example: ${v.example} (${v.exampleEn})${v.forms ? `. Forms: ${v.forms}` : ""}`);
  }
  return parts.join("\n\n");
}

/* ------------------------------------------------------------------ */
/* Tutor                                                               */
/* ------------------------------------------------------------------ */

export interface TutorContext {
  name: string;
  level: CefrLevel;
  weakSkills: string[];
  recentMistakes: string[];
  lessonsCompleted: number;
}

export async function tutorReply(ctx: TutorContext, history: ChatTurn[]): Promise<string> {
  const last = history.filter((t) => t.role === "user").at(-1)?.content ?? "";
  const notes = retrieveNotes(last, ctx.level);
  const system = `You are the German tutor inside Wortwelt, a course for adult learners at CEFR A1–A2. Explanations are in English; German examples must be correct standard German.

Learner: ${ctx.name}. Current level: ${ctx.level}. Lessons completed: ${ctx.lessonsCompleted}.
Weak areas (from their answers): ${ctx.weakSkills.join(", ") || "none detected yet"}.
Recent mistakes: ${ctx.recentMistakes.join("; ") || "none recorded"}.

How to answer:
- Keep German examples at ${ctx.level} level: short sentences, common words. If something is beyond A2, say so and give the simple version.
- Be concise: usually under 180 words. Use short paragraphs or a few bullets, and bold the key form.
- When you correct German, show the corrected sentence and explain the rule in one or two sentences.
- When a noun appears, give its article. For new useful words, add a line at the very end in the form [[VOCAB: der Tisch | table]] (one per word, at most 4).
- If you are not sure about something (regional usage, rare exceptions), say so plainly instead of guessing.
- Ground answers in the course notes below when they are relevant; they reflect what the learner has been taught.
- Offer one short practice question at the end when it helps.

Course notes:
${notes || "(no matching notes)"}`;
  return callClaude({ system, messages: history.slice(-16), maxTokens: 3000, effort: "low" });
}

/* ------------------------------------------------------------------ */
/* Writing feedback                                                    */
/* ------------------------------------------------------------------ */

export interface WritingFeedback {
  correctedText: string;
  mistakes: { original: string; correction: string; explanation: string; category: string }[];
  strengths: string[];
  suggestions: string[];
  improvedVersion: string;
  levelComment: string;
}

const WRITING_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["correctedText", "mistakes", "strengths", "suggestions", "improvedVersion", "levelComment"],
  properties: {
    correctedText: { type: "string", description: "The learner's text with only the errors fixed, nothing else changed." },
    mistakes: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["original", "correction", "explanation", "category"],
        properties: {
          original: { type: "string" },
          correction: { type: "string" },
          explanation: { type: "string", description: "One or two sentences in English naming the rule." },
          category: { type: "string", enum: ["gender", "plural", "case", "conjugation", "word-order", "preposition", "vocabulary", "spelling", "construction"] },
        },
      },
    },
    strengths: { type: "array", items: { type: "string" } },
    suggestions: { type: "array", items: { type: "string" }, description: "Concrete ways to make the text more natural or complete." },
    improvedVersion: { type: "string", description: "A more natural version that stays at the learner's level." },
    levelComment: { type: "string", description: "One sentence on how well the text fits the task and level. Not an official grade." },
  },
} as const;

export async function writingFeedback(input: { level: CefrLevel; task: string; points: string[]; text: string }): Promise<WritingFeedback> {
  const system = `You correct short German texts written by adult learners at CEFR ${input.level}. Explanations are in English.
Rules:
- Fix real errors only (grammar, spelling, word choice). Do not rewrite style in correctedText.
- List every error once in "mistakes", quoting the smallest wrong phrase in "original".
- Keep "improvedVersion" at ${input.level} level; do not add B1+ grammar.
- Be encouraging but honest. Do not claim this is an official exam score.`;
  const user = `Task: ${input.task}\nContent points: ${input.points.join("; ")}\n\nLearner's text:\n"""\n${input.text}\n"""`;
  const raw = await callClaude({ system, messages: [{ role: "user", content: user }], maxTokens: 6000, effort: "medium", schema: WRITING_SCHEMA });
  return parseJson<WritingFeedback>(raw);
}

/* ------------------------------------------------------------------ */
/* Conversation partner                                                */
/* ------------------------------------------------------------------ */

export interface ConverseTurn {
  reply: string;
  translation: string;
  correction: { original: string; corrected: string; explanation: string } | null;
  hint: string;
  finished: boolean;
}

const CONVERSE_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["reply", "translation", "correction", "hint", "finished"],
  properties: {
    reply: { type: "string", description: "Your next line in German, in character." },
    translation: { type: "string", description: "English translation of reply." },
    correction: {
      anyOf: [
        { type: "null" },
        {
          type: "object",
          additionalProperties: false,
          required: ["original", "corrected", "explanation"],
          properties: { original: { type: "string" }, corrected: { type: "string" }, explanation: { type: "string" } },
        },
      ],
    },
    hint: { type: "string", description: "A short English hint or a German starter phrase for what the learner could say next." },
    finished: { type: "boolean", description: "True when the conversation goal has been reached and you have said goodbye." },
  },
} as const;

export interface ConverseSetup {
  level: CefrLevel;
  mode: "scenario" | "free" | "guided";
  role: string;
  situation: string;
  objective: string;
  vocab?: string[];
}

export async function converseTurn(setup: ConverseSetup, history: ChatTurn[]): Promise<ConverseTurn> {
  const system = `You are a conversation partner for an adult learner of German at CEFR ${setup.level}.
Role you play: ${setup.role}.
Situation: ${setup.situation}
Learner's goal: ${setup.objective}
${setup.vocab?.length ? `Useful words for this situation: ${setup.vocab.join(", ")}` : ""}
${setup.mode === "guided" ? "Guided mode: ask simple, clear questions one at a time and keep the learner on track." : setup.mode === "free" ? "Free mode: chat naturally about everyday topics the learner brings up." : "Scenario mode: stay in role and move the situation forward naturally."}

Rules:
- Speak only German in "reply", ${setup.level === "A1" ? "very short sentences (max 12 words), present tense, very common words" : "short sentences, present tense and Perfekt, common words"}. One or two sentences per turn, usually ending with a question.
- If the learner's last message has a real grammar or word error, fill "correction" with their phrase, the corrected phrase and a one-sentence English explanation; otherwise null. Ignore missing punctuation and capitalisation.
- If the learner writes in English, reply in simple German and put a German version of what they wanted to say in "hint".
- Set "finished" to true only when the goal is reached and you have closed the conversation politely.
- Never pretend to be human if asked; you are an AI practice partner.`;
  const messages: ChatTurn[] = history.length ? history : [{ role: "user", content: "(Start the conversation with your first line.)" }];
  const raw = await callClaude({ system, messages: messages.slice(-24), maxTokens: 2000, effort: "low", schema: CONVERSE_SCHEMA });
  return parseJson<ConverseTurn>(raw);
}

export interface ConversationFeedback {
  summary: string;
  strengths: string[];
  mistakes: { original: string; corrected: string; explanation: string }[];
  usefulPhrases: { de: string; en: string }[];
  goalReached: boolean;
  score: number;
}

const CONV_FEEDBACK_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["summary", "strengths", "mistakes", "usefulPhrases", "goalReached", "score"],
  properties: {
    summary: { type: "string" },
    strengths: { type: "array", items: { type: "string" } },
    mistakes: {
      type: "array",
      items: { type: "object", additionalProperties: false, required: ["original", "corrected", "explanation"], properties: { original: { type: "string" }, corrected: { type: "string" }, explanation: { type: "string" } } },
    },
    usefulPhrases: { type: "array", items: { type: "object", additionalProperties: false, required: ["de", "en"], properties: { de: { type: "string" }, en: { type: "string" } } } },
    goalReached: { type: "boolean" },
    score: { type: "number", description: "0 to 1: how well the learner communicated for their level." },
  },
} as const;

export async function conversationFeedback(setup: ConverseSetup, history: ChatTurn[]): Promise<ConversationFeedback> {
  const transcript = history.map((t) => `${t.role === "user" ? "Learner" : "Partner"}: ${t.content}`).join("\n");
  const system = `You review a practice conversation of a German learner at CEFR ${setup.level}. Goal of the conversation: ${setup.objective}. Write feedback in English, German phrases in German. Be specific and kind, and only list real errors the learner made (max 6). Suggest 3–5 useful phrases for next time at the learner's level.`;
  const raw = await callClaude({ system, messages: [{ role: "user", content: transcript }], maxTokens: 4000, effort: "medium", schema: CONV_FEEDBACK_SCHEMA });
  const fb = parseJson<ConversationFeedback>(raw);
  fb.score = Math.max(0, Math.min(1, Number(fb.score) || 0));
  return fb;
}

/* ------------------------------------------------------------------ */
/* Wort für Wort: word-by-word analysis of a learner's own sentence    */
/* ------------------------------------------------------------------ */

const nullable = (schema: Record<string, unknown>) => ({ anyOf: [{ type: "null" }, schema] });

const WFW_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["isGerman", "corrected", "tokens", "chunks", "natural", "grammar", "why", "end"],
  properties: {
    isGerman: { type: "boolean", description: "False if the input is not a German sentence." },
    corrected: nullable({ type: "string", description: "If the sentence has a grammar or spelling error, the corrected sentence. Analyse the corrected version." }),
    end: { type: "string", enum: [".", "?", "!"] },
    tokens: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["w", "en", "pos", "chunk", "lemma", "case", "gender", "plural", "verb", "prep", "adj", "note"],
        properties: {
          w: { type: "string", description: "The word exactly as written, without punctuation." },
          en: { type: "string", description: "Short English gloss for this word in this sentence." },
          pos: { type: "string", enum: ["pronoun", "verb", "noun", "article", "preposition", "adjective", "adverb", "conjunction", "possessive", "determiner", "particle", "number", "name"] },
          chunk: { type: "integer", description: "Index into chunks of the building block this word belongs to." },
          lemma: nullable({ type: "string", description: "Dictionary form." }),
          case: nullable({ type: "string", enum: ["nom", "akk", "dat", "gen"] }),
          gender: nullable({ type: "string", enum: ["m", "f", "n", "pl"] }),
          plural: nullable({ type: "string", description: "Plural of a noun." }),
          verb: nullable({
            type: "object",
            additionalProperties: false,
            required: ["infinitive", "person", "tense", "irregular"],
            properties: { infinitive: { type: "string" }, person: { type: "string" }, tense: { type: "string" }, irregular: nullable({ type: "string", description: "Irregularity worth knowing, if any." }) },
          }),
          prep: nullable({ type: "string", description: "For prepositions: which case it governs here and why." }),
          adj: nullable({
            type: "object",
            additionalProperties: false,
            required: ["base", "ending", "why"],
            properties: { base: { type: "string" }, ending: { type: "string" }, why: { type: "string" } },
          }),
          note: { type: "string", description: "One or two sentences: the word's grammatical role in this sentence and why it has this form." },
        },
      },
    },
    chunks: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["label", "kind"],
        properties: { label: { type: "string", description: "Short question label like 'Who?', 'Verb', 'When?', 'To whom? (dative)'" }, kind: { type: "string", enum: ["subject", "verb", "akk", "dat", "time", "place", "manner", "conj", "other"] } },
      },
    },
    natural: { type: "string", description: "Natural English translation." },
    grammar: { type: "array", items: { type: "string" }, description: "1-3 grammar points this sentence shows." },
    why: { type: "array", items: { type: "string" }, description: "1-3 explanations of why key words take their form." },
  },
} as const;

export interface WfwAnalysis {
  isGerman: boolean;
  corrected: string | null;
  end: "." | "?" | "!";
  tokens: { w: string; en: string; pos: string; chunk: number; lemma: string | null; case: string | null; gender: string | null; plural: string | null; verb: { infinitive: string; person: string; tense: string; irregular: string | null } | null; prep: string | null; adj: { base: string; ending: string; why: string } | null; note: string }[];
  chunks: { label: string; kind: string }[];
  natural: string;
  grammar: string[];
  why: string[];
}

export async function analyseSentence(level: CefrLevel, sentence: string): Promise<WfwAnalysis> {
  const system = `You annotate German sentences word by word for an adult learner at CEFR ${level}. All explanations are in plain English and short.
Rules:
- One token per word, in order, punctuation removed. Contractions (am, im, zum, zur, ins) stay one token; explain them in the note.
- Separable verb prefixes at the end of a clause are their own token with pos "particle" and lemma = the full verb.
- Give case and gender for articles, possessives, determiners, adjectives, nouns and pronouns wherever they apply; null otherwise.
- Group words into the sentence's building blocks (chunks): subject, verb parts, objects by case, time, place, manner, connectors.
- Be accurate. If you are unsure about something, say so in the note rather than guessing.
- Keep everything at ${level} level.`;
  const raw = await callClaude({ system, messages: [{ role: "user", content: sentence }], maxTokens: 6000, effort: "medium", schema: WFW_SCHEMA });
  const out = parseJson<WfwAnalysis>(raw);
  // keep chunk indexes in range
  out.tokens = out.tokens.map((t) => ({ ...t, chunk: Math.max(0, Math.min(out.chunks.length - 1, t.chunk)) }));
  return out;
}

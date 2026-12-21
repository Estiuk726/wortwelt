import { VOCAB_BY_ID, ARTICLE } from "@/content/vocab";
import type { CardView } from "@/lib/types";
import type { Gender, PartOfSpeech } from "@/content/types";

export interface WordView {
  id: string;
  de: string;
  gender?: Gender;
  plural?: string | null;
  en: string;
  pos: PartOfSpeech;
  example?: string;
  exampleEn?: string;
  forms?: string;
  custom: boolean;
  level?: string;
  topic?: string;
}

export function wordOf(c: Pick<CardView, "wordId" | "custom">): WordView | null {
  if (c.custom) return { id: c.wordId, de: c.custom.de, gender: c.custom.gender, plural: c.custom.plural, en: c.custom.en, pos: c.custom.gender ? "noun" : "other", example: c.custom.example, exampleEn: c.custom.exampleEn, custom: true };
  const v = VOCAB_BY_ID[c.wordId];
  if (!v) return null;
  return { id: v.id, de: v.de, gender: v.gender, plural: v.plural, en: v.en, pos: v.pos, example: v.example, exampleEn: v.exampleEn, forms: v.forms, custom: false, level: v.level, topic: v.topic };
}

export const spoken = (w: WordView) => (w.gender ? `${ARTICLE[w.gender]} ${w.de}` : w.de);

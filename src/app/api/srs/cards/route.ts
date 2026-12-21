import { z } from "zod";
import { addCard, addCustomWord, removeCard, updateCard } from "@/lib/server/learner";
import { HttpError } from "@/lib/server/auth";
import { authed, parseBody } from "@/lib/server/route";

const Custom = z.object({
  de: z.string().trim().min(1, "Enter the German word.").max(80),
  gender: z.enum(["m", "f", "n"]).optional(),
  plural: z.string().trim().max(80).nullable().optional(),
  en: z.string().trim().min(1, "Enter the meaning.").max(120),
  example: z.string().trim().max(300).optional(),
  exampleEn: z.string().trim().max(300).optional(),
});

const Post = z.object({ wordId: z.string().max(80).optional(), custom: Custom.optional(), source: z.string().max(30).default("manual") });

export const POST = authed(async (user, req) => {
  const b = await parseBody(req, Post);
  if (b.wordId) return { wordId: b.wordId, added: await addCard(user.id, b.wordId, b.source) };
  if (b.custom) return { wordId: await addCustomWord(user.id, b.custom, b.source), added: true };
  throw new HttpError(400, "Choose a word to add.");
});

const Patch = z.object({ wordId: z.string().max(80), note: z.string().max(500).nullable().optional(), custom: Custom.optional() });
export const PATCH = authed(async (user, req) => {
  const b = await parseBody(req, Patch);
  await updateCard(user.id, b.wordId, { note: b.note, custom: b.custom });
  return { ok: true };
});

const Del = z.object({ wordId: z.string().max(80) });
export const DELETE = authed(async (user, req) => {
  const b = await parseBody(req, Del);
  await removeCard(user.id, b.wordId);
  return { ok: true };
});

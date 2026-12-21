import { z } from "zod";
import { reviewCard } from "@/lib/server/learner";
import { authed, parseBody } from "@/lib/server/route";

const Body = z.object({ wordId: z.string().max(80), rating: z.enum(["again", "hard", "good", "easy"]), mode: z.string().max(30).default("flashcard") });

export const POST = authed(async (user, req) => {
  const b = await parseBody(req, Body);
  return await reviewCard(user.id, b.wordId, b.rating, b.mode);
});

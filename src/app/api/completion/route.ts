import { z } from "zod";
import { recordCompletion } from "@/lib/server/learner";
import { authed, parseBody } from "@/lib/server/route";
import { LISTENING_BY_ID, READING_BY_ID } from "@/content/immersion";
import { SCENARIO_BY_ID } from "@/content/scenarios";
import { EXAMS, PRONUNCIATION } from "@/content/extras";
import { HttpError } from "@/lib/server/auth";

const Body = z.object({
  kind: z.enum(["listening", "reading", "scenario", "exam", "pronunciation"]),
  ref: z.string().max(80),
  score: z.number().min(0).max(1).nullable().default(null),
});

export const POST = authed(async (user, req) => {
  const b = await parseBody(req, Body);
  const known =
    (b.kind === "listening" && LISTENING_BY_ID[b.ref]) ||
    (b.kind === "reading" && READING_BY_ID[b.ref]) ||
    (b.kind === "scenario" && SCENARIO_BY_ID[b.ref]) ||
    (b.kind === "exam" && EXAMS.some((e) => b.ref.startsWith(e.id))) ||
    (b.kind === "pronunciation" && PRONUNCIATION.some((p) => p.id === b.ref));
  if (!known) throw new HttpError(404, "Unknown item.");
  await recordCompletion(user.id, b.kind, b.ref, b.score);
  return { ok: true };
});

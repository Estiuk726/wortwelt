import { z } from "zod";
import { recordAttempt } from "@/lib/server/learner";
import { authed, parseBody } from "@/lib/server/route";

const Body = z.object({
  exerciseId: z.string().max(80),
  answer: z.unknown(),
  ms: z.number().int().min(0).max(3_600_000).optional(),
  source: z.string().max(40).default("practice"),
  selfGraded: z.boolean().optional(),
});

export const POST = authed(async (user, req) => await recordAttempt(user, await parseBody(req, Body)));

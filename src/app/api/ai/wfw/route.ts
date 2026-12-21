import { z } from "zod";
import { buildState } from "@/lib/server/learner";
import { analyseSentence } from "@/lib/server/ai";
import { authed, parseBody } from "@/lib/server/route";

/** AI replies can take a while; allow up to a minute on serverless hosts. */
export const maxDuration = 60;

const Body = z.object({ sentence: z.string().trim().min(2).max(240) });

export const POST = authed(async (user, req) => {
  const { sentence } = await parseBody(req, Body);
  return analyseSentence((await buildState(user)).profile.level, sentence);
});

import { z } from "zod";
import { bumpActivity } from "@/lib/server/learner";
import { authed, parseBody } from "@/lib/server/route";

// Heartbeat from the client while the learner is actively studying (visible tab + recent input).
const Body = z.object({ seconds: z.number().int().min(1).max(120) });

export const POST = authed(async (user, req) => {
  const { seconds } = await parseBody(req, Body);
  await bumpActivity(user.id, { seconds });
  return { ok: true };
});

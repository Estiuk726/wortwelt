import { z } from "zod";
import { db } from "@/lib/server/db";
import { HttpError } from "@/lib/server/auth";
import { buildState, recordCompletion } from "@/lib/server/learner";
import { conversationFeedback, type ChatTurn, type ConverseSetup } from "@/lib/server/ai";
import { authed, parseBody } from "@/lib/server/route";
import { setupFor } from "@/lib/server/conversation";

/** AI replies can take a while; allow up to a minute on serverless hosts. */
export const maxDuration = 60;

const Body = z.object({ conversationId: z.string().max(60) });

export const POST = authed(async (user, req) => {
  const { conversationId } = await parseBody(req, Body);
  const row = (await db().get("SELECT messages_json, kind, ref FROM conversations WHERE id = ? AND user_id = ?", conversationId, user.id)) as { messages_json: string; kind: string; ref: string } | undefined;
  if (!row || !row.kind.startsWith("converse-")) throw new HttpError(404, "Conversation not found.");
  const history = (JSON.parse(row.messages_json) as ChatTurn[]).map(({ role, content }) => ({ role, content }));
  if (history.filter((t) => t.role === "user").length < 2) throw new HttpError(400, "Have a slightly longer conversation first (at least two replies).");
  const mode = row.kind.replace("converse-", "") as ConverseSetup["mode"];
  const setup = setupFor(mode, row.ref, (await buildState(user)).profile.level);
  const fb = await conversationFeedback(setup, history);
  (await db().run("UPDATE conversations SET feedback_json = ?, score = ? WHERE id = ?", JSON.stringify(fb), fb.score, conversationId));
  await recordCompletion(user.id, "conversation", row.ref, fb.score);
  return fb;
});

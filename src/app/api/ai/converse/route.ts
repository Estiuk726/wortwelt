import crypto from "node:crypto";
import { z } from "zod";
import { db, nowIso } from "@/lib/server/db";
import { HttpError } from "@/lib/server/auth";
import { buildState } from "@/lib/server/learner";
import { converseTurn } from "@/lib/server/ai";
import { setupFor, type StoredTurn } from "@/lib/server/conversation";
import { authed, parseBody } from "@/lib/server/route";

/** AI replies can take a while; allow up to a minute on serverless hosts. */
export const maxDuration = 60;

const Body = z.object({
  conversationId: z.string().max(60).nullable().optional(),
  mode: z.enum(["scenario", "free", "guided"]).default("scenario"),
  ref: z.string().max(60),
  message: z.string().trim().max(1000).optional(),
});

export const POST = authed(async (user, req) => {
  const b = await parseBody(req, Body);
  const level = (await buildState(user)).profile.level;
  let history: StoredTurn[] = [];
  if (b.conversationId) {
    const row = (await db().get("SELECT messages_json, kind, ref FROM conversations WHERE id = ? AND user_id = ?", b.conversationId, user.id)) as { messages_json: string; kind: string; ref: string } | undefined;
    if (!row) throw new HttpError(404, "Conversation not found.");
    history = JSON.parse(row.messages_json);
  }
  if (b.message) history.push({ role: "user", content: b.message });
  else if (history.length) throw new HttpError(400, "Write a message first.");
  const setup = setupFor(b.mode, b.ref, level);
  const turn = await converseTurn(setup, history.map(({ role, content }) => ({ role, content })));
  if (turn.correction && history.at(-1)?.role === "user") history[history.length - 1].correction = turn.correction;
  history.push({ role: "assistant", content: turn.reply, translation: turn.translation, hint: turn.hint });
  const id = b.conversationId ?? crypto.randomUUID();
  if (b.conversationId) (await db().run("UPDATE conversations SET messages_json = ?, updated_at = ? WHERE id = ?", JSON.stringify(history), nowIso(), id));
  else (await db().run("INSERT INTO conversations (id, user_id, kind, ref, messages_json, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)", id, user.id, `converse-${b.mode}`, b.ref, JSON.stringify(history), nowIso(), nowIso()));
  return { conversationId: id, messages: history, finished: turn.finished };
});

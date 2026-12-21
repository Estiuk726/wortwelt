import crypto from "node:crypto";
import { z } from "zod";
import { db, nowIso } from "@/lib/server/db";
import { HttpError } from "@/lib/server/auth";
import { buildState } from "@/lib/server/learner";
import { tutorReply, type ChatTurn } from "@/lib/server/ai";
import { SKILL_LABEL, CATEGORY_LABEL } from "@/content/skills";
import { getExercise } from "@/content/registry";
import { authed, parseBody } from "@/lib/server/route";

/** AI replies can take a while; allow up to a minute on serverless hosts. */
export const maxDuration = 60;

const Body = z.object({ conversationId: z.string().max(60).nullable().optional(), message: z.string().trim().min(1).max(2000) });

async function loadConv(userId: string, id: string): Promise<ChatTurn[]> {
  const row = (await db().get("SELECT messages_json FROM conversations WHERE id = ? AND user_id = ? AND kind = 'tutor'", id, userId)) as { messages_json: string } | undefined;
  if (!row) throw new HttpError(404, "Conversation not found.");
  return JSON.parse(row.messages_json) as ChatTurn[];
}

export const POST = authed(async (user, req) => {
  const b = await parseBody(req, Body);
  const state = await buildState(user);
  const history: ChatTurn[] = b.conversationId ? await loadConv(user.id, b.conversationId) : [];
  history.push({ role: "user", content: b.message });
  const weak = Object.entries(state.skills)
    .filter(([, s]) => s && (s.level === "weak" || s.level === "learning") && s.attempts >= 3)
    .map(([k]) => SKILL_LABEL[k as keyof typeof SKILL_LABEL])
    .slice(0, 5);
  const recent = state.mistakes.open.slice(0, 5).map((m) => {
    const ex = getExercise(m.exerciseId);
    return `${m.category ? CATEGORY_LABEL[m.category] : "mistake"} in “${ex?.prompt ?? m.exerciseId}”`;
  });
  const reply = await tutorReply(
    { name: user.name, level: state.profile.level, weakSkills: weak, recentMistakes: recent, lessonsCompleted: state.totals.lessonsCompleted },
    history,
  );
  history.push({ role: "assistant", content: reply });
  const id = b.conversationId ?? crypto.randomUUID();
  if (b.conversationId) (await db().run("UPDATE conversations SET messages_json = ?, updated_at = ? WHERE id = ?", JSON.stringify(history), nowIso(), id));
  else (await db().run("INSERT INTO conversations (id, user_id, kind, ref, messages_json, created_at, updated_at) VALUES (?, ?, 'tutor', NULL, ?, ?, ?)", id, user.id, JSON.stringify(history), nowIso(), nowIso()));
  return { conversationId: id, reply };
});

export const GET = authed(async (user) => {
  const rows = (await db().all("SELECT id, messages_json, updated_at FROM conversations WHERE user_id = ? AND kind = 'tutor' ORDER BY updated_at DESC LIMIT 20", user.id)) as { id: string; messages_json: string; updated_at: string }[];
  return { conversations: rows.map((r) => ({ id: r.id, messages: JSON.parse(r.messages_json) as ChatTurn[], updatedAt: r.updated_at })) };
});

import { z } from "zod";
import { completeLesson, startLesson, toggleBookmark } from "@/lib/server/learner";
import { authed, parseBody } from "@/lib/server/route";

const Body = z.discriminatedUnion("action", [
  z.object({ action: z.literal("start"), lessonId: z.string().max(40) }),
  z.object({ action: z.literal("complete"), lessonId: z.string().max(40), score: z.number().min(0).max(1) }),
  z.object({ action: z.literal("bookmark"), lessonId: z.string().max(40) }),
]);

export const POST = authed(async (user, req) => {
  const b = await parseBody(req, Body);
  if (b.action === "start") return (await startLesson(user.id, b.lessonId), { ok: true });
  if (b.action === "bookmark") return (await toggleBookmark(user.id, b.lessonId), { ok: true });
  return await completeLesson(user.id, b.lessonId, b.score);
});

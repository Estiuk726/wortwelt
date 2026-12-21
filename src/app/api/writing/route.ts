import crypto from "node:crypto";
import { z } from "zod";
import { db, nowIso } from "@/lib/server/db";
import { HttpError } from "@/lib/server/auth";
import { bumpActivity } from "@/lib/server/learner";
import { aiConfigured, writingFeedback, type WritingFeedback } from "@/lib/server/ai";
import { WRITING_PROMPTS } from "@/content/extras";
import { wordCount } from "@/lib/answer";
import { authed, parseBody } from "@/lib/server/route";

const Body = z.object({ promptId: z.string().max(60), text: z.string().trim().min(1, "Write something first.").max(4000), wantAi: z.boolean().default(false) });

export const POST = authed(async (user, req) => {
  const b = await parseBody(req, Body);
  const prompt = WRITING_PROMPTS.find((p) => p.id === b.promptId);
  if (!prompt) throw new HttpError(404, "Unknown writing task.");
  const words = wordCount(b.text);
  const checks = [
    { label: `At least ${prompt.minWords} words (you wrote ${words})`, ok: words >= prompt.minWords },
    ...prompt.checks.map((c) => ({ label: c.label, ok: new RegExp(c.pattern, "i").test(b.text) })),
  ];
  let feedback: WritingFeedback | null = null;
  let aiError: string | null = null;
  if (b.wantAi) {
    if (!aiConfigured()) aiError = "AI feedback isn't configured on this server.";
    else {
      try {
        feedback = await writingFeedback({ level: prompt.level, task: prompt.task, points: prompt.points, text: b.text });
      } catch (e) {
        aiError = e instanceof HttpError ? e.message : "AI feedback failed. Your text was still saved.";
      }
    }
  }
  const id = crypto.randomUUID();
  (await db().run("INSERT INTO writing_submissions (id, user_id, prompt_id, text, checks_json, feedback_json, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)", id, user.id, prompt.id, b.text, JSON.stringify(checks), feedback ? JSON.stringify(feedback) : null, nowIso()));
  const earlierToday = (await db().get("SELECT COUNT(*) AS n FROM writing_submissions WHERE user_id = ? AND prompt_id = ? AND created_at > ?", user.id, prompt.id, new Date(Date.now() - 86400_000).toISOString())) as { n: number };
  await bumpActivity(user.id, { writing: 1, xp: earlierToday.n <= 1 && words >= prompt.minWords ? 5 : 0 });
  return { id, checks, feedback, aiError, words };
});

export const GET = authed(async (user) => {
  const rows = (await db().all("SELECT id, prompt_id, text, checks_json, feedback_json, created_at FROM writing_submissions WHERE user_id = ? ORDER BY created_at DESC LIMIT 100", user.id)) as {
    id: string; prompt_id: string; text: string; checks_json: string; feedback_json: string | null; created_at: string;
  }[];
  return { submissions: rows.map((r) => ({ id: r.id, promptId: r.prompt_id, text: r.text, checks: JSON.parse(r.checks_json), feedback: r.feedback_json ? JSON.parse(r.feedback_json) : null, createdAt: r.created_at })) };
});

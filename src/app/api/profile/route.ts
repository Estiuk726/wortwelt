import { z } from "zod";
import { db } from "@/lib/server/db";
import { destroySession, HttpError, verifyPassword } from "@/lib/server/auth";
import { LESSON_BY_ID, firstLessonOfLevel } from "@/content/curriculum";
import { authed, parseBody } from "@/lib/server/route";

const Patch = z.object({
  name: z.string().trim().min(1).max(60).optional(),
  level: z.enum(["A1", "A2"]).optional(),
  startLesson: z.string().max(40).nullable().optional(),
  dailyGoalMinutes: z.number().int().min(5).max(120).optional(),
  explanationLang: z.enum(["en"]).optional(),
  timezone: z.string().max(60).optional(),
  onboarded: z.boolean().optional(),
  ttsRate: z.number().min(0.5).max(1.3).optional(),
});

export const PATCH = authed(async (user, req) => {
  const b = await parseBody(req, Patch);
  const conn = db();
  if (b.name) (await conn.run("UPDATE users SET name = ? WHERE id = ?", b.name, user.id));
  const sets: string[] = [];
  const vals: unknown[] = [];
  const put = (col: string, v: unknown) => {
    sets.push(`${col} = ?`);
    vals.push(v);
  };
  if (b.level) {
    put("level", b.level);
    if (b.startLesson === undefined) put("start_lesson", firstLessonOfLevel(b.level));
  }
  if (b.startLesson !== undefined) {
    if (b.startLesson && !LESSON_BY_ID[b.startLesson]) throw new HttpError(400, "Unknown lesson.");
    put("start_lesson", b.startLesson);
  }
  if (b.dailyGoalMinutes) put("daily_goal_minutes", b.dailyGoalMinutes);
  if (b.explanationLang) put("explanation_lang", b.explanationLang);
  if (b.timezone) {
    try {
      new Intl.DateTimeFormat("en", { timeZone: b.timezone });
      put("timezone", b.timezone);
    } catch {
      throw new HttpError(400, "Unknown time zone.");
    }
  }
  if (b.onboarded !== undefined) put("onboarded", b.onboarded ? 1 : 0);
  if (b.ttsRate) put("tts_rate", b.ttsRate);
  if (sets.length) (await conn.run(`UPDATE profiles SET ${sets.join(", ")} WHERE user_id = ?`, ...vals, user.id));
  return { ok: true };
});

const Del = z.object({ password: z.string().max(200) });
export const DELETE = authed(async (user, req) => {
  const { password } = await parseBody(req, Del);
  const row = (await db().get("SELECT password_hash FROM users WHERE id = ?", user.id)) as { password_hash: string };
  if (!(await verifyPassword(password, row.password_hash))) throw new HttpError(401, "Password is incorrect.");
  await destroySession();
  (await db().run("DELETE FROM users WHERE id = ?", user.id));
  return { ok: true };
});

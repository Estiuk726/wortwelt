import { z } from "zod";
import { db } from "@/lib/server/db";
import { consumeResetToken, createSession, hashPassword, HttpError, rateLimit } from "@/lib/server/auth";
import { clientIp, open, parseBody } from "@/lib/server/route";

const Body = z.object({ token: z.string().min(10).max(200), password: z.string().min(8, "Use at least 8 characters for your password.").max(200) });

export const POST = open(async (req) => {
  rateLimit("reset:" + clientIp(req), 10);
  const b = await parseBody(req, Body);
  const userId = await consumeResetToken(b.token);
  if (!userId) throw new HttpError(400, "This reset link is invalid or has expired. Request a new one.");
  (await db().run("UPDATE users SET password_hash = ? WHERE id = ?", await hashPassword(b.password), userId));
  (await db().run("DELETE FROM sessions WHERE user_id = ?", userId));
  await createSession(userId);
  return { ok: true };
});

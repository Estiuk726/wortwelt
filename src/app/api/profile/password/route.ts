import { z } from "zod";
import { db } from "@/lib/server/db";
import { hashPassword, HttpError, verifyPassword } from "@/lib/server/auth";
import { authed, parseBody } from "@/lib/server/route";

const Body = z.object({ current: z.string().max(200), next: z.string().min(8, "Use at least 8 characters for your new password.").max(200) });

export const POST = authed(async (user, req) => {
  const b = await parseBody(req, Body);
  const row = (await db().get("SELECT password_hash FROM users WHERE id = ?", user.id)) as { password_hash: string };
  if (!(await verifyPassword(b.current, row.password_hash))) throw new HttpError(401, "Your current password is incorrect.");
  (await db().run("UPDATE users SET password_hash = ? WHERE id = ?", await hashPassword(b.next), user.id));
  return { ok: true };
});

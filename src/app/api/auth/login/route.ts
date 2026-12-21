import { z } from "zod";
import { db } from "@/lib/server/db";
import { createSession, HttpError, rateLimit, verifyPassword } from "@/lib/server/auth";
import { clientIp, open, parseBody } from "@/lib/server/route";

const Body = z.object({ email: z.string().trim().toLowerCase().max(200), password: z.string().max(200) });
// Compare against a dummy hash when the user doesn't exist so timing doesn't reveal accounts.
const DUMMY = "$2b$12$C6UzMDM.H6dfI/f/IKcEeO5u7yRk4bNYv5x6mJ6m4b6F0l4Ue1H1W";

export const POST = open(async (req) => {
  rateLimit("login:" + clientIp(req), 20);
  const b = await parseBody(req, Body);
  const row = (await db().get("SELECT id, password_hash FROM users WHERE email = ?", b.email)) as { id: string; password_hash: string } | undefined;
  const ok = await verifyPassword(b.password, row?.password_hash ?? DUMMY);
  if (!row || !ok) throw new HttpError(401, "That email and password don't match. Check both and try again.");
  await createSession(row.id);
  return { ok: true };
});

import { z } from "zod";
import { db } from "@/lib/server/db";
import { createResetToken, rateLimit } from "@/lib/server/auth";
import { mailConfigured, sendResetEmail } from "@/lib/server/mail";
import { clientIp, open, parseBody } from "@/lib/server/route";

const Body = z.object({ email: z.string().trim().toLowerCase().max(200) });

export const POST = open(async (req) => {
  rateLimit("forgot:" + clientIp(req), 5);
  const { email } = await parseBody(req, Body);
  const row = (await db().get("SELECT id FROM users WHERE email = ?", email)) as { id: string } | undefined;
  let delivery: "sent" | "logged" | "unconfigured" = mailConfigured() ? "sent" : process.env.NODE_ENV !== "production" ? "logged" : "unconfigured";
  if (row) {
    const token = await createResetToken(row.id);
    const base = process.env.APP_URL || new URL(req.url).origin;
    try {
      delivery = await sendResetEmail(email, `${base}/reset-password?token=${token}`);
    } catch (e) {
      console.error("[wortwelt] reset email failed", e);
    }
  }
  // Same response whether or not the account exists, so emails can't be enumerated.
  return { ok: true, delivery };
});

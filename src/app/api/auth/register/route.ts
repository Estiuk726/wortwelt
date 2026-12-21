import crypto from "node:crypto";
import { z } from "zod";
import { db, nowIso } from "@/lib/server/db";
import { createSession, hashPassword, HttpError, rateLimit } from "@/lib/server/auth";
import { clientIp, open, parseBody } from "@/lib/server/route";

const Body = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(60),
  email: z.string().trim().toLowerCase().email("Please enter a valid email address.").max(200),
  password: z.string().min(8, "Use at least 8 characters for your password.").max(200),
  timezone: z.string().max(60).optional(),
});

export const POST = open(async (req) => {
  rateLimit("register:" + clientIp(req), 10);
  const b = await parseBody(req, Body);
  const exists = (await db().get("SELECT 1 FROM users WHERE email = ?", b.email));
  if (exists) throw new HttpError(409, "An account with this email already exists. Log in instead.");
  const id = crypto.randomUUID();
  const hash = await hashPassword(b.password);
  let tz = "UTC";
  try {
    if (b.timezone) {
      new Intl.DateTimeFormat("en", { timeZone: b.timezone });
      tz = b.timezone;
    }
  } catch {}
  await db().tx(async (conn) => {
    (await conn.run("INSERT INTO users (id, email, password_hash, name, created_at) VALUES (?, ?, ?, ?, ?)", id, b.email, hash, b.name, nowIso()));
    (await conn.run("INSERT INTO profiles (user_id, timezone) VALUES (?, ?)", id, tz));
  });
  await createSession(id);
  return { ok: true };
});

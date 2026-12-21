import "server-only";
import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { db, nowIso } from "./db";

export const SESSION_COOKIE = "wortwelt_session";
const SESSION_DAYS = 30;

export interface SessionUser {
  id: string;
  email: string;
  name: string;
}

const sha256 = (s: string) => crypto.createHash("sha256").update(s).digest("hex");

export async function hashPassword(pw: string) {
  return bcrypt.hash(pw, 12);
}
export async function verifyPassword(pw: string, hash: string) {
  return bcrypt.compare(pw, hash);
}

export async function createSession(userId: string) {
  const token = crypto.randomBytes(32).toString("base64url");
  const expires = new Date(Date.now() + SESSION_DAYS * 86400_000);
  (await db().run("INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)", sha256(token), userId, expires.toISOString(), nowIso()));
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires,
  });
}

export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) (await db().run("DELETE FROM sessions WHERE token_hash = ?", sha256(token)));
  jar.delete(SESSION_COOKIE);
}

export async function currentUser(): Promise<SessionUser | null> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const row = (await db().get("SELECT u.id, u.email, u.name, s.expires_at FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ?", sha256(token))) as (SessionUser & { expires_at: string }) | undefined;
  if (!row) return null;
  if (new Date(row.expires_at).getTime() < Date.now()) {
    (await db().run("DELETE FROM sessions WHERE token_hash = ?", sha256(token)));
    return null;
  }
  return { id: row.id, email: row.email, name: row.name };
}

export async function requireUser(): Promise<SessionUser> {
  const u = await currentUser();
  if (!u) throw new HttpError(401, "Please log in again.");
  return u;
}

export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

/* Password reset tokens */
export async function createResetToken(userId: string): Promise<string> {
  const token = crypto.randomBytes(32).toString("base64url");
  (await db().run("INSERT INTO password_resets (token_hash, user_id, expires_at) VALUES (?, ?, ?)", sha256(token), userId, new Date(Date.now() + 3600_000).toISOString()));
  return token;
}

export async function consumeResetToken(token: string): Promise<string | null> {
  const row = (await db().get("SELECT user_id, expires_at, used FROM password_resets WHERE token_hash = ?", sha256(token))) as
    | { user_id: string; expires_at: string; used: number }
    | undefined;
  if (!row || row.used || new Date(row.expires_at).getTime() < Date.now()) return null;
  (await db().run("UPDATE password_resets SET used = 1 WHERE token_hash = ?", sha256(token)));
  return row.user_id;
}

/* Very small in-memory rate limiter for auth endpoints. */
const buckets = new Map<string, { count: number; reset: number }>();
export function rateLimit(key: string, max = 10, windowMs = 15 * 60_000) {
  const now = Date.now();
  const b = buckets.get(key);
  if (!b || b.reset < now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return;
  }
  b.count++;
  if (b.count > max) throw new HttpError(429, "Too many attempts. Please wait a few minutes and try again.");
}

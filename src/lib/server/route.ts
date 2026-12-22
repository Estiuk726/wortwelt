import "server-only";
import { NextResponse } from "next/server";
import { z } from "zod";
import { DB_UNAVAILABLE, isDbUnavailable } from "./db-errors";
import { HttpError, requireUser, type SessionUser } from "./auth";

/** Wraps a route handler: parses JSON with zod, maps errors to clean JSON responses. */
export function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

export function errorResponse(err: unknown) {
  if (err instanceof HttpError) return json({ error: err.message, ...(err.status === 503 ? { configured: false } : {}) }, err.status);
  if (err instanceof z.ZodError) return json({ error: err.issues[0]?.message ?? "Invalid input." }, 400);
  console.error(err);
  if (isDbUnavailable(err)) return json({ error: DB_UNAVAILABLE }, 503);
  return json({ error: "Something went wrong on the server. Please try again." }, 500);
}

export async function parseBody<T extends z.ZodType>(req: Request, schema: T): Promise<z.infer<T>> {
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    throw new HttpError(400, "Invalid request body.");
  }
  return schema.parse(raw);
}

/** Same-origin check for state-changing requests (defence in depth on top of SameSite cookies). */
export function assertSameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return;
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  try {
    if (new URL(origin).host !== host) throw new HttpError(403, "Cross-site request blocked.");
  } catch (e) {
    if (e instanceof HttpError) throw e;
    throw new HttpError(403, "Cross-site request blocked.");
  }
}

export function authed(fn: (user: SessionUser, req: Request) => Promise<unknown>) {
  return async (req: Request) => {
    try {
      if (req.method !== "GET") assertSameOrigin(req);
      const user = await requireUser();
      const out = await fn(user, req);
      return out instanceof Response ? out : json(out ?? { ok: true });
    } catch (err) {
      return errorResponse(err);
    }
  };
}

export function open(fn: (req: Request) => Promise<unknown>) {
  return async (req: Request) => {
    try {
      if (req.method !== "GET") assertSameOrigin(req);
      const out = await fn(req);
      return out instanceof Response ? out : json(out ?? { ok: true });
    } catch (err) {
      return errorResponse(err);
    }
  };
}

export const clientIp = (req: Request) => req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";

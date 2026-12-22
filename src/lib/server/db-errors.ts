/** Shown to learners when the database can't be reached. */
export const DB_UNAVAILABLE = "Wortwelt can't reach its database right now, so logging in and saving progress don't work. Nothing you saved is lost. Please try again later.";

const CODES = new Set([
  // Node network errors
  "ENOTFOUND", "EAI_AGAIN", "ECONNREFUSED", "ECONNRESET", "ETIMEDOUT", "EPIPE", "EHOSTUNREACH", "ENETUNREACH",
  // Postgres: server shutting down, crashed or starting up, too many connections, rejected login
  "57P01", "57P02", "57P03", "53300", "28P01", "28000",
]);

const parts = (err: unknown) => {
  const e = err as { code?: unknown; message?: unknown } | null | undefined;
  return { code: typeof e?.code === "string" ? e.code : "", message: typeof e?.message === "string" ? e.message : "" };
};

/** Supabase's pooler answers like this when the project is paused, or the address or user name is wrong. */
export const isUnknownTenant = (err: unknown) => /tenant(\/| or )user.*not found/i.test(parts(err).message);

/** True when the database can't be reached at all, as opposed to a query that failed. */
export function isDbUnavailable(err: unknown): boolean {
  const { code, message } = parts(err);
  if (CODES.has(code) || code.startsWith("08") || isUnknownTenant(err)) return true;
  // node-postgres reports these without a code.
  return /^(connection terminated|timeout exceeded when trying to connect|DATABASE_URL is not set)/i.test(message);
}

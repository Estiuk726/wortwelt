import { db, usingPostgres } from "@/lib/server/db";
import { isUnknownTenant } from "@/lib/server/db-errors";
import { json } from "@/lib/server/route";

export const dynamic = "force-dynamic";

/** Says whether the database answers, and if not, what kind of problem it is. Never echoes credentials. */
function explain(err: unknown): string {
  const e = err as { code?: string; message?: string };
  const msg = e?.message ?? "";
  if (e?.code === "ENOTFOUND" || e?.code === "EAI_AGAIN") return "The database address in DATABASE_URL does not exist. Check the host name.";
  if (isUnknownTenant(err)) return "Supabase's pooler does not recognise this project. Most often the Supabase project is paused: restore it in the Supabase dashboard. Otherwise copy the Transaction pooler host from Supabase's Connect dialog (aws-0 vs aws-1 matters) and check the user name.";
  if (/password authentication failed/i.test(msg) || e?.code === "28P01") return "The database rejected the password in DATABASE_URL.";
  if (/timeout|ETIMEDOUT|ECONNREFUSED/i.test(msg + (e?.code ?? ""))) return "The database did not answer in time. If you use Supabase, use the Transaction pooler address (port 6543), and check the project is not paused.";
  if (/DATABASE_URL is not set/.test(msg)) return "DATABASE_URL is not set on this deployment. Add it, then redeploy.";
  if (e?.code === "42501") return "The database user lacks permission for the Wortwelt tables.";
  return `Database error${e?.code ? ` ${e.code}` : ""}.`;
}

export async function GET() {
  const kind = usingPostgres() ? "postgres" : "sqlite";
  try {
    await db().get("SELECT 1 AS ok");
    return json({ ok: true, database: kind });
  } catch (err) {
    console.error(err);
    return json({ ok: false, database: kind, problem: explain(err) }, 503);
  }
}

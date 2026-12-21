import { db } from "@/lib/server/db";
import { authed } from "@/lib/server/route";

const TABLES = ["profiles", "lesson_progress", "attempts", "vocab_cards", "review_logs", "activity", "writing_submissions", "conversations", "achievements", "completions"];

export const GET = authed(async (user) => {
  const data: Record<string, unknown> = { user };
  for (const t of TABLES) data[t] = (await db().all(`SELECT * FROM ${t} WHERE user_id = ?`, user.id));
  return new Response(JSON.stringify(data, null, 2), {
    headers: { "Content-Type": "application/json", "Content-Disposition": 'attachment; filename="wortwelt-export.json"', "Cache-Control": "no-store" },
  });
});

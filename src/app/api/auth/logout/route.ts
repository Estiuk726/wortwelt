import { destroySession } from "@/lib/server/auth";
import { open } from "@/lib/server/route";

export const POST = open(async () => {
  await destroySession();
  return { ok: true };
});

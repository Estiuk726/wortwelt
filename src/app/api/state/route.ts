import { buildState } from "@/lib/server/learner";
import { authed } from "@/lib/server/route";

export const GET = authed(async (user) => await buildState(user));

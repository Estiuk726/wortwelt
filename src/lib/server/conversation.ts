import "server-only";
import { HttpError } from "./auth";
import type { ChatTurn, ConverseSetup } from "./ai";
import { FREE_TOPICS, SCENARIO_BY_ID } from "@/content/scenarios";
import type { CefrLevel } from "@/content/types";

export interface StoredTurn extends ChatTurn {
  translation?: string;
  correction?: { original: string; corrected: string; explanation: string } | null;
  hint?: string;
}

export function setupFor(mode: ConverseSetup["mode"], ref: string, level: CefrLevel): ConverseSetup {
  if (mode === "scenario") {
    const s = SCENARIO_BY_ID[ref];
    if (!s) throw new HttpError(404, "Unknown scenario.");
    return { mode, level: s.level, role: s.role, situation: s.situation, objective: s.objective, vocab: s.vocab.map(([de]) => de) };
  }
  const t = FREE_TOPICS.find((x) => x.id === ref);
  if (!t) throw new HttpError(404, "Unknown topic.");
  return { mode, level, role: "Lena, a friendly German speaker in her thirties", situation: t.situation, objective: t.objective };
}


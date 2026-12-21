import { z } from "zod";
import { PLACEMENT } from "@/content/extras";
import { checkAnswer } from "@/lib/answer";
import { savePlacement } from "@/lib/server/learner";
import { authed, parseBody } from "@/lib/server/route";
import type { PlacementResult } from "@/lib/types";
import type { SkillId } from "@/content/types";

const Body = z.object({ answers: z.record(z.string(), z.string().max(200)) });

export const POST = authed(async (user, req) => {
  const { answers } = await parseBody(req, Body);
  const bySkill = new Map<SkillId, { ok: number; n: number }>();
  let a1 = 0, a1n = 0, a2 = 0, a2n = 0;
  const results: { id: string; correct: boolean; expected: string; explain: string }[] = [];
  for (const q of PLACEMENT) {
    const given = answers[q.id];
    const correct = given !== undefined && checkAnswer(q.exercise, given).correct;
    if (q.level === "A1") { a1n++; if (correct) a1++; } else { a2n++; if (correct) a2++; }
    const s = bySkill.get(q.skill) ?? { ok: 0, n: 0 };
    s.n++; if (correct) s.ok++;
    bySkill.set(q.skill, s);
    results.push({ id: q.id, correct, expected: "answer" in q.exercise ? String(q.exercise.answer) : "", explain: q.exercise.explain });
  }
  const r1 = a1 / a1n, r2 = a2 / a2n;
  let estimated: PlacementResult["estimated"] = "A0";
  let startLesson = "a1-u1-l1";
  if (r1 >= 0.85 && r2 >= 0.75) { estimated = "A2"; startLesson = "a2-u7-l1"; }
  else if (r1 >= 0.85 && r2 >= 0.4) { estimated = "A2"; startLesson = "a2-u1-l1"; }
  else if (r1 >= 0.85) { estimated = "A1"; startLesson = "a2-u1-l1"; }
  else if (r1 >= 0.6) { estimated = "A1"; startLesson = "a1-u7-l1"; }
  else if (r1 >= 0.35) { estimated = "A1"; startLesson = "a1-u4-l1"; }
  const skills = [...bySkill.entries()];
  const result: PlacementResult = {
    a1: r1,
    a2: r2,
    estimated,
    strengths: skills.filter(([, s]) => s.ok === s.n && s.n > 0).map(([k]) => k),
    weaknesses: skills.filter(([, s]) => s.ok / s.n < 0.5).map(([k]) => k),
    startLesson,
    takenAt: new Date().toISOString(),
  };
  await savePlacement(user.id, result);
  return { result, results };
});

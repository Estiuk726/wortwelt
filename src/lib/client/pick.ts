import type { Exercise, SkillId } from "@/content/types";
import { ALL_LESSON_EXERCISES, LESSON_BY_ID } from "@/content/curriculum";
import { CLOZE } from "@/content/cloze";
import type { LearnerState } from "@/lib/types";

export function sample<T>(arr: T[], n: number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, n);
}

/** Exercises the learner has been taught: lessons up to their furthest completed one (or level start). */
export function taughtExercises(state: LearnerState): Exercise[] {
  const done = Object.entries(state.lessons).filter(([, l]) => l.status === "completed").map(([id]) => LESSON_BY_ID[id]?.order ?? -1);
  const start = state.profile.startLesson ? LESSON_BY_ID[state.profile.startLesson]?.order ?? 0 : 0;
  const maxOrder = Math.max(start, ...done, 2);
  return ALL_LESSON_EXERCISES.filter((e) => (LESSON_BY_ID[e.lessonId]?.order ?? 0) <= maxOrder && e.type !== "write");
}

/**
 * Adaptive mix: about half from weak skills, a quarter from open mistakes, the rest spaced
 * review of taught material. The curriculum stays the backbone; this only picks from taught content.
 */
export function smartMix(state: LearnerState, n = 12): Exercise[] {
  const pool = [...taughtExercises(state), ...CLOZE.filter((c) => c.level === state.profile.level || c.level === "A1")];
  const weak = (Object.entries(state.skills) as [SkillId, NonNullable<LearnerState["skills"][SkillId]>][])
    .filter(([, s]) => s.level === "weak" || s.level === "learning")
    .sort((a, b) => a[1].mastery - b[1].mastery)
    .slice(0, 3)
    .map(([k]) => k);
  const openIds = new Set(state.mistakes.open.map((m) => m.exerciseId));
  const fromWeak = sample(pool.filter((e) => weak.includes(e.skill) && !openIds.has(e.id)), Math.ceil(n / 2));
  const fromMistakes = sample(pool.filter((e) => openIds.has(e.id)), Math.ceil(n / 4));
  const used = new Set([...fromWeak, ...fromMistakes].map((e) => e.id));
  const rest = sample(pool.filter((e) => !used.has(e.id)), n - used.size);
  return sample([...fromWeak, ...fromMistakes, ...rest], n);
}

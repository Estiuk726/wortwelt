import type { Level, Lesson, Unit, CefrLevel, Exercise } from "../types";
import { A1_U1, A1_U2, A1_U3, A1_U4 } from "./a1-part1";
import { A1_U5, A1_U6, A1_U7, A1_U8 } from "./a1-part2";
import { A1_U9, A1_U10, A1_U11, A1_U12 } from "./a1-part3";
import { A2_U1, A2_U2, A2_U3, A2_U4, A2_U5, A2_U6 } from "./a2-part1";
import { A2_U7, A2_U8, A2_U9, A2_U10, A2_U11, A2_U12 } from "./a2-part2";

export const LEVELS: Level[] = [
  {
    id: "A1",
    title: "A1 · Beginner",
    description: "Understand and use everyday expressions and very basic phrases.",
    canDo: [
      "Introduce yourself and others",
      "Ask and answer simple personal questions",
      "Order food, shop and ask for directions",
      "Understand short, slow, clear texts and announcements",
    ],
    units: [A1_U1, A1_U2, A1_U3, A1_U4, A1_U5, A1_U6, A1_U7, A1_U8, A1_U9, A1_U10, A1_U11, A1_U12],
  },
  {
    id: "A2",
    title: "A2 · Elementary",
    description: "Communicate in simple, routine tasks and describe your background and needs.",
    canDo: [
      "Talk about past events and experiences",
      "Handle travel, health and work situations",
      "Give opinions with simple reasons",
      "Write personal and simple formal messages",
    ],
    units: [A2_U1, A2_U2, A2_U3, A2_U4, A2_U5, A2_U6, A2_U7, A2_U8, A2_U9, A2_U10, A2_U11, A2_U12],
  },
];

export const ALL_UNITS: Unit[] = LEVELS.flatMap((l) => l.units);
/** Lessons in curriculum order – this ordering is the backbone of recommendations. */
export const ALL_LESSONS: (Lesson & { unitId: string; level: CefrLevel; order: number })[] = ALL_UNITS.flatMap((u) =>
  u.lessons.map((l) => ({ ...l, unitId: u.id, level: u.level })),
).map((l, i) => ({ ...l, order: i }));

export const LESSON_BY_ID = Object.fromEntries(ALL_LESSONS.map((l) => [l.id, l]));
export const UNIT_BY_ID = Object.fromEntries(ALL_UNITS.map((u) => [u.id, u]));

export const ALL_LESSON_EXERCISES: (Exercise & { lessonId: string })[] = ALL_LESSONS.flatMap((l) =>
  [...l.practice, ...l.assessment].map((e) => ({ ...e, lessonId: l.id })),
);

export function firstLessonOfLevel(level: CefrLevel): string {
  return ALL_LESSONS.find((l) => l.level === level)!.id;
}

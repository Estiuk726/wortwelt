/* Content validator: run with `npm run validate-content`. Fails on structural errors. */
import { ALL_LESSONS, ALL_LESSON_EXERCISES, LEVELS } from "../src/content/curriculum";
import { VOCAB } from "../src/content/vocab";
import { EXTRA_EXERCISE_SOURCES } from "../src/content/registry";

const errors: string[] = [];
const ids = new Set<string>();
const all = [...ALL_LESSON_EXERCISES, ...EXTRA_EXERCISE_SOURCES()];
for (const e of all) {
  if (ids.has(e.id)) errors.push(`duplicate exercise id ${e.id}`);
  ids.add(e.id);
  if ((e.type === "choice" || e.type === "dialogue" || e.type === "read") && !e.options.includes(e.answer)) errors.push(`${e.id}: answer not in options`);
  if (e.type === "listen" && e.mode === "choice" && !e.options?.includes(e.answer)) errors.push(`${e.id}: listen answer not in options`);
  if (e.type === "choice" && new Set(e.options).size !== e.options.length) errors.push(`${e.id}: duplicate options`);
  if (e.type === "fill" && !e.sentence.includes("___")) errors.push(`${e.id}: fill without gap`);
  if (e.type === "dialogue" && !e.lines.some((l) => l.text.includes("___"))) errors.push(`${e.id}: dialogue without gap`);
  if (e.type === "match" && e.pairs.length < 2) errors.push(`${e.id}: match needs 2+ pairs`);
  if (!e.explain) errors.push(`${e.id}: missing explanation`);
}
for (const v of VOCAB) {
  if (v.pos === "noun" && v.gender && v.plural === undefined) errors.push(`vocab ${v.id}: noun without plural info`);
  if (!v.example || !v.exampleEn) errors.push(`vocab ${v.id}: missing example`);
}
for (const l of ALL_LESSONS) {
  if (l.objectives.length === 0) errors.push(`${l.id}: no objectives`);
  if (l.practice.length + l.assessment.length < 4) errors.push(`${l.id}: too few exercises`);
}
const counts = LEVELS.map((lv) => `${lv.id}: ${lv.units.length} units, ${lv.units.reduce((n, u) => n + u.lessons.length, 0)} lessons`);
console.log(counts.join(" | "), `| ${all.length} exercises | ${VOCAB.length} words`);
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("Content OK");

import { test } from "node:test";
import assert from "node:assert/strict";
import { checkAnswer, classifyArticle } from "../src/lib/answer";
import type { Exercise } from "../src/content/types";
import { getExercise } from "../src/content/registry";
import { ALL_LESSON_EXERCISES } from "../src/content/curriculum";

const fill: Exercise = { id: "t1", type: "fill", skill: "accusative", category: "case", prompt: "", explain: "", sentence: "Ich habe ___ Bruder.", answers: ["einen"] };

test("fill: exact and case-insensitive answers are accepted", () => {
  assert.equal(checkAnswer(fill, "einen").correct, true);
  assert.equal(checkAnswer(fill, "Einen").correct, true);
});

test("fill: a wrong article is classified as a case mistake", () => {
  const r = checkAnswer(fill, "ein");
  assert.equal(r.correct, false);
  assert.equal(r.category, "case");
});

test("classifyArticle separates gender from case errors", () => {
  assert.equal(classifyArticle("den", "dem"), "case"); // both masculine
  assert.equal(classifyArticle("die", "der"), "case"); // der could be fem. dative
  assert.equal(classifyArticle("das", "der"), "gender");
});

test("umlaut transliteration is accepted with a note", () => {
  const ex: Exercise = { id: "t2", type: "translate", skill: "vocabulary", category: "vocabulary", prompt: "", explain: "", source: "I am tired.", direction: "en-de", answers: ["Ich bin müde."] };
  const r = checkAnswer(ex, "ich bin muede");
  assert.equal(r.correct, true);
});

test("order: the exact token order is required", () => {
  const ex: Exercise = { id: "t3", type: "order", skill: "word-order", category: "word-order", prompt: "", explain: "", tokens: ["Heute", "gehe", "ich", "ins", "Kino."], translation: "" };
  assert.equal(checkAnswer(ex, ["Heute", "gehe", "ich", "ins", "Kino."]).correct, true);
  assert.equal(checkAnswer(ex, ["Heute", "ich", "gehe", "ins", "Kino."]).correct, false);
});

test("match: all pairs must be right", () => {
  const ex: Exercise = { id: "t4", type: "match", skill: "vocabulary", category: "vocabulary", prompt: "", explain: "", pairs: [["Hund", "dog"], ["Katze", "cat"]] };
  assert.equal(checkAnswer(ex, JSON.stringify([["Hund", "dog"], ["Katze", "cat"]])).correct, true);
  assert.equal(checkAnswer(ex, JSON.stringify([["Hund", "cat"], ["Katze", "dog"]])).correct, false);
});

test("every curriculum exercise accepts its own canonical answer", () => {
  let checked = 0;
  for (const ex of ALL_LESSON_EXERCISES) {
    let ans: unknown;
    switch (ex.type) {
      case "choice": case "dialogue": case "read": case "listen": case "article": ans = ex.answer; break;
      case "fill": case "conjugate": case "translate": case "errorfix": ans = ex.answers[0]; break;
      case "order": ans = ex.tokens; break;
      case "match": ans = JSON.stringify(ex.pairs); break;
      case "write": ans = ex.model; break;
    }
    const r = checkAnswer(ex, ans);
    assert.equal(r.correct, true, `${ex.id} rejects its own answer (${JSON.stringify(ans)})`);
    checked++;
  }
  assert.ok(checked > 500);
});

test("registry resolves generated vocabulary drills", () => {
  assert.ok(getExercise("vocab-art-tisch-m"));
});

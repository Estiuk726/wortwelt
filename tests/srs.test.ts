import { test } from "node:test";
import assert from "node:assert/strict";
import { newCard, review, statusOf, isDue } from "../src/lib/srs";

test("a new card is due immediately and has status new", () => {
  const c = newCard();
  assert.equal(statusOf(c), "new");
  assert.equal(isDue(c), true);
});

test("good answers push the due date out; again brings it back", () => {
  const t0 = new Date("2026-01-01T10:00:00Z");
  let c = review(newCard(t0), "good", t0);
  c = review(c, "good", new Date(c.due));
  const t1 = new Date(c.due);
  c = review(c, "good", t1);
  assert.ok(new Date(c.due).getTime() - t1.getTime() > 86400_000, "interval should exceed a day");
  const lapsed = review(c, "again", new Date(c.due));
  assert.ok(new Date(lapsed.due).getTime() - new Date(c.due).getTime() < 86400_000);
  assert.equal(lapsed.lapses, 1);
});

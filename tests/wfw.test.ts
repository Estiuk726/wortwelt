import { test } from "node:test";
import assert from "node:assert/strict";
import { WFW_SENTENCES, sentenceText } from "../src/content/wortfuerwort";

test("every Wort für Wort sentence is complete and consistent", () => {
  const ids = new Set<string>();
  for (const s of WFW_SENTENCES) {
    assert.ok(!ids.has(s.id), `duplicate id ${s.id}`);
    ids.add(s.id);
    assert.ok(s.tokens.length >= 3, s.id);
    assert.ok(s.natural && s.grammar.length && s.why.length, s.id);
    s.tokens.forEach((t, i) => {
      assert.ok(t.w && t.en && t.note, `${s.id} token ${i}`);
      assert.ok(t.chunk >= 0 && t.chunk < s.chunks.length, `${s.id} token ${t.w} chunk out of range`);
      if (t.pos === "verb") assert.ok(t.verb, `${s.id} ${t.w} verb details`);
      if (t.pos === "preposition") assert.ok(t.prep, `${s.id} ${t.w} preposition case`);
      if (t.pos === "adjective") assert.ok(t.adj, `${s.id} ${t.w} adjective ending`);
    });
    s.chunks.forEach((_, ci) => assert.ok(s.tokens.some((t) => t.chunk === ci), `${s.id} chunk ${ci} has no words`));
    // chunks appear in order through the sentence
    const order = s.tokens.map((t) => t.chunk);
    assert.deepEqual(order, [...order].sort((a, b) => a - b), `${s.id} chunks out of order`);
    assert.match(sentenceText(s), /^[A-ZÄÖÜ].*[.?!]$/);
  }
});

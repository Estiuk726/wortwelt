import { test } from "node:test";
import assert from "node:assert/strict";
import { isDbUnavailable, isUnknownTenant } from "../src/lib/server/db-errors";

const err = (message: string, code?: string) => Object.assign(new Error(message), code ? { code } : {});

test("a paused Supabase project counts as an unavailable database", () => {
  const paused = err("(ENOTFOUND) tenant/user wortwelt_app.abc not found", "XX000");
  assert.equal(isUnknownTenant(paused), true);
  assert.equal(isDbUnavailable(paused), true);
  assert.equal(isDbUnavailable(err("Tenant or user not found", "XX000")), true);
});

test("refused, dropped and timed-out connections count as unavailable", () => {
  assert.equal(isDbUnavailable(err("connect ECONNREFUSED", "ECONNREFUSED")), true);
  assert.equal(isDbUnavailable(err("terminating connection due to administrator command", "57P01")), true);
  assert.equal(isDbUnavailable(err("Connection terminated unexpectedly")), true);
  assert.equal(isDbUnavailable(err("timeout exceeded when trying to connect")), true);
});

test("ordinary failures do not", () => {
  assert.equal(isDbUnavailable(err("duplicate key value", "23505")), false);
  assert.equal(isDbUnavailable(err("internal error", "XX000")), false);
  assert.equal(isDbUnavailable(new TypeError("x is undefined")), false);
  assert.equal(isDbUnavailable(undefined), false);
});

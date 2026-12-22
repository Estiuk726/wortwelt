import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { Pool, PoolClient } from "pg";

/**
 * Storage, with two backends behind one small async API:
 * - PostgreSQL when DATABASE_URL is set (Supabase, Neon or any Postgres). Use this for hosting.
 * - SQLite through Node's built-in `node:sqlite` otherwise, so running locally needs no setup.
 *
 * Queries are written once with `?` placeholders and SQLite's `INSERT OR IGNORE`; the Postgres
 * path rewrites both. Timestamps are ISO strings in TEXT columns on both, so they compare as text.
 */
const SCHEMA = `
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS profiles (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  level TEXT NOT NULL DEFAULT 'A1',
  start_lesson TEXT,
  daily_goal_minutes INTEGER NOT NULL DEFAULT 15,
  explanation_lang TEXT NOT NULL DEFAULT 'en',
  timezone TEXT NOT NULL DEFAULT 'UTC',
  onboarded INTEGER NOT NULL DEFAULT 0,
  placement_json TEXT,
  xp INTEGER NOT NULL DEFAULT 0,
  tts_rate REAL NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS password_resets (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TEXT NOT NULL,
  used INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS lesson_progress (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id TEXT NOT NULL,
  status TEXT NOT NULL,
  best_score REAL NOT NULL DEFAULT 0,
  last_score REAL NOT NULL DEFAULT 0,
  attempts INTEGER NOT NULL DEFAULT 0,
  bookmarked INTEGER NOT NULL DEFAULT 0,
  completed_at TEXT,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (user_id, lesson_id)
);
CREATE TABLE IF NOT EXISTS attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  exercise_id TEXT NOT NULL,
  source TEXT NOT NULL,
  skill TEXT NOT NULL,
  category TEXT,
  correct INTEGER NOT NULL,
  self_graded INTEGER NOT NULL DEFAULT 0,
  answer TEXT,
  ms INTEGER,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS attempts_user ON attempts(user_id, created_at);
CREATE INDEX IF NOT EXISTS attempts_user_ex ON attempts(user_id, exercise_id);
CREATE TABLE IF NOT EXISTS vocab_cards (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  word_id TEXT NOT NULL,
  card_json TEXT NOT NULL,
  due TEXT NOT NULL,
  source TEXT NOT NULL,
  custom_json TEXT,
  note TEXT,
  added_at TEXT NOT NULL,
  PRIMARY KEY (user_id, word_id)
);
CREATE TABLE IF NOT EXISTS review_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  word_id TEXT NOT NULL,
  rating TEXT NOT NULL,
  mode TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS review_user ON review_logs(user_id, created_at);
CREATE TABLE IF NOT EXISTS activity (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  day TEXT NOT NULL,
  seconds INTEGER NOT NULL DEFAULT 0,
  xp INTEGER NOT NULL DEFAULT 0,
  lessons INTEGER NOT NULL DEFAULT 0,
  reviews INTEGER NOT NULL DEFAULT 0,
  exercises INTEGER NOT NULL DEFAULT 0,
  listening INTEGER NOT NULL DEFAULT 0,
  speaking INTEGER NOT NULL DEFAULT 0,
  writing INTEGER NOT NULL DEFAULT 0,
  goal_bonus INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, day)
);
CREATE TABLE IF NOT EXISTS writing_submissions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  prompt_id TEXT NOT NULL,
  text TEXT NOT NULL,
  checks_json TEXT NOT NULL,
  feedback_json TEXT,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS conversations (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  ref TEXT,
  messages_json TEXT NOT NULL,
  feedback_json TEXT,
  score REAL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS achievements (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  key TEXT NOT NULL,
  earned_at TEXT NOT NULL,
  PRIMARY KEY (user_id, key)
);
CREATE TABLE IF NOT EXISTS completions (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  ref TEXT NOT NULL,
  score REAL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS completions_user ON completions(user_id, kind);
`;

const PG_SCHEMA = `
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS profiles (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  level TEXT NOT NULL DEFAULT 'A1',
  start_lesson TEXT,
  daily_goal_minutes INTEGER NOT NULL DEFAULT 15,
  explanation_lang TEXT NOT NULL DEFAULT 'en',
  timezone TEXT NOT NULL DEFAULT 'UTC',
  onboarded INTEGER NOT NULL DEFAULT 0,
  placement_json TEXT,
  xp INTEGER NOT NULL DEFAULT 0,
  tts_rate DOUBLE PRECISION NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS password_resets (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TEXT NOT NULL,
  used INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS lesson_progress (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id TEXT NOT NULL,
  status TEXT NOT NULL,
  best_score DOUBLE PRECISION NOT NULL DEFAULT 0,
  last_score DOUBLE PRECISION NOT NULL DEFAULT 0,
  attempts INTEGER NOT NULL DEFAULT 0,
  bookmarked INTEGER NOT NULL DEFAULT 0,
  completed_at TEXT,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (user_id, lesson_id)
);
CREATE TABLE IF NOT EXISTS attempts (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  exercise_id TEXT NOT NULL,
  source TEXT NOT NULL,
  skill TEXT NOT NULL,
  category TEXT,
  correct INTEGER NOT NULL,
  self_graded INTEGER NOT NULL DEFAULT 0,
  answer TEXT,
  ms INTEGER,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS attempts_user ON attempts(user_id, created_at);
CREATE INDEX IF NOT EXISTS attempts_user_ex ON attempts(user_id, exercise_id);
CREATE TABLE IF NOT EXISTS vocab_cards (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  word_id TEXT NOT NULL,
  card_json TEXT NOT NULL,
  due TEXT NOT NULL,
  source TEXT NOT NULL,
  custom_json TEXT,
  note TEXT,
  added_at TEXT NOT NULL,
  PRIMARY KEY (user_id, word_id)
);
CREATE TABLE IF NOT EXISTS review_logs (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  word_id TEXT NOT NULL,
  rating TEXT NOT NULL,
  mode TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS review_user ON review_logs(user_id, created_at);
CREATE TABLE IF NOT EXISTS activity (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  day TEXT NOT NULL,
  seconds INTEGER NOT NULL DEFAULT 0,
  xp INTEGER NOT NULL DEFAULT 0,
  lessons INTEGER NOT NULL DEFAULT 0,
  reviews INTEGER NOT NULL DEFAULT 0,
  exercises INTEGER NOT NULL DEFAULT 0,
  listening INTEGER NOT NULL DEFAULT 0,
  speaking INTEGER NOT NULL DEFAULT 0,
  writing INTEGER NOT NULL DEFAULT 0,
  goal_bonus INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, day)
);
CREATE TABLE IF NOT EXISTS writing_submissions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  prompt_id TEXT NOT NULL,
  text TEXT NOT NULL,
  checks_json TEXT NOT NULL,
  feedback_json TEXT,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS conversations (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  ref TEXT,
  messages_json TEXT NOT NULL,
  feedback_json TEXT,
  score DOUBLE PRECISION,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS achievements (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  key TEXT NOT NULL,
  earned_at TEXT NOT NULL,
  PRIMARY KEY (user_id, key)
);
CREATE TABLE IF NOT EXISTS completions (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  ref TEXT NOT NULL,
  score DOUBLE PRECISION,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS completions_user ON completions(user_id, kind);
`;

type Params = unknown[];
export type Row = Record<string, unknown>;

export interface Db {
  get<T = Row>(sql: string, ...params: Params): Promise<T | undefined>;
  all<T = Row>(sql: string, ...params: Params): Promise<T[]>;
  run(sql: string, ...params: Params): Promise<{ changes: number }>;
  /** Runs fn inside a transaction. Use the Db passed to fn for every query in it. */
  tx<T>(fn: (t: Db) => Promise<T>): Promise<T>;
}

export const usingPostgres = () => !!process.env.DATABASE_URL;

/* ---------------- PostgreSQL ---------------- */

/** `?` placeholders to `$1, $2…`, and SQLite's INSERT OR IGNORE to ON CONFLICT DO NOTHING. */
export function toPg(sql: string): string {
  let i = 0;
  let out = sql.replace(/\?/g, () => "$" + ++i);
  if (/^\s*INSERT OR IGNORE INTO/i.test(out)) out = out.replace(/INSERT OR IGNORE INTO/i, "INSERT INTO") + " ON CONFLICT DO NOTHING";
  return out;
}

/** Booleans are stored as 0/1 on both backends. */
const pgArgs = (p: Params) => p.map((v) => (typeof v === "boolean" ? Number(v) : v === undefined ? null : v));

function pgDb(q: Pool | PoolClient, pool: Pool): Db {
  return {
    async get(sql, ...p) {
      const r = await q.query(toPg(sql), pgArgs(p));
      return r.rows[0] as never;
    },
    async all(sql, ...p) {
      const r = await q.query(toPg(sql), pgArgs(p));
      return r.rows as never;
    },
    async run(sql, ...p) {
      const r = await q.query(toPg(sql), pgArgs(p));
      return { changes: r.rowCount ?? 0 };
    },
    async tx(fn) {
      const client = await pool.connect();
      try {
        await client.query("BEGIN");
        const out = await fn(pgDb(client, pool));
        await client.query("COMMIT");
        return out;
      } catch (e) {
        await client.query("ROLLBACK").catch(() => {});
        throw e;
      } finally {
        client.release();
      }
    },
  };
}

async function openPostgres(): Promise<Db> {
  const pg = (await import("pg")).default;
  // COUNT(*) and BIGSERIAL come back as int8; numbers in this app stay far below 2^53.
  pg.types.setTypeParser(20, (v: string) => Number(v));
  pg.types.setTypeParser(1700, (v: string) => Number(v));
  const url = new URL(process.env.DATABASE_URL!);
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  const sslOff = process.env.DATABASE_SSL === "disable" || url.searchParams.get("sslmode") === "disable";
  // node-postgres reads sslmode from the URL more strictly than most hosts expect, so TLS is set here instead.
  url.searchParams.delete("sslmode");
  url.searchParams.delete("channel_binding");
  const pool = new pg.Pool({
    connectionString: url.toString(),
    ssl: local || sslOff ? false : { rejectUnauthorized: false },
    // Each serverless instance holds a few connections at most. Use your host's pooler URL in production.
    max: Number(process.env.DATABASE_POOL_MAX || 3),
    idleTimeoutMillis: 10_000,
    connectionTimeoutMillis: 10_000,
  });
  // An idle connection can be dropped at any time (restart, pause). The pool replaces it; without a listener it is an uncaught exception.
  pool.on("error", (e) => console.error("[wortwelt] idle database connection lost:", e.message));
  const d = pgDb(pool, pool);
  const ready = await d.get<{ t: string | null }>("SELECT to_regclass('completions') AS t");
  if (!ready?.t) {
    // Several cold starts can arrive at once; a transaction-scoped lock lets exactly one create the tables.
    await d.tx(async (t) => {
      await t.run("SELECT pg_advisory_xact_lock(727274)");
      for (const stmt of PG_SCHEMA.split(";").map((x) => x.trim()).filter(Boolean)) await t.run(stmt);
    });
  }
  return d;
}

/* ---------------- SQLite (local, zero setup) ---------------- */

async function openSqlite(): Promise<Db> {
  if (process.env.VERCEL) throw new Error("DATABASE_URL is not set. On Vercel, add your Supabase connection string as DATABASE_URL under Project Settings > Environment Variables, then redeploy.");
  const { DatabaseSync } = await import("node:sqlite");
  const file = process.env.DATABASE_PATH || path.join(/* turbopackIgnore: true */ process.cwd(), "data", "wortwelt.db");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  // Carry over a database from before the rename to Wortwelt.
  const legacy = path.join(path.dirname(file), "satzbau.db");
  if (path.basename(file) === "wortwelt.db" && !fs.existsSync(file) && fs.existsSync(legacy)) {
    for (const ext of ["", "-wal", "-shm"]) if (fs.existsSync(/* turbopackIgnore: true */ legacy + ext)) fs.renameSync(/* turbopackIgnore: true */ legacy + ext, file + ext);
  }
  const conn = new DatabaseSync(file);
  conn.exec("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;");
  conn.exec(SCHEMA);
  type Stmt = ReturnType<typeof conn.prepare>;
  type In = Parameters<Stmt["run"]>;
  const cache = new Map<string, Stmt>();
  const st = (sql: string) => {
    let s = cache.get(sql);
    if (!s) cache.set(sql, (s = conn.prepare(sql)));
    return s;
  };
  const args = (p: Params) => p.map((v) => (typeof v === "boolean" ? Number(v) : v === undefined ? null : v)) as unknown as In;
  // Transactions are queued so one never interleaves with another on the single connection.
  let chain: Promise<unknown> = Promise.resolve();
  let inTx = false;
  const d: Db = {
    async get(sql, ...p) {
      const r = st(sql).get(...args(p));
      return (r === undefined ? undefined : { ...r }) as never;
    },
    async all(sql, ...p) {
      return st(sql)
        .all(...args(p))
        .map((r) => ({ ...r })) as never;
    },
    async run(sql, ...p) {
      const r = st(sql).run(...args(p));
      return { changes: Number(r.changes) };
    },
    tx(fn) {
      if (inTx) return fn(d);
      const next = chain.then(async () => {
        inTx = true;
        conn.exec("BEGIN");
        try {
          const out = await fn(d);
          conn.exec("COMMIT");
          return out;
        } catch (e) {
          conn.exec("ROLLBACK");
          throw e;
        } finally {
          inTx = false;
        }
      });
      chain = next.catch(() => {});
      return next;
    },
  };
  return d;
}

/* ---------------- Shared handle ---------------- */

declare global {
  // eslint-disable-next-line no-var
  var __wortweltDb: Promise<Db> | undefined;
}

function handle(): Promise<Db> {
  if (!globalThis.__wortweltDb) {
    globalThis.__wortweltDb = (usingPostgres() ? openPostgres() : openSqlite()).catch((e) => {
      globalThis.__wortweltDb = undefined;
      throw e;
    });
  }
  return globalThis.__wortweltDb;
}

/** The database. Every method is async: `await db().get(sql, ...params)`. */
export function db(): Db {
  return {
    get: async (sql, ...p) => (await handle()).get(sql, ...p),
    all: async (sql, ...p) => (await handle()).all(sql, ...p),
    run: async (sql, ...p) => (await handle()).run(sql, ...p),
    tx: async (fn) => (await handle()).tx(fn),
  };
}

export const nowIso = () => new Date().toISOString();

# Architecture

## Stack

Next.js (App Router) with React and TypeScript, Tailwind CSS v4, Lucide icons, Framer Motion. Data in SQLite through Node's built-in `node:sqlite` module (no native add-on, so nothing to compile on install). Spaced repetition with `ts-fsrs`. Validation with `zod`. AI through `@anthropic-ai/sdk`, server side only.

## Layout

```
src/
  app/
    (auth)/            login, register, forgot/reset password
    welcome/           onboarding and placement test
    (app)/             signed-in app: home, learn, practice, vocabulary, immersion, tutor, progress, settings
    api/               JSON routes (auth, state, attempt, lesson, srs, activity, writing, ai, ...)
  components/          UI kit, German-specific components, exercise engine, shell,
                       wortel.tsx (mascot), illustrations.tsx (unit and activity vignettes), moments.tsx
  content/             all course content as typed TypeScript data
  lib/
    answer.ts          answer checking shared by client and server
    srs.ts             FSRS wrapper
    server/            db, auth, learner model, AI, mail, route helpers (server-only)
    client/            fetch helper, speech, exercise picking
scripts/validate-content.ts
tests/
```

## Data flow

The server is the source of truth. Every answer is posted to `/api/attempt`, which re-checks it with the same `checkAnswer` used in the browser, stores it with the response time and mistake pattern, and updates mastery. `/api/state` builds the learner state (progress, due cards, skills, weaknesses, streak, achievements) from those rows, so nothing on screen is invented. Time spent comes from a heartbeat that only counts when the tab is visible and the learner has interacted in the last minute.

## Content

Course content lives in `src/content/` as typed data (`types.ts` defines the shapes). Lessons are in `curriculum/a1-part*.ts` and `a2-part*.ts`, vocabulary in `vocab-data.ts`, grammar topics in `grammar.ts`, readings/listening in `immersion.ts`, scenarios in `scenarios.ts`. To add a level (B1), add its units to `curriculum/index.ts` and its level code to `types.ts`. Run `npm run validate-content` and `npm test` after any change; the tests submit every exercise's canonical answer to make sure it's accepted.

Explanations are English only today. Text fields are plain strings, so adding another explanation language means adding parallel fields or a translation table and enabling the option in Settings.

## Database

Tables: users, profiles, sessions, password_resets, lesson_progress, attempts, vocab_cards, review_logs, activity, writing_submissions, conversations, achievements, completions. The schema in `src/lib/server/db.ts` sticks to portable SQL types (TEXT, INTEGER, REAL; ISO timestamps as TEXT).

Storage has two backends behind one async API in `src/lib/server/db.ts` (`await db().get/all/run(sql, ...params)` and `db().tx(async (t) => ...)`). With `DATABASE_URL` set it uses PostgreSQL through `pg` (pooled, TLS on for remote hosts, schema created on first start under an advisory lock so concurrent serverless cold starts don't race). Without it, it uses `node:sqlite` locally. Queries are written once with `?` placeholders and `INSERT OR IGNORE`; `toPg()` rewrites both for Postgres, so keep new SQL to the portable subset (no SQLite-only functions; qualify columns in `ON CONFLICT ... DO UPDATE`). The auth rate limiter is in memory per instance; move it to the database or Redis if abuse becomes a problem.

## AI integration

`src/lib/server/ai.ts` is the only place that talks to Claude. It grounds the tutor in course notes retrieved by keyword match, asks for JSON output with a schema for writing feedback and conversation turns, handles refusals and API errors, and maps them to friendly messages. If `ANTHROPIC_API_KEY` is missing, `aiConfigured()` returns false and every AI route answers 503 with a clear message; the UI shows a "not configured" state instead of pretending.

## Design system

Tokens live in `src/app/globals.css` (`:root` and `.dark`). The concept is a German exercise book (Heft): the body is squared paper (`--grid`), the main column has a red margin line (`--margin`), brand is graphite, accent is the teacher's red pen, butter is highlighter yellow (primary action, sidebar, `.marker`). Grammar colours follow classroom convention (der blue, die red, das green, plural orange) plus the four cases, each with a soft variant. Jost carries the interface (`.display` and `.serif` are heavy Jost); `.de` sets German in Literata. `.sheet` is a plain bordered page, `.struck` is a red-pen strike-through. Illustrations draw with the `--fox-*` variables so they follow the theme.

Wortel is one SVG character built from shared parts; a pose only changes arms, eyes, mouth, tilt and a prop, which keeps every pose consistent. To add a pose, add an entry to `POSES` and, if needed, a prop component. Unit vignettes are mapped in `UNIT_ART` in `illustrations.tsx`; a new unit needs an entry there.

## Wort für Wort

Annotated sentences are data in `src/content/wortfuerwort.ts` and are checked by `tests/wfw.test.ts` (every token has a gloss and note, verbs have person and tense, prepositions name their case, chunks are in order). AI analysis of the learner's own sentences goes through `/api/ai/wfw`, which asks Claude for the same shape with a JSON schema.

## Speech

Text-to-speech uses the browser's Web Speech API with a German voice when one is installed. Speech recognition uses the browser's recognizer where it exists (Chrome, Edge, Safari); elsewhere speaking exercises run in text mode. The pronunciation lab records and plays back the learner's voice for self-comparison and does not claim to score pronunciation.

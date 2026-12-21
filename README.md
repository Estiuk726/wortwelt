# Wortwelt: German from A1 to A2

A complete web app for learning German from zero to CEFR A2, with Wortel the fox as your companion. It has a structured course, grammar tools, spaced-repetition vocabulary, immersion (reading, listening, speaking, writing, real-life scenarios), an optional AI tutor, and progress tracking built only from what the learner actually did.

Wortwelt is an independent practice tool. It is not affiliated with the Goethe-Institut or any exam board, and its exam-style tasks are original practice material, not official papers.

## Quick start

Requirements: Node.js 22.13 or newer (Node 24 LTS recommended; Node 26 works too). Nothing needs to be compiled: the database uses Node's built-in SQLite module, so you don't need Python, Visual Studio or other build tools on any operating system.

```bash
npm install
cp .env.example .env.local     # optional: fill in what you need
npm run dev                    # http://localhost:3000
```

### Windows

Use the same commands in PowerShell or Command Prompt. Two things that commonly trip people up:

- **"running scripts is disabled on this system"** when you type `npm`: PowerShell's execution policy is blocking `npm.ps1`. Either type `npm.cmd` instead of `npm` (for example `npm.cmd install`, `npm.cmd run dev`), use Command Prompt, or allow local scripts once for your user with `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.
- **Copying the env file:** in PowerShell use `Copy-Item .env.example .env.local`; in Command Prompt use `copy .env.example .env.local`.

If you installed an earlier copy (when the app was called Satzbau) that used `better-sqlite3` and `npm install` failed, delete the `node_modules` folder and `package-lock.json` and run `npm install` again.

On Node 22 and 23 you may see an "ExperimentalWarning: SQLite is an experimental feature" line when the server starts. It's harmless.

Production:

```bash
npm run build
npm run start                  # serves on port 3000; use -p to change
```

Locally, the SQLite database is created automatically at `DATABASE_PATH` (default `./data/wortwelt.db`) on first request. Back up that one file to back up all users. When `DATABASE_URL` is set, everything is stored in PostgreSQL instead, and the tables are created on first start.

## Put it on the internet for free

`vercel.json` runs the server functions in Frankfurt (`fra1`), next to a Supabase database in eu-central-1. If your database is in another region, change it to the nearest Vercel region.

This puts Wortwelt online at an address like `https://wortwelt-yourname.vercel.app` that you can open from any phone or computer. It uses three free services:

- **GitHub** keeps a copy of the code.
- **Supabase** runs the database (a free PostgreSQL database).
- **Vercel** runs the app itself and gives you the web address.

You need no credit card for any of them. It takes about 20 minutes the first time. You don't need the command line for any of it.

Your local copy keeps working exactly as before. The online version starts with an empty database, so you'll create a new account there.

### Step 1: Put the code on GitHub

If the code is already in a GitHub repository of yours, skip to Step 2.

1. Unzip `wortwelt.zip` somewhere easy to find, like your Desktop. If you've run the app locally, that folder may also contain `node_modules`, `.next` and `data`. Never upload those three.
2. Go to [github.com](https://github.com) and sign in, or create an account.
3. Click the **+** in the top-right corner, then **New repository**.
4. Name it `wortwelt`. Choose **Private** if you don't want others to see the code. Leave everything else as it is and click **Create repository**.
5. On the next page, click the **uploading an existing file** link.
6. Open the unzipped `wortwelt` folder in File Explorer. Select **everything except the `src` folder** (and except `node_modules`, `.next` and `data` if they're there). Drag it all onto the GitHub page. Wait until every file is listed, then click **Commit changes**.

GitHub accepts at most 100 files per upload, and `src` has more than that. So it goes up in two parts:

7. Back on the repository page, click **Add file**, then **Create new file**. Type `src/README.md` as the name. Typing the `/` makes a folder called `src`. Write `source code` in the big box and click **Commit changes**.
8. You're now looking at the new file. Click **src** in the path at the top of the page to go into the `src` folder.
9. Click **Add file**, then **Upload files**. In File Explorer, open your `src` folder and drag the **`app`** folder onto the page. Wait for the list to finish, then click **Commit changes**.
10. Make sure you're still inside `src` on GitHub. Click **Add file**, then **Upload files** again. This time drag the **`components`**, **`content`** and **`lib`** folders together, then click **Commit changes**.

To check it worked, open the repository's main page. You should see `src`, `docs`, `scripts`, `tests`, `package.json` and the other files. Inside `src` there should be `app`, `components`, `content` and `lib`.

If the browser upload gives you trouble, [GitHub Desktop](https://desktop.github.com) is a free app that uploads a whole folder in one go.

### Step 2: Create the database on Supabase

1. Go to [supabase.com](https://supabase.com), click **Start your project** and sign in with GitHub.
2. Click **New project**. Name it `wortwelt`. For the **database password**, use only letters and numbers (no symbols), at least 16 characters long. **Write the password down**, because you'll need it in a minute. Choose the region closest to you, keep the free plan, and click **Create new project**.
3. Wait a minute or two while it says the project is being set up.
4. Click the **Connect** button at the top of the project page.
5. Under **Connection string**, pick the **Transaction pooler** option. Don't use "Direct connection", because Vercel can't reach it. Copy the text. It looks like this:
   `postgresql://postgres.abcdefgh:[YOUR-PASSWORD]@aws-0-eu-central-1.pooler.supabase.com:6543/postgres`
6. Paste it into Notepad and replace `[YOUR-PASSWORD]`, including the square brackets, with the password from step 2. This full line is your **DATABASE_URL**. Keep it private, because anyone who has it can read and change your database.

You don't need to create any tables. Wortwelt creates them the first time it runs.

**Using Neon instead of Supabase.** Any PostgreSQL database works. [Neon](https://neon.tech) is also free, and it's a good choice if your Supabase plan is full. Sign up, create a project in the region **AWS US East (N. Virginia)**, which is close to Vercel's default region, and click **Connect**. Turn on **Connection pooling** and copy the connection string. That string is your `DATABASE_URL`. Neon doesn't pause your project the way Supabase does; an idle database just takes a second to wake up.

### Step 3: Put the app online with Vercel

1. Go to [vercel.com](https://vercel.com), click **Sign Up**, choose the free **Hobby** plan and **Continue with GitHub**.
2. Click **Add New…**, then **Project**. Find `wortwelt` in the list and click **Import**. If it isn't listed, click **Adjust GitHub App Permissions**, allow access to the `wortwelt` repository, and come back.
3. Vercel recognises the project as Next.js on its own. Leave the build settings as they are.
4. Open **Environment Variables** and add this one:
   - Key: `DATABASE_URL`. Value: the full line from Step 2.
5. Click **Deploy** and wait two or three minutes. When it's done, click the preview picture or **Continue to Dashboard**, then **Visit**. Your address is shown under **Domains**, for example `wortwelt-yourname.vercel.app`.
6. Create your account on the live site. That's it: it's online.

One more setting is worth adding. In Vercel, open your project, then **Settings**, then **Environment Variables**. Add `APP_URL` with your address, for example `https://wortwelt-yourname.vercel.app`. Then go to **Deployments**, click the **⋯** next to the newest one and choose **Redeploy**. Password-reset emails use this address. Reset emails also need `SMTP_URL` and `MAIL_FROM` (see Configuration). Without them, the site tells the user that email isn't set up.

### Optional: AI features

The AI tutor, the AI conversation partner, AI writing correction and the AI part of Wort für Wort need `ANTHROPIC_API_KEY`. **That key is not free**: Anthropic bills for each use. Everything else works without it. To add it later, put it in Vercel's Environment Variables the same way, then redeploy.

### Updating the live site

Change the files on GitHub: open the file and click the pencil icon, or use **Add file**, then **Upload files** to replace files. Vercel notices each change and redeploys by itself within a couple of minutes.

### Limits of the free plans

- **Supabase** pauses a free project after about a week with no visits. The site then shows an error until you open the Supabase dashboard and click **Restore project**. Visiting the site now and then is enough to keep it awake. The free database holds 500 MB, which is plenty for a personal course.
- **Vercel** Hobby is free for personal, non-commercial use.

### If something goes wrong

In Vercel, open your project, then **Logs**, to see the error message.

| Message in the logs | What it means |
|---|---|
| `DATABASE_URL is not set` | The variable is missing or misspelled. Add it under Settings, then Environment Variables, and redeploy. |
| `password authentication failed` | The password in `DATABASE_URL` is wrong, or `[YOUR-PASSWORD]` is still in it. |
| `ENOTFOUND`, `ETIMEDOUT` or `connect` errors | You copied the Direct connection. Use the **Transaction pooler** string (port `6543`). |
| `Tenant or user not found` | The `postgres.xxxx` user part of the string was changed. Copy the string again from Supabase. |

You can also use the Supabase database from your own computer. Put `DATABASE_URL=...` in `.env.local` and run `npm.cmd run dev`. Without `DATABASE_URL`, the app uses the local SQLite file as before.

## Configuration

Everything works without any keys. These settings unlock optional features:

| Variable | Needed for | Without it |
|---|---|---|
| `ANTHROPIC_API_KEY` | AI Tutor, AI conversation partner, free replies in scenarios, AI writing correction, and Wort für Wort analysis of your own sentences | Those screens say "not configured". The tutor falls back to searching the course notes, and writing gets rule-based self-checks. |
| `ANTHROPIC_MODEL` | Choosing the Claude model (default `claude-opus-5-5`) | Uses the default. |
| `SMTP_URL`, `MAIL_FROM` | Sending password-reset emails | In development the reset link is printed to the server log. In production no email is sent and the user is told that email isn't set up. |
| `APP_URL` | Building the link in reset emails | Defaults to `http://localhost:3000`. |
| `DATABASE_URL` | Using PostgreSQL instead of the local file (needed for hosting, see above) | The app uses the local SQLite file. |
| `DATABASE_PATH` | Where the local SQLite file lives, when `DATABASE_URL` isn't set | `./data/wortwelt.db` |

Get an Anthropic API key from the Claude Console (console.anthropic.com). The key is only ever read on the server; no key or AI call reaches the browser. AI requests use the Messages API with structured JSON output and server-side refusal fallbacks (`server-side-fallback-2026-07-01`, `fallbacks: "default"`), so if Claude declines a request a fallback model answers instead. Remove that option in `src/lib/server/ai.ts` if you don't want it.

Settings → Services shows the learner which optional features are active.

## Upgrading from Satzbau

The app was renamed from Satzbau to Wortwelt. If you used the earlier version, your data carries over: on first start, a `satzbau.db` next to the new `wortwelt.db` location is renamed automatically. If your `.env.local` still says `DATABASE_PATH=./data/satzbau.db`, that keeps working too. You'll need to log in once more because the session cookie was renamed.

## What's in it

- **Design:** a German school exercise book. Squared paper with a red margin line, highlighter yellow for the main action and the sidebar, red pen for corrections, units shown as yellow (A1) and blue (A2) booklets. Jost (a Futura revival) for the interface, Literata for German text. Articles use the classroom colours: der blue, die red, das green. Light and dark mode.
- **Wortel the fox:** an original hand-drawn mascot in 10 poses (SVG, `src/components/wortel.tsx`). Wortel reacts to real events only: your first finished lesson, the daily goal, streak milestones, achievements, two misses in a row (with a reminder from the matching grammar topic), and empty states such as a review deck with nothing due (where Wortel suggests one new word).
- **Wort für Wort (Word by Word):** 12 hand-annotated sentences where every word shows its meaning, part of speech, dictionary form, gender, plural, case, verb person and tense, the case a preposition takes and why an adjective has its ending, plus the natural translation, a literal word-by-word line, the sentence's building blocks and the grammar behind it. Your own sentences get a dictionary lookup, or a full analysis when the AI is configured. Any word in a reading links to its sentence here.
- **Course:** A1 (12 units, 36 lessons) and A2 (12 units, 28 lessons). Each lesson goes through goals, explanation, examples, guided practice, independent practice, speaking/writing, review and a summary. 1,265 exercises across 12 types, every one with an explanation.
- **Grammar Lab:** case visualizer (colour-coded sentence blocks with explore and quiz modes), reference tables with a test mode, and a trainer per topic that tracks accuracy, response time, mistakes and mastery.
- **Vocabulary:** 469 words with gender colours (der blue, die rose, das amber, plural violet), plurals, examples and audio. FSRS spaced repetition (`ts-fsrs`) with Again/Hard/Good/Easy, several review modes, and article/plural drills. Words from finished lessons are added automatically.
- **Immersion:** graded readings with clickable words, listening lab, scenarios, speaking (text mode always works; voice uses the browser's speech recognition where available), pronunciation lab (recording and playback; no fake scoring), writing studio with history, and original A1/A2 exam-style practice.
- **Learner model:** mistakes are logged by skill and pattern, the weakness dashboard and Smart Practice use them, and the next lesson adapts to them.
- **Progress:** streaks, minutes, a 28-day activity chart (with a table view), weekly report, skill mastery and achievements, all computed from stored activity.
- **Accounts:** register, login, logout, password reset, profile, start level / placement test, daily goal, data export (JSON) and account deletion.

## Security notes

- Passwords hashed with bcrypt (cost 12). Sessions are random tokens stored as SHA-256 hashes, sent in an httpOnly, SameSite=Lax cookie (Secure in production).
- Mutating API routes check the request's origin. Login, registration and reset are rate-limited per IP (in memory, so per server process).
- Password-reset requests don't reveal whether an email is registered; reset tokens are single-use and expire after an hour.
- All input is validated with zod. Security headers (nosniff, frame denial, referrer policy, and a permissions policy that allows the microphone only for this site) are set in `next.config.ts`.

## Development

```bash
npm run lint              # TypeScript type check
npm test                  # answer checking, every curriculum exercise, SRS
npm run validate-content  # checks the curriculum for broken references and missing data
```

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for how the code is organised, and how to add content.

import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/server/auth";
import { LEVELS } from "@/content/curriculum";
import { VOCAB } from "@/content/vocab";
import { GRAMMAR_TOPICS } from "@/content/grammar";
import { WFW_SENTENCES } from "@/content/wortfuerwort";
import { BrandLink } from "@/components/brand";
import { Wortel } from "@/components/wortel";
import { Vignette, UNIT_ART } from "@/components/illustrations";
import { ThemeToggle } from "@/components/theme-toggle";

export const dynamic = "force-dynamic";

const DEMO: { de: string; en: string; tone?: string }[] = [
  { de: "Ich", en: "I" },
  { de: "helfe", en: "help", tone: "var(--ink)" },
  { de: "meinem", en: "my", tone: "var(--dat)" },
  { de: "Bruder.", en: "brother", tone: "var(--dat)" },
];

export default async function Landing() {
  if (await currentUser()) redirect("/home");
  const lessons = LEVELS.reduce((n, l) => n + l.units.reduce((m, u) => m + u.lessons.length, 0), 0);
  return (
    <div className="relative min-h-dvh before:pointer-events-none before:absolute before:inset-y-0 before:left-5 before:w-[1.5px] before:bg-[var(--margin)] sm:before:left-10">
      <div className="mx-auto max-w-6xl py-7 pl-10 pr-6 sm:pl-20 sm:pr-10">
        <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-4">
          <BrandLink />
          <nav className="flex items-center gap-2 text-[15px]">
            <ThemeToggle />
            <Link href="/login" className="whitespace-nowrap px-3 py-2 font-semibold underline-offset-4 hover:underline">
              Log in
            </Link>
            <Link href="/register" className="rounded-[3px] border-[1.5px] border-[#1e2023] bg-butter whitespace-nowrap px-4 py-2 font-semibold text-[#1e2023] hover:bg-[#ffdd55]">
              Create an account
            </Link>
          </nav>
        </header>

        {/* Hero: the course's central idea, shown rather than described */}
        <section className="grid gap-14 pb-16 pt-16 md:grid-cols-[1.25fr_1fr] md:pt-24">
          <div>
            <p className="text-[15px] font-semibold text-muted">German, A1 to A2</p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-4" lang="de" aria-label="Ich helfe meinem Bruder. I help my brother.">
              {DEMO.map((w) => (
                <span key={w.de} className="flex flex-col" aria-hidden>
                  <span className="de text-[46px] leading-none sm:text-[68px]" style={{ textDecoration: w.tone ? "underline" : undefined, textDecorationColor: w.tone, textDecorationThickness: 4, textUnderlineOffset: 10 }}>
                    {w.de}
                  </span>
                  <span className="mt-3 text-[15px] text-muted">{w.en}</span>
                </span>
              ))}
            </div>
            <p className="mt-6 max-w-[40ch] border-l-[3px] border-accent pl-4 text-[16px] leading-snug text-accent">
              <span className="font-semibold">meinem</span>, not mein: <span className="de italic">helfen</span> takes the dative, so “my brother” goes into the dative too.
            </p>
            <h1 className="display mt-14 max-w-[16ch] text-[44px] sm:text-[64px]">German, taken apart one word at a time.</h1>
            <p className="mt-6 max-w-[52ch] text-[18px] leading-relaxed text-ink-2">
              A course for beginners: {lessons} lessons, {VOCAB.length} words that come back for review just before you'd forget them, and example sentences you can open up to see why every word looks the way it does.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link href="/register" className="rounded-[3px] border-[1.5px] border-[#1e2023] bg-butter px-6 py-3.5 text-[17px] font-semibold text-[#1e2023] hover:bg-[#ffdd55]">
                Create a free account
              </Link>
              <Link href="/login" className="text-[16px] font-semibold underline decoration-[1.5px] underline-offset-[5px]">
                I already have one
              </Link>
            </div>
          </div>

          {/* A stack of booklets with Wortel sitting on top */}
          <div className="relative mx-auto hidden h-[440px] w-[320px] md:block" aria-hidden>
            <div className="absolute left-10 top-24 h-[300px] w-[225px] rotate-[7deg] border-[1.5px] border-[#1e2023] bg-[#1f4bb8]" />
            <div className="absolute left-2 top-28 h-[300px] w-[225px] -rotate-[4deg] border-[1.5px] border-[#1e2023] bg-butter p-3">
              <div className="flex h-full flex-col border border-[#1e2023]/70 p-4 text-[#1e2023]">
                <p className="text-[13px] font-semibold">Heft 6</p>
                <p className="display mt-3 text-[28px]">Food and Shopping</p>
                <p className="de mt-1 text-[15px] italic">Essen und Einkaufen</p>
                <div className="mt-auto grid size-[84px] place-items-center self-center rounded-full bg-white/70">
                  <Vignette name={UNIT_ART["a1-u6"]} size={60} />
                </div>
              </div>
            </div>
            <Wortel pose="reading" size={150} className="absolute -top-2 left-24" title="" />
          </div>
        </section>

        {/* Table of contents */}
        <section className="border-t-[1.5px] border-ink py-12" aria-labelledby="contents">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 id="contents" className="display text-[40px]">
              What's in it
            </h2>
            <p className="text-[15px] text-ink-2">
              {GRAMMAR_TOPICS.length} grammar topics, {WFW_SENTENCES.length} sentences explained by hand, listening, speaking and writing practice.
            </p>
          </div>
          <div className="mt-8 grid gap-x-14 gap-y-10 md:grid-cols-2">
            {LEVELS.map((L) => (
              <div key={L.id}>
                <h3 className="serif text-[22px]">
                  {L.title}
                </h3>
                <ol className="mt-3">
                  {L.units.map((u) => (
                    <li key={u.id} className="flex items-baseline gap-2 border-b border-line py-1.5 text-[15.5px]">
                      <span className="w-6 shrink-0 tabular-nums text-muted">{u.number}</span>
                      <span className="font-medium">{u.title}</span>
                      <span className="mx-1 flex-1 translate-y-[-3px] border-b-[1.5px] border-dotted border-line-strong" aria-hidden />
                      <span className="shrink-0 text-[13px] text-muted">{u.lessons.length} lessons</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        <footer className="flex flex-wrap items-end justify-between gap-4 border-t-[1.5px] border-ink py-8 text-sm text-muted">
          <span className="max-w-[60ch]">Wortwelt isn't affiliated with the Goethe-Institut or any exam provider. The A1 and A2 labels follow the CEFR descriptions as a guide, not a certificate.</span>
          <Wortel pose="sleeping" size={64} title="Wortel asleep" />
        </footer>
      </div>
    </div>
  );
}

"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLearner } from "@/components/learner";
import { PageHeader, Badge, ButtonLink } from "@/components/ui";
import { Wortel } from "@/components/wortel";
import { Vignette } from "@/components/illustrations";
import { GRAMMAR_TOPICS } from "@/content/grammar";

export function PracticeHub() {
  const { state } = useLearner();
  if (!state) return null;
  const drills = [
    { href: "/practice/mistakes", art: "stop-review", title: "Mistake practice", desc: "Retry every exercise you haven't got right yet.", badge: state.mistakes.open.length ? `${state.mistakes.open.length} open` : null },
    { href: "/practice/grammar", art: "blocks", title: "Grammar lab", desc: `${GRAMMAR_TOPICS.length} topics, the case visualiser, interactive tables and a trainer per topic.`, badge: null },
    { href: "/practice/cloze", art: "inkpen", title: "Sentence gaps", desc: "Complete real sentences: grammar and vocabulary in context.", badge: null },
    { href: "/practice/words?mode=articles", art: "jars", title: "Article trainer", desc: "der, die or das, drilled on the nouns you're learning.", badge: null },
    { href: "/practice/words?mode=plurals", art: "stop-vocabulary", title: "Plural trainer", desc: "Type the plural. The patterns become automatic.", badge: null },
    { href: "/wortfuerwort", art: "stop-grammar", title: "Wort für Wort", desc: "Open a sentence up word by word and see why each form is what it is.", badge: null },
  ];
  return (
    <div>
      <PageHeader title="Practice" description="Short sessions. Every answer counts toward your skill profile, and every miss goes on your mistake list." />
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Link href="/practice/smart" className="group relative flex items-end gap-4 overflow-hidden rounded-[3px] bg-brand p-6 text-brand-ink dark:bg-[#223a2e] dark:text-[#fffcf6]">
          <div className="min-w-0 flex-1">
            <p className="text-sm opacity-75">Recommended</p>
            <h2 className="display mt-2 text-[32px] leading-tight">Smart practice</h2>
            <p className="mt-2 max-w-sm opacity-90">A 12-question mix that leans on your weakest skills and recent mistakes.</p>
            <span className="mt-5 inline-flex items-center gap-2 rounded-[3px] border-[1.5px] border-[#1e2023] bg-butter px-5 py-2.5 font-semibold text-[#1e2023] group-hover:bg-[#ffdd55]">
              Start <ArrowRight className="size-4" aria-hidden />
            </span>
          </div>
          <Wortel pose="thinking" size={130} className="-mb-3 shrink-0" />
        </Link>
        <div className="flex flex-col justify-between rounded-[3px] bg-butter-soft p-6">
          <div>
            <p className="text-sm text-muted">Spaced repetition</p>
            <h2 className="display mt-2 text-[28px] leading-tight">Vocabulary review</h2>
            <p className="mt-2 text-ink-2">{state.dueCount ? `${state.dueCount} word${state.dueCount === 1 ? " is" : "s are"} due now.` : state.cards.length ? "Nothing due right now." : "Words from your lessons will show up here."}</p>
          </div>
          <div className="mt-5 flex items-center justify-between">
            <ButtonLink href="/practice/review" variant={state.dueCount ? "primary" : "secondary"}>
              {state.dueCount ? "Review now" : "Open review"}
            </ButtonLink>
            <Vignette name="stop-review" size={56} />
          </div>
        </div>
      </div>

      <h2 className="serif mb-2 mt-12 text-[21px] font-medium">Drills and tools</h2>
      <ul className="divide-y divide-line border-y border-line">
        {drills.map((d) => (
          <li key={d.href}>
            <Link href={d.href} className="group flex items-center gap-5 py-4 transition-colors hover:bg-surface/60 sm:px-2">
              <Vignette name={d.art} size={48} className="shrink-0" />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2 text-[17px] font-semibold">
                  {d.title} {d.badge && <Badge tone="brand">{d.badge}</Badge>}
                </span>
                <span className="block text-[14.5px] text-muted">{d.desc}</span>
              </span>
              <ArrowRight className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

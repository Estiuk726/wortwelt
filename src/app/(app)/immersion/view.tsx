"use client";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Vignette } from "@/components/illustrations";
import { READINGS, LISTENINGS } from "@/content/immersion";
import { SCENARIOS } from "@/content/scenarios";
import { WRITING_PROMPTS, PRONUNCIATION, EXAMS } from "@/content/extras";
import { useLearner } from "@/components/learner";
import { PageHeader, Card, Badge } from "@/components/ui";
import type { ReactNode } from "react";

function Row({ href, title, meta, done, level }: { href: string; title: string; meta: string; done?: boolean; level?: string }) {
  return (
    <Link href={href} className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-surface-2/60">
      <span className="min-w-0 flex-1">
        <span className="de block font-medium">{title}</span>
        <span className="block truncate text-sm text-muted">{meta}</span>
      </span>
      {level && <Badge>{level}</Badge>}
      {done && <CheckCircle2 className="size-4 text-brand" aria-label="Done" />}
    </Link>
  );
}

function Block({ icon, title, desc, children, href, cta }: { icon: ReactNode; title: string; desc: string; children?: ReactNode; href?: string; cta?: string }) {
  return (
    <section className="min-w-0">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="shrink-0">{icon}</span>
          <div>
            <h2 className="serif text-[20px] font-medium">{title}</h2>
            <p className="text-sm text-muted">{desc}</p>
          </div>
        </div>
        {href && (
          <Link href={href} className="shrink-0 text-sm font-medium text-brand hover:underline">
            {cta}
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

export function ImmersionHub() {
  const { state } = useLearner();
  if (!state) return null;
  const done = new Set(state.completions.map((c) => `${c.kind}:${c.ref}`));
  return (
    <div className="space-y-10">
      <PageHeader title="Immersion" description="Reading, listening, speaking and writing, around the places you'd actually use German." />

      <div className="grid gap-8 lg:grid-cols-2">
        <Block icon={<Vignette name="inkpen" size={44} />} title="Reading library" desc="Tap any word for its meaning and save it to review.">
          <Card className="divide-y divide-line">
            {READINGS.map((r) => (
              <Row key={r.id} href={`/immersion/read/${r.id}`} title={r.title} meta={`${r.kind} · ${r.minutes} min · ${r.intro}`} level={r.level} done={done.has(`reading:${r.id}`)} />
            ))}
          </Card>
        </Block>
        <Block icon={<Vignette name="stop-listening" size={44} />} title="Listening lab" desc="Dialogues with different voices, speed control, transcript and dictation.">
          <Card className="divide-y divide-line">
            {LISTENINGS.map((l) => (
              <Row key={l.id} href={`/immersion/listen/${l.id}`} title={l.title} meta={l.situation} level={l.level} done={done.has(`listening:${l.id}`)} />
            ))}
          </Card>
        </Block>
      </div>

      <Block icon={<Vignette name="cafe" size={44} />} title="Real-life situations" desc="Branching conversations at the doctor's, the landlord, the café and more. Works without AI; with AI you can also reply freely.">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SCENARIOS.map((s) => (
            <Link key={s.id} href={`/immersion/scenarios/${s.id}`} className="group">
              <Card className="h-full p-4 transition-colors group-hover:border-line-strong">
                <div className="flex items-center justify-between gap-2">
                  <Badge>{s.level}</Badge>
                  {done.has(`scenario:${s.id}`) && <CheckCircle2 className="size-4 text-brand" aria-label="Done" />}
                </div>
                <p className="mt-2 font-semibold">{s.title}</p>
                <p className="mt-1 text-sm text-muted">{s.place}</p>
              </Card>
            </Link>
          ))}
        </div>
      </Block>

      <div className="grid gap-8 lg:grid-cols-2">
        <Block icon={<Vignette name="stop-speaking" size={44} />} title="Conversation practice" desc="Chat with an AI partner at your level, with gentle corrections and feedback at the end." href="/immersion/speak" cta={state.ai.configured ? "Start a conversation" : "See setup"} />
        <Block icon={<Vignette name="letter" size={44} />} title="Writing studio" desc={`${WRITING_PROMPTS.length} tasks with a self-check, model answers and optional AI correction. ${state.totals.writingDone} submitted so far.`} href="/immersion/write" cta="Open the studio" />
        <Block icon={<Vignette name="nametag" size={44} />} title="Pronunciation lab" desc={`${PRONUNCIATION.length} sound topics: listen, record yourself and compare.`} href="/immersion/pronunciation" cta="Practise sounds" />
        <Block icon={<Vignette name="flag-a2" size={44} />} title="Exam practice" desc="Original A1 and A2 practice sets in the four skill areas. Not official exam material.">
          <Card className="divide-y divide-line">
            {EXAMS.map((e) => (
              <Row key={e.id} href={`/immersion/exam/${e.id}`} title={e.title} meta={`${e.tasks.length} parts · Lesen, Hören, Schreiben, Sprechen`} level={e.level} done={done.has(`exam:${e.id}`)} />
            ))}
          </Card>
        </Block>
      </div>
    </div>
  );
}

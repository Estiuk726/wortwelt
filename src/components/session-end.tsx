"use client";
import type { SessionSummary } from "./exercise";
import { Button, ButtonLink, Card } from "./ui";
import { Wortel } from "./wortel";

export function SessionEnd({ summary, onAgain, againLabel = "Another round", backHref = "/practice" }: { summary: SessionSummary; onAgain: () => void; againLabel?: string; backHref?: string }) {
  const pct = Math.round((summary.firstTryCorrect / Math.max(1, summary.total)) * 100);
  const great = pct >= 80;
  return (
    <Card className="p-6">
      <div className="flex flex-wrap items-center gap-5">
        <span className="grid size-[92px] shrink-0 rotate-[-8deg] place-items-center rounded-full border-[2.5px] border-accent text-accent" aria-hidden>
          <span className="display text-[30px]">
            {summary.firstTryCorrect}/{summary.total}
          </span>
        </span>
        <div className="min-w-0 flex-1">
          <p className="display text-[30px]">
            {summary.firstTryCorrect} of {summary.total} right first time
          </p>
          <p className="mt-2 text-ink-2">{great ? "Sehr gut." : pct >= 50 ? "Not bad. The ones you missed are below." : "That was a hard set. Everything you missed is saved, and it'll come back in mistake practice."}</p>
        </div>
        <Wortel pose={great ? "celebrating" : "encouraging"} size={96} className="hidden sm:block" title={great ? "Wortel celebrates" : "Wortel cheers you on"} />
      </div>
      {summary.missed.length > 0 ? (
        <div className="mt-6 border-t border-line pt-4">
          <p className="mb-2 text-sm font-semibold text-accent">What you missed</p>
          <ul className="space-y-1.5 text-sm text-ink-2">
            {summary.missed.slice(0, 6).map((m) => (
              <li key={m.id}>
                <span className="font-medium text-ink">{m.prompt}</span> – {m.explain}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="mt-4 text-ink-2">Nothing missed.</p>
      )}
      <div className="mt-6 flex flex-wrap gap-2">
        <Button onClick={onAgain}>{againLabel}</Button>
        <ButtonLink href={backHref} variant="secondary">
          Done
        </ButtonLink>
      </div>
    </Card>
  );
}

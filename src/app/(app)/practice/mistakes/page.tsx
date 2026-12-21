"use client";
import { useMemo, useState } from "react";
import { RefreshCcw } from "lucide-react";
import { getExercise } from "@/content/registry";
import { CATEGORY_LABEL, SKILL_LABEL } from "@/content/skills";
import type { Exercise, MistakeCategory } from "@/content/types";
import { useLearner } from "@/components/learner";
import { ExerciseRun, type SessionSummary } from "@/components/exercise";
import { SessionEnd } from "@/components/session-end";
import { PageHeader, Button, Card, EmptyState, Badge, ButtonLink } from "@/components/ui";
import { cx } from "@/lib/client/api";

export default function MistakesPage() {
  const { state, refresh } = useLearner();
  const [cat, setCat] = useState<MistakeCategory | "all">("all");
  const [running, setRunning] = useState<Exercise[] | null>(null);
  const [done, setDone] = useState<SessionSummary | null>(null);
  const open = useMemo(() => (state?.mistakes.open ?? []).map((m) => ({ ...m, ex: getExercise(m.exerciseId) })).filter((m) => m.ex), [state]);
  if (!state) return null;
  const cats = [...new Set(open.map((m) => m.category).filter(Boolean))] as MistakeCategory[];
  const shown = open.filter((m) => cat === "all" || m.category === cat);

  if (running)
    return (
      <div className="mx-auto max-w-3xl">
        <PageHeader title="Mistake practice" back={{ href: "/practice/mistakes", label: "Mistakes" }} />
        {done ? (
          <SessionEnd summary={done} onAgain={() => (setRunning(null), setDone(null), refresh())} againLabel="Back to the list" backHref="/practice" />
        ) : (
          <ExerciseRun exercises={running} source="mistakes" onFinish={(s) => (setDone(s), refresh())} />
        )}
      </div>
    );

  return (
    <div>
      <PageHeader
        title="Mistakes"
        description="Exercises whose latest answer was wrong. Get one right and it leaves the list and counts towards your “fixed” total."
        back={{ href: "/practice", label: "Practice" }}
        actions={shown.length > 0 && <Button icon={<RefreshCcw className="size-4" />} onClick={() => setRunning(shown.slice(0, 15).map((m) => m.ex!))}>Retry {Math.min(15, shown.length)}</Button>}
      />
      {open.length === 0 ? (
        <EmptyState pose="celebrating" title="No open mistakes" action={<ButtonLink href="/practice/smart" variant="secondary">Smart practice</ButtonLink>}>
          {state.mistakes.resolvedRecently ? `You've fixed ${state.mistakes.resolvedRecently} mistakes in the last 30 days.` : "When you get something wrong, it will show up here so you can come back to it."}
        </EmptyState>
      ) : (
        <>
          <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Filter by mistake type">
            {(["all", ...cats] as const).map((c) => (
              <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={cx("rounded-[3px] border px-3 py-1 text-sm", cat === c ? "border-ink bg-ink text-paper" : "border-line bg-surface text-ink-2 hover:border-line-strong")}>
                {c === "all" ? `All (${open.length})` : `${CATEGORY_LABEL[c]} (${open.filter((m) => m.category === c).length})`}
              </button>
            ))}
          </div>
          <Card className="divide-y divide-line">
            {shown.map((m) => (
              <div key={m.exerciseId} className="flex items-start gap-4 px-4 py-3 sm:px-5">
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{m.ex!.prompt}</p>
                  <p className="mt-0.5 text-sm text-muted">{m.ex!.explain}</p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1">
                  {m.category && <Badge tone="bad">{CATEGORY_LABEL[m.category]}</Badge>}
                  <span className="text-xs text-muted">
                    {SKILL_LABEL[m.skill]} · wrong {m.wrongCount}×
                  </span>
                </div>
              </div>
            ))}
          </Card>
        </>
      )}
    </div>
  );
}

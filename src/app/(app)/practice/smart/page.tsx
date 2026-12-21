"use client";
import { useMemo, useState } from "react";
import { useLearner } from "@/components/learner";
import { ExerciseRun, type SessionSummary } from "@/components/exercise";
import { SessionEnd } from "@/components/session-end";
import { PageHeader, Spinner, useMounted } from "@/components/ui";
import { smartMix } from "@/lib/client/pick";

export default function SmartPractice() {
  const { state } = useLearner();
  const mounted = useMounted();
  const [round, setRound] = useState(0);
  const [done, setDone] = useState<SessionSummary | null>(null);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const exercises = useMemo(() => (mounted && state ? smartMix(state) : []), [round, mounted]);
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Smart practice" description="Chosen from what you've been taught, weighted towards your weakest skills and open mistakes." back={{ href: "/practice", label: "Practice" }} />
      {!mounted ? <Spinner label="Choosing exercises" /> : done ? <SessionEnd summary={done} onAgain={() => (setDone(null), setRound((r) => r + 1))} /> : <ExerciseRun key={round} exercises={exercises} source="smart" onFinish={setDone} />}
    </div>
  );
}

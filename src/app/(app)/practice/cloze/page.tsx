"use client";
import { useMemo, useState } from "react";
import { CLOZE } from "@/content/cloze";
import { ExerciseRun, type SessionSummary } from "@/components/exercise";
import { SessionEnd } from "@/components/session-end";
import { PageHeader, Segmented, Spinner, useMounted } from "@/components/ui";
import { useLearner } from "@/components/learner";
import { sample } from "@/lib/client/pick";

export default function ClozePage() {
  const { state } = useLearner();
  const [level, setLevel] = useState<"A1" | "A2">(state?.profile.level ?? "A1");
  const mounted = useMounted();
  const [round, setRound] = useState(0);
  const [done, setDone] = useState<SessionSummary | null>(null);
  const exercises = useMemo(() => (mounted ? sample(CLOZE.filter((c) => c.level === level), 10) : []), [level, round, mounted]);
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title="Sentence gaps"
        description="Each gap tests one thing: an ending, a preposition, a verb form or a word. The explanation tells you which."
        back={{ href: "/practice", label: "Practice" }}
        actions={<Segmented label="Level" value={level} onChange={(v) => (setLevel(v), setDone(null), setRound((r) => r + 1))} options={[{ value: "A1", label: "A1" }, { value: "A2", label: "A2" }]} />}
      />
      {!mounted ? <Spinner label="Choosing exercises" /> : done ? <SessionEnd summary={done} onAgain={() => (setDone(null), setRound((r) => r + 1))} /> : <ExerciseRun key={round + level} exercises={exercises} source="cloze" onFinish={setDone} />}
    </div>
  );
}

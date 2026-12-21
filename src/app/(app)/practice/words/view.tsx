"use client";
import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { VOCAB_DRILLS } from "@/content/registry";
import { VOCAB_BY_ID, VOCAB_TOPICS } from "@/content/vocab";
import { ExerciseRun, type SessionSummary } from "@/components/exercise";
import { SessionEnd } from "@/components/session-end";
import { PageHeader, Segmented, Select, Spinner, useMounted } from "@/components/ui";
import { useLearner } from "@/components/learner";
import { sample } from "@/lib/client/pick";

export function WordDrills() {
  const params = useSearchParams();
  const router = useRouter();
  const mode = params.get("mode") === "plurals" ? "plurals" : "articles";
  const { state } = useLearner();
  const [scope, setScope] = useState<"mine" | "A1" | "A2">(state?.cards.length ? "mine" : "A1");
  const [topic, setTopic] = useState("all");
  const mounted = useMounted();
  const [round, setRound] = useState(0);
  const [done, setDone] = useState<SessionSummary | null>(null);

  const exercises = useMemo(() => {
    const mine = new Set(state?.cards.map((c) => c.wordId));
    const prefix = mode === "articles" ? "vocab-art-" : "vocab-pl-";
    const pool = VOCAB_DRILLS.filter((d) => {
      if (!d.id.startsWith(prefix)) return false;
      const v = VOCAB_BY_ID[d.id.slice(prefix.length)];
      if (!v) return false;
      if (topic !== "all" && v.topic !== topic) return false;
      return scope === "mine" ? mine.has(v.id) : v.level === scope;
    });
    return mounted ? sample(pool, 12) : [];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, scope, topic, round, mounted]);

  const restart = () => (setDone(null), setRound((r) => r + 1));
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title={mode === "articles" ? "Article trainer" : "Plural trainer"}
        description={mode === "articles" ? "Colour helps memory: blue der, rose die, amber das. Mistakes put the noun into your review deck." : "German plurals follow patterns (-e, -en, -er with umlaut, -s). Type the plural noun."}
        back={{ href: "/practice", label: "Practice" }}
        actions={<Segmented label="Trainer" value={mode} onChange={(v) => (router.replace(`/practice/words?mode=${v}`), restart())} options={[{ value: "articles", label: "Articles" }, { value: "plurals", label: "Plurals" }]} />}
      />
      <div className="mb-6 flex flex-wrap gap-3">
        <Segmented
          label="Word set"
          value={scope}
          onChange={(v) => (setScope(v), restart())}
          options={[
            { value: "mine", label: "My words" },
            { value: "A1", label: "All A1" },
            { value: "A2", label: "All A2" },
          ]}
        />
        <Select value={topic} onChange={(e) => (setTopic(e.target.value), restart())} aria-label="Topic" className="w-auto">
          <option value="all">All topics</option>
          {VOCAB_TOPICS.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </Select>
      </div>
      {!mounted ? (
        <Spinner label="Choosing words" />
      ) : exercises.length === 0 ? (
        <p className="rounded-[3px] border border-dashed border-line-strong p-6 text-center text-muted">No nouns match this selection yet. {scope === "mine" ? "Finish a lesson to add words, or choose “All A1”." : "Try another topic."}</p>
      ) : done ? (
        <SessionEnd summary={done} onAgain={restart} />
      ) : (
        <ExerciseRun key={round + mode + scope + topic} exercises={exercises} source={mode} onFinish={setDone} />
      )}
    </div>
  );
}

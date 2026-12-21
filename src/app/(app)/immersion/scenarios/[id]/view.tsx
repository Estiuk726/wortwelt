"use client";
import { useMemo, useState } from "react";
import { Languages, MapPin, RotateCcw } from "lucide-react";
import { SCENARIO_BY_ID, type ScenarioChoice } from "@/content/scenarios";
import { PageHeader, Card, Badge, Button, Segmented, ButtonLink } from "@/components/ui";
import { SpeakButton } from "@/components/german";
import { ConversationPanel } from "@/components/conversation";
import { useLearner } from "@/components/learner";
import { api, cx, seededShuffle } from "@/lib/client/api";

interface Picked {
  step: number;
  choice: ScenarioChoice;
}

export function ScenarioView({ id }: { id: string }) {
  const s = SCENARIO_BY_ID[id];
  const { refresh } = useLearner();
  const [mode, setMode] = useState<"guided" | "free">("guided");
  const [step, setStep] = useState(0);
  const [history, setHistory] = useState<Picked[]>([]);
  const [attempt, setAttempt] = useState<ScenarioChoice | null>(null);
  const [firstTries, setFirstTries] = useState<Record<number, ScenarioChoice["quality"]>>({});
  const [en, setEn] = useState(false);
  const [run, setRun] = useState(0);
  const done = step >= s.steps.length;
  const cur = s.steps[step];
  const options = useMemo(() => (cur ? seededShuffle(cur.choices, `${id}-${step}-${run}`) : []), [cur, id, step, run]);

  async function pick(c: ScenarioChoice) {
    setAttempt(c);
    const ft = { ...firstTries };
    if (ft[step] === undefined) ft[step] = c.quality;
    setFirstTries(ft);
    if (c.quality !== "wrong") {
      setHistory((h) => [...h, { step, choice: c }]);
      if (step + 1 >= s.steps.length) {
        const score = Object.values(ft).reduce((n, q) => n + (q === "best" ? 1 : q === "ok" ? 0.6 : 0), 0) / s.steps.length;
        await api("/api/completion", { body: { kind: "scenario", ref: id, score } }).catch(() => {});
        refresh();
      }
    }
  }

  const advance = () => {
    setAttempt(null);
    setStep((x) => x + 1);
  };
  const restart = () => {
    setStep(0);
    setHistory([]);
    setAttempt(null);
    setFirstTries({});
    setRun((r) => r + 1);
  };
  const score = Object.values(firstTries).reduce((n, q) => n + (q === "best" ? 1 : q === "ok" ? 0.6 : 0), 0) / s.steps.length;

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title={s.title}
        description={s.situation}
        back={{ href: "/immersion", label: "Immersion" }}
        actions={<Segmented label="Mode" value={mode} onChange={setMode} options={[{ value: "guided", label: "Choose replies" }, { value: "free", label: "Reply freely (AI)" }]} />}
      />
      <Card className="mb-5 grid gap-4 p-5 sm:grid-cols-[1fr_1fr]">
        <div className="space-y-1 text-sm">
          <p className="flex items-center gap-1.5 text-muted">
            <MapPin className="size-4" /> {s.place} · <Badge>{s.level}</Badge>
          </p>
          <p>
            <span className="font-medium">You're talking to: </span>
            {s.role}
          </p>
          <p>
            <span className="font-medium">Your goal: </span>
            {s.objective}
          </p>
          <p className="text-ink-2">
            <span className="font-medium text-ink">Grammar: </span>
            {s.grammar}
          </p>
        </div>
        <ul className="space-y-1 text-sm">
          {s.vocab.map(([de, en]) => (
            <li key={de}>
              <span className="de font-medium">{de}</span> <span className="text-muted">– {en}</span>
            </li>
          ))}
        </ul>
      </Card>

      {mode === "free" ? (
        <ConversationPanel mode="scenario" refId={id} objective={s.objective} />
      ) : (
        <Card className="p-4 sm:p-5">
          <div className="mb-3 flex justify-end">
            <button onClick={() => setEn((x) => !x)} className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink" aria-pressed={en}>
              <Languages className="size-4" /> {en ? "Hide" : "Show"} translations
            </button>
          </div>
          <div className="space-y-3">
            {history.map((h, i) => (
              <div key={i} className="space-y-2">
                <NpcLine de={s.steps[h.step].npc} en={en ? s.steps[h.step].npcEn : undefined} />
                <div className="flex justify-end">
                  <p className="de max-w-[85%] rounded-[3px] rounded-tr-md bg-brand px-4 py-2.5 text-[17px] text-brand-ink">{h.choice.text}</p>
                </div>
              </div>
            ))}
            {!done && cur && (
              <div className="space-y-3">
                {!(attempt && attempt.quality !== "wrong") && <NpcLine de={cur.npc} en={en ? cur.npcEn : undefined} />}
                {attempt ? (
                  <div className={cx("rounded-[3px] border p-3 text-sm", attempt.quality === "best" ? "border-good/30 bg-good-soft" : attempt.quality === "ok" ? "border-warn/30 bg-warn-soft" : "border-bad/30 bg-bad-soft")} role="status">
                    <p className="font-semibold">{attempt.quality === "best" ? "Natural and correct" : attempt.quality === "ok" ? "Understandable – but there's a better way" : "That would cause a problem"}</p>
                    <p className="mt-0.5 text-ink-2">{attempt.feedback}</p>
                    <div className="mt-3 flex gap-2">
                      {attempt.quality === "wrong" ? (
                        <Button size="sm" variant="secondary" onClick={() => setAttempt(null)}>
                          Try another reply
                        </Button>
                      ) : (
                        <Button size="sm" onClick={advance} autoFocus>
                          Continue
                        </Button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 pt-1">
                    <p className="text-sm text-muted">Your reply:</p>
                    {options.map((c) => (
                      <button key={c.text} onClick={() => pick(c)} className="de block w-full rounded-[3px] border-2 border-line bg-surface px-4 py-3 text-left text-[17px] hover:border-brand">
                        {c.text}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
            {done && (
              <div className="space-y-4 border-t border-line pt-4">
                <p className="de text-ink-2">{s.closing}</p>
                <p className="text-lg font-semibold">
                  Scenario complete · {Math.round(score * 100)}% natural replies on the first try
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button variant="secondary" icon={<RotateCcw className="size-4" />} onClick={restart}>
                    Play again
                  </Button>
                  <Button variant="secondary" onClick={() => setMode("free")}>
                    Try it freely with AI
                  </Button>
                  <ButtonLink href="/immersion">More situations</ButtonLink>
                </div>
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}

function NpcLine({ de, en }: { de: string; en?: string }) {
  return (
    <div className="flex items-start gap-2">
      <SpeakButton text={de} />
      <div className="max-w-[85%] rounded-[3px] rounded-tl-md border border-line bg-surface-2/60 px-4 py-2.5">
        <p className="de text-[17px] leading-snug">{de}</p>
        {en && <p className="mt-0.5 text-sm text-muted">{en}</p>}
      </div>
    </div>
  );
}

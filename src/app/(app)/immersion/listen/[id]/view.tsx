"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Play, Pause, SkipBack, SkipForward, Repeat, Eye, EyeOff } from "lucide-react";
import { LISTENING_BY_ID } from "@/content/immersion";
import type { Exercise } from "@/content/types";
import { PageHeader, Card, Badge, Button, Select, Notice } from "@/components/ui";
import { ClickableText } from "@/components/german";
import { ExerciseRun, type SessionSummary } from "@/components/exercise";
import { SessionEnd } from "@/components/session-end";
import { useLearner } from "@/components/learner";
import { useSpeech } from "@/lib/client/speech";
import { api, cx } from "@/lib/client/api";

export function ListeningLab({ id }: { id: string }) {
  const item = LISTENING_BY_ID[id];
  const { state, refresh } = useLearner();
  const { supported, hasGerman, speak, stop } = useSpeech(state?.profile.ttsRate ?? 1);
  const [speed, setSpeed] = useState(1);
  const [current, setCurrent] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [transcript, setTranscript] = useState(false);
  const [translation, setTranslation] = useState(false);
  const [stage, setStage] = useState<"listen" | "questions" | "dictation" | "done">("listen");
  const [scores, setScores] = useState<SessionSummary[]>([]);
  const playingRef = useRef(false);

  const playLine = (i: number, continueAfter: boolean) => {
    const line = item.lines[i];
    if (!line) {
      setPlaying(false);
      playingRef.current = false;
      setCurrent(null);
      return;
    }
    const sp = item.speakers[line.speaker];
    setCurrent(i);
    speak(line.de, {
      rate: item.baseRate * speed * (sp?.rate ?? 1),
      pitch: sp?.pitch ?? 1,
      voicePreference: sp?.voicePreference,
      onEnd: () => {
        if (continueAfter && playingRef.current) setTimeout(() => playingRef.current && playLine(i + 1, true), 450);
        else setPlaying(false);
      },
    });
  };

  const playAll = () => {
    playingRef.current = true;
    setPlaying(true);
    playLine(current ?? 0, true);
  };
  const pause = () => {
    playingRef.current = false;
    setPlaying(false);
    stop();
  };
  const step = (d: number) => {
    pause();
    const n = Math.max(0, Math.min(item.lines.length - 1, (current ?? -1) + d));
    playLine(n, false);
  };
  useEffect(() => () => stop(), [stop]);

  const questions = useMemo(() => item.questions.map((q) => ({ ...q, audio: "" }) as Exercise), [item]);
  const dictation = useMemo<Exercise[]>(
    () => item.dictation.map((d, i) => ({ id: `${item.id}-d${i + 1}`, type: "listen", mode: "dictation", audio: d, answer: d, prompt: "Listen and type what you hear.", explain: `Transcript: ${d}`, skill: "listening", category: "listening" })),
    [item],
  );

  async function finishAll(last: SessionSummary) {
    const all = [...scores, last];
    setScores(all);
    setStage("done");
    const total = all.reduce((n, s) => n + s.total, 0);
    const right = all.reduce((n, s) => n + s.firstTryCorrect, 0);
    await api("/api/completion", { body: { kind: "listening", ref: id, score: right / Math.max(1, total) } }).catch(() => {});
    refresh();
  }

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title={<span className="de">{item.title}</span>} description={item.situation} back={{ href: "/immersion", label: "Immersion" }} />
      {supported === false && <Notice tone="warn" className="mb-4">This browser can't synthesise speech, so the audio won't play. The transcript is still available.</Notice>}
      {hasGerman === false && <Notice tone="warn" className="mb-4">No German voice is installed on this device, so audio may sound wrong. Add a German voice in your system's speech settings (Chrome and Edge on desktop include one).</Notice>}

      <Card className="p-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{item.level}</Badge>
          <span className="text-sm text-muted">{Object.keys(item.speakers).join(" & ")}</span>
          <div className="ml-auto flex items-center gap-2">
            <label htmlFor="speed" className="text-sm text-muted">
              Speed
            </label>
            <Select id="speed" value={speed} onChange={(e) => setSpeed(Number(e.target.value))} className="h-8 w-auto py-0 text-sm">
              {[0.6, 0.75, 0.9, 1, 1.15].map((s) => (
                <option key={s} value={s}>
                  {s}×
                </option>
              ))}
            </Select>
          </div>
        </div>
        <div className="mt-5 flex items-center justify-center gap-3">
          <button onClick={() => step(-1)} className="grid size-10 place-items-center rounded-full border border-line text-ink-2 hover:text-ink" aria-label="Previous line">
            <SkipBack className="size-4" />
          </button>
          <button onClick={playing ? pause : playAll} className="grid size-14 place-items-center rounded-full bg-brand text-brand-ink hover:bg-brand-strong" aria-label={playing ? "Pause" : "Play dialogue"}>
            {playing ? <Pause className="size-6" /> : <Play className="ml-0.5 size-6" />}
          </button>
          <button onClick={() => step(1)} className="grid size-10 place-items-center rounded-full border border-line text-ink-2 hover:text-ink" aria-label="Next line">
            <SkipForward className="size-4" />
          </button>
          <button onClick={() => current !== null && (pause(), playLine(current, false))} disabled={current === null} className="grid size-10 place-items-center rounded-full border border-line text-ink-2 hover:text-ink disabled:opacity-40" aria-label="Replay this line">
            <Repeat className="size-4" />
          </button>
        </div>
        <p className="mt-3 text-center text-sm text-muted">{current !== null ? `Line ${current + 1} of ${item.lines.length} · ${item.lines[current].speaker}` : "Listen first without the transcript. Then replay line by line."}</p>
      </Card>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button variant="secondary" size="sm" icon={transcript ? <EyeOff className="size-4" /> : <Eye className="size-4" />} onClick={() => setTranscript((t) => !t)}>
          {transcript ? "Hide transcript" : "Show transcript"}
        </Button>
        {transcript && (
          <Button variant="ghost" size="sm" onClick={() => setTranslation((t) => !t)}>
            {translation ? "Hide English" : "Show English"}
          </Button>
        )}
      </div>
      {transcript && (
        <Card className="mt-3 divide-y divide-line">
          {item.lines.map((l, i) => (
            <div key={i} className={cx("flex gap-3 px-4 py-2.5", current === i && "bg-brand-soft/60")}>
              <button onClick={() => (pause(), playLine(i, false))} className="w-24 shrink-0 text-left text-sm font-medium text-muted hover:text-brand">
                {l.speaker}
              </button>
              <div className="min-w-0">
                <ClickableText text={l.de} source="listening" className="text-[17px]" />
                {translation && <p className="text-sm text-muted">{l.en}</p>}
              </div>
            </div>
          ))}
        </Card>
      )}

      <section className="mt-8">
        {stage === "listen" && (
          <Button onClick={() => setStage("questions")} size="lg">
            Answer questions
          </Button>
        )}
        {stage === "questions" && (
          <>
            <h2 className="mb-4 serif text-[20px] font-medium">Comprehension</h2>
            <ExerciseRun exercises={questions} source={`listening:${id}`} onFinish={(s) => (setScores([s]), setStage(dictation.length ? "dictation" : "done"), !dictation.length && finishAll(s))} reviewMistakes={false} />
          </>
        )}
        {stage === "dictation" && (
          <>
            <h2 className="mb-1 serif text-[20px] font-medium">Dictation</h2>
            <p className="mb-4 text-sm text-muted">Small typos are accepted; grammar and endings have to be right.</p>
            <ExerciseRun exercises={dictation} source={`dictation:${id}`} onFinish={finishAll} reviewMistakes={false} />
          </>
        )}
        {stage === "done" && scores.length > 0 && (
          <SessionEnd
            summary={{ total: scores.reduce((n, s) => n + s.total, 0), firstTryCorrect: scores.reduce((n, s) => n + s.firstTryCorrect, 0), missed: scores.flatMap((s) => s.missed) }}
            onAgain={() => (setScores([]), setStage("questions"))}
            againLabel="Try the questions again"
            backHref="/immersion"
          />
        )}
      </section>
    </div>
  );
}

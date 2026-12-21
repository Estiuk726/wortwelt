"use client";
import { useState } from "react";
import { Mic, Square, Check, AudioLines } from "lucide-react";
import { PRONUNCIATION } from "@/content/extras";
import { PageHeader, Card, Button, Notice, Badge, useToast } from "@/components/ui";
import { SpeakButton } from "@/components/german";
import { useLearner } from "@/components/learner";
import { useRecorder, useRecognition } from "@/lib/client/speech";
import { api, cx } from "@/lib/client/api";
import { normalize, deUmlaut } from "@/lib/answer";

export function PronunciationLab() {
  const [id, setId] = useState(PRONUNCIATION[0].id);
  const t = PRONUNCIATION.find((p) => p.id === id)!;
  const { state, refresh } = useLearner();
  const toast = useToast();
  const done = new Set(state?.completions.filter((c) => c.kind === "pronunciation").map((c) => c.ref));
  async function markDone() {
    await api("/api/completion", { body: { kind: "pronunciation", ref: id, score: null } }).catch(() => {});
    await refresh();
    toast("Marked as practised", "good");
  }
  return (
    <div>
      <PageHeader title="Pronunciation lab" description="Listen, imitate, record yourself and compare. Where your browser supports it, you can also check whether a word was understood." back={{ href: "/immersion", label: "Immersion" }} />
      <Notice className="mb-6">
        Honest limits: the audio is your device's German voice, and the speech check only tells you whether the browser's recogniser understood the word. It can't score your accent sound by sound – listening back to your own recording is the most useful step.
      </Notice>
      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        <nav aria-label="Sounds" className="flex gap-2 overflow-x-auto lg:flex-col">
          {PRONUNCIATION.map((p) => (
            <button key={p.id} onClick={() => setId(p.id)} aria-current={id === p.id} className={cx("flex shrink-0 items-center justify-between gap-2 rounded-[3px] px-3 py-2 text-left text-sm", id === p.id ? "bg-surface font-medium shadow-[0_0_0_1px_var(--line)]" : "text-ink-2 hover:bg-surface-2")}>
              <span className="de">{p.title}</span>
              {done.has(p.id) && <Check className="size-3.5 text-brand" />}
            </button>
          ))}
        </nav>
        <div className="space-y-5">
          <Card className="p-5">
            <div className="flex items-baseline gap-3">
              <h2 className="de text-3xl">{t.sound}</h2>
              {t.ipa && <span className="text-muted">{t.ipa}</span>}
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{t.how}</p>
            <p className="mt-2 rounded-[3px] bg-warn-soft px-3 py-2 text-sm">{t.tip}</p>
          </Card>
          <section>
            <h3 className="mb-2 font-semibold">Words</h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {t.words.map(([de, en]) => (
                <PracticeItem key={de} de={de} en={en} />
              ))}
            </div>
          </section>
          {t.pairs && t.pairs.length > 0 && (
            <section>
              <h3 className="mb-2 font-semibold">Minimal pairs</h3>
              <p className="mb-2 text-sm text-muted">Listen to both. Can you hear the difference?</p>
              <Card className="divide-y divide-line">
                {t.pairs.map(([a, b]) => (
                  <div key={a + b} className="flex items-center gap-4 px-4 py-2.5">
                    <span className="flex flex-1 items-center gap-2">
                      <SpeakButton text={a} /> <span className="de text-lg">{a}</span>
                    </span>
                    <span className="flex flex-1 items-center gap-2">
                      <SpeakButton text={b} /> <span className="de text-lg">{b}</span>
                    </span>
                  </div>
                ))}
              </Card>
            </section>
          )}
          <section>
            <h3 className="mb-2 font-semibold">Sentences</h3>
            <div className="space-y-2">
              {t.sentences.map((s) => (
                <PracticeItem key={s} de={s} />
              ))}
            </div>
          </section>
          <Button variant="secondary" icon={<Check className="size-4" />} onClick={markDone}>
            Mark this sound as practised
          </Button>
        </div>
      </div>
    </div>
  );
}

function PracticeItem({ de, en }: { de: string; en?: string }) {
  const rec = useRecorder();
  const sr = useRecognition();
  const n = (s: string) => deUmlaut(normalize(s).toLowerCase());
  const heard = sr.alternatives.length ? sr.alternatives : sr.transcript ? [{ text: sr.transcript, confidence: 0 }] : [];
  const match = heard.some((h) => n(h.text) === n(de) || n(h.text).includes(n(de)));
  return (
    <Card className="p-3">
      <div className="flex items-center gap-3">
        <SpeakButton text={de} />
        <div className="min-w-0 flex-1">
          <p className="de text-lg leading-tight">{de}</p>
          {en && <p className="text-sm text-muted">{en}</p>}
        </div>
        {rec.supported && (
          <button onClick={rec.recording ? rec.stop : rec.start} className={cx("grid size-8 place-items-center rounded-full border", rec.recording ? "border-bad bg-bad-soft text-bad" : "border-line text-ink-2 hover:text-ink")} aria-label={rec.recording ? "Stop recording" : `Record yourself saying ${de}`}>
            {rec.recording ? <Square className="size-3 fill-current" /> : <Mic className="size-4" />}
          </button>
        )}
        {sr.supported && (
          <button onClick={sr.listening ? sr.stop : sr.start} className={cx("grid size-8 place-items-center rounded-full border", sr.listening ? "border-brand bg-brand-soft text-brand" : "border-line text-ink-2 hover:text-ink")} aria-label={`Check if the browser understands ${de}`} title="Speech check">
            <AudioLines className="size-4" />
          </button>
        )}
      </div>
      {rec.url && (
        <div className="mt-2 flex items-center gap-2">
          <span className="text-xs text-muted">You:</span>
          <audio src={rec.url} controls className="h-8 w-full" />
        </div>
      )}
      {rec.error && <p className="mt-1 text-xs text-bad">{rec.error}</p>}
      {sr.listening && <p className="mt-2 text-xs text-muted">Listening… say the {en ? "word" : "sentence"} now.</p>}
      {!sr.listening && heard.length > 0 && (
        <p className="mt-2 text-sm">
          <Badge tone={match ? "good" : "warn"}>{match ? "Understood" : "Heard something else"}</Badge> <span className="de text-ink-2">“{heard[0].text}”</span>
        </p>
      )}
      {sr.error && <p className="mt-1 text-xs text-bad">{sr.error}</p>}
    </Card>
  );
}

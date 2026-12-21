"use client";
import { useState } from "react";
import { FREE_TOPICS } from "@/content/scenarios";
import { PageHeader, Card, Segmented, Badge } from "@/components/ui";
import { ConversationPanel } from "@/components/conversation";
import { cx } from "@/lib/client/api";

export default function SpeakPage() {
  const [topic, setTopic] = useState(FREE_TOPICS[0].id);
  const [mode, setMode] = useState<"guided" | "free">("guided");
  const [key, setKey] = useState(0);
  const t = FREE_TOPICS.find((x) => x.id === topic)!;
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title="Conversation practice"
        description="Talk with Lena, an AI partner who adapts to your level and points out mistakes as you go. Type, or use your browser's dictation where available."
        back={{ href: "/immersion", label: "Immersion" }}
        actions={<Segmented label="Style" value={mode} onChange={(m) => (setMode(m), setKey((k) => k + 1))} options={[{ value: "guided", label: "Guided" }, { value: "free", label: "Free" }]} />}
      />
      <div className="mb-5 grid gap-2 sm:grid-cols-3">
        {FREE_TOPICS.map((x) => (
          <button key={x.id} onClick={() => (setTopic(x.id), setKey((k) => k + 1))} aria-pressed={topic === x.id} className={cx("rounded-[3px] border-2 p-3 text-left text-sm", topic === x.id ? "border-brand bg-brand-soft" : "border-line bg-surface hover:border-line-strong")}>
            <span className="flex items-center justify-between gap-2 font-medium">
              {x.title} <Badge>{x.level}</Badge>
            </span>
          </button>
        ))}
      </div>
      <Card className="mb-4 p-4 text-sm text-ink-2">{t.situation}</Card>
      <ConversationPanel key={key + topic + mode} mode={mode} refId={topic} objective={t.objective} />
    </div>
  );
}

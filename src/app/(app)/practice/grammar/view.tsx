"use client";
import Link from "next/link";
import { useState } from "react";
import { GRAMMAR_TOPICS } from "@/content/grammar";
import { useLearner } from "@/components/learner";
import { PageHeader, Segmented, Card, Progress, Badge } from "@/components/ui";
import { CaseVisualizer, GrammarTables } from "@/components/grammar-tools";
import type { LearnerState } from "@/lib/types";

export function topicMastery(state: LearnerState, skills: string[]) {
  const st = skills.map((s) => state.skills[s as keyof LearnerState["skills"]]).filter(Boolean);
  if (!st.length) return null;
  const attempts = st.reduce((n, s) => n + s!.attempts, 0);
  return { mastery: st.reduce((n, s) => n + s!.mastery * s!.attempts, 0) / attempts, attempts };
}

export function GrammarLab() {
  const { state } = useLearner();
  const [tab, setTab] = useState<"topics" | "cases" | "tables">("topics");
  if (!state) return null;
  return (
    <div>
      <PageHeader
        title="Grammar lab"
        description="Look things up, see how cases work, and train one topic at a time."
        back={{ href: "/practice", label: "Practice" }}
        actions={
          <Segmented
            label="Grammar lab section"
            value={tab}
            onChange={setTab}
            options={[
              { value: "topics", label: "Topics" },
              { value: "cases", label: "Case visualiser" },
              { value: "tables", label: "Tables" },
            ]}
          />
        }
      />
      {tab === "topics" &&
        (["A1", "A2"] as const).map((lvl) => (
          <section key={lvl} className="mb-8">
            <h2 className="mb-3 serif text-[20px] font-medium">{lvl}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {GRAMMAR_TOPICS.filter((t) => t.level === lvl).map((t) => {
                const m = topicMastery(state, t.skills);
                return (
                  <Link key={t.id} href={`/practice/grammar/${t.id}`} className="group">
                    <Card className="flex h-full flex-col p-4 transition-colors group-hover:border-line-strong">
                      <p className="font-semibold">{t.title}</p>
                      <p className="mt-1 flex-1 text-sm text-muted">{t.summary}</p>
                      <div className="mt-3 flex items-center gap-2 text-xs text-muted">
                        {m ? (
                          <>
                            <Progress value={m.mastery} className="flex-1" label={`${t.title} mastery`} tone={m.mastery < 0.55 ? "bad" : m.mastery < 0.75 ? "warn" : "brand"} />
                            <span className="tabular-nums">{Math.round(m.mastery * 100)}%</span>
                          </>
                        ) : (
                          <Badge>Not practised yet</Badge>
                        )}
                      </div>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      {tab === "cases" && <CaseVisualizer />}
      {tab === "tables" && <GrammarTables />}
    </div>
  );
}

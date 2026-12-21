"use client";
import { Lightbulb, X, Check } from "lucide-react";
import type { LessonSection } from "@/content/types";
import { SentenceBlocks, SpeakButton, BlockLegend } from "./german";
import { Rich } from "./rich";

const looksGerman = (s: string) => /[äöüßÄÖÜ]|\b(der|die|das|den|dem|ein|eine|einen|ich|du|er|sie|wir|ihr|ist|bin|hat|habe|nicht|kein|mein|und)\b/.test(s);

export function SectionView({ s }: { s: LessonSection }) {
  switch (s.kind) {
    case "text":
      return (
        <section className="space-y-2">
          {s.title && <h3 className="serif text-[20px] font-medium">{s.title}</h3>}
          <div className="prose-app max-w-[68ch] text-[16px] leading-relaxed text-ink-2">
            <Rich text={s.body} />
          </div>
        </section>
      );
    case "tip":
      return (
        <aside className="flex max-w-[68ch] gap-3 rounded-[3px] border border-warn/25 bg-warn-soft px-4 py-3 text-[15px] leading-relaxed">
          <Lightbulb className="mt-0.5 size-4 shrink-0 text-warn" aria-hidden />
          <div className="prose-app text-ink-2">
            <Rich text={s.body} />
          </div>
        </aside>
      );
    case "examples":
      return (
        <section className="space-y-3">
          {s.title && <h3 className="serif text-[20px] font-medium">{s.title}</h3>}
          <ul className="divide-y divide-line rounded-[3px] border border-line bg-surface">
            {s.items.map(([de, en]) => (
              <li key={de} className="flex items-start gap-3 px-4 py-3">
                <SpeakButton text={de} />
                <div className="min-w-0 pt-0.5">
                  <p className="de text-[17px] leading-snug">{de}</p>
                  <p className="text-sm text-muted">{en}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      );
    case "table":
      return (
        <section className="space-y-3">
          {s.title && <h3 className="serif text-[20px] font-medium">{s.title}</h3>}
          <div className="overflow-x-auto rounded-[3px] border border-line bg-surface">
            <table className="w-full min-w-[420px] border-collapse text-left text-[15px]">
              <thead>
                <tr className="border-b border-line bg-surface-2/70">
                  {s.head.map((h, i) => (
                    <th key={i} scope="col" className="px-3 py-2 text-sm font-medium text-muted">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {s.rows.map((r, i) => (
                  <tr key={i} className="border-b border-line last:border-0">
                    {r.map((c, j) => (
                      <td key={j} className={j === 0 ? "px-3 py-2 font-medium text-ink-2" : `px-3 py-2 ${looksGerman(c) ? "de" : ""}`}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {s.caption && <p className="text-sm text-muted">{s.caption}</p>}
        </section>
      );
    case "blocks":
      return (
        <section className="space-y-4">
          {s.title && <h3 className="serif text-[20px] font-medium">{s.title}</h3>}
          <div className="space-y-5 rounded-[3px] border border-line bg-surface p-4 sm:p-5">
            {s.sentences.map((x, i) => (
              <SentenceBlocks key={i} blocks={x.blocks} en={x.en} />
            ))}
            <div className="border-t border-line pt-3">
              <BlockLegend />
            </div>
          </div>
          {s.caption && <p className="text-sm text-muted">{s.caption}</p>}
        </section>
      );
    case "pattern":
      return (
        <section className="space-y-3">
          {s.title && <h3 className="serif text-[20px] font-medium">{s.title}</h3>}
          <p className="rounded-[3px] border border-brand/30 bg-brand-soft px-4 py-3 font-medium text-brand-strong">{s.formula}</p>
          <ul className="space-y-2">
            {s.examples.map(([de, en]) => (
              <li key={de} className="flex items-start gap-3">
                <SpeakButton text={de} />
                <div className="pt-0.5">
                  <p className="de text-[17px]">{de}</p>
                  <p className="text-sm text-muted">{en}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      );
    case "mistakes":
      return (
        <section className="space-y-3">
          <h3 className="serif text-[20px] font-medium">{s.title ?? "Common mistakes"}</h3>
          <ul className="space-y-2">
            {s.items.map((m) => (
              <li key={m.wrong} className="rounded-[3px] border border-line bg-surface p-4">
                <p className="de flex items-start gap-2 text-bad line-through decoration-1">
                  <X className="mt-1 size-4 shrink-0" aria-hidden /> {m.wrong}
                </p>
                <p className="de mt-1 flex items-start gap-2 text-good">
                  <Check className="mt-1 size-4 shrink-0" aria-hidden /> {m.right}
                </p>
                <p className="mt-2 text-sm text-ink-2">{m.why}</p>
              </li>
            ))}
          </ul>
        </section>
      );
  }
}

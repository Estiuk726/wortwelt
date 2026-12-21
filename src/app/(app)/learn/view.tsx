"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { Check, Bookmark, Clock } from "lucide-react";
import { LEVELS } from "@/content/curriculum";
import type { CefrLevel, Unit } from "@/content/types";
import { useLearner } from "@/components/learner";
import { PageHeader, Segmented, Progress } from "@/components/ui";
import { Wortel } from "@/components/wortel";
import { Vignette, UNIT_ART } from "@/components/illustrations";
import { cx } from "@/lib/client/api";
import type { LearnerState } from "@/lib/types";

type UnitStatus = "completed" | "current" | "started" | "open";

export function LearnView() {
  const { state } = useLearner();
  const nextLevel = state?.nextLessonId?.startsWith("a2") ? "A2" : "A1";
  const [level, setLevel] = useState<CefrLevel>(nextLevel);
  const [onlyBookmarks, setOnlyBookmarks] = useState(false);
  const L = LEVELS.find((l) => l.id === level)!;
  const currentUnit = L.units.find((u) => u.lessons.some((l) => l.id === state?.nextLessonId))?.id ?? null;
  const [picked, setPicked] = useState<string | null>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  if (!state) return null;
  const done = L.units.flatMap((u) => u.lessons).filter((l) => state.lessons[l.id]?.status === "completed").length;
  const total = L.units.reduce((n, u) => n + u.lessons.length, 0);
  const selectedId = picked && L.units.some((u) => u.id === picked) ? picked : currentUnit ?? L.units[0].id;
  const selected = L.units.find((u) => u.id === selectedId)!;

  const statusOf = (u: Unit): UnitStatus => {
    const ud = u.lessons.filter((l) => state.lessons[l.id]?.status === "completed").length;
    if (ud === u.lessons.length) return "completed";
    if (u.id === currentUnit) return "current";
    if (ud > 0) return "started";
    return "open";
  };

  const units = L.units.filter((u) => !onlyBookmarks || u.lessons.some((l) => state.lessons[l.id]?.bookmarked));
  const pick = (id: string) => {
    setPicked(id);
    if (window.matchMedia("(max-width: 1023px)").matches) requestAnimationFrame(() => detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  return (
    <div>
      <PageHeader
        title={`${L.id}, ${L.units.length} booklets`}
        description={`${L.description} Work through them in order, or open any of them early. Nothing is locked.`}
        actions={<Segmented label="Level" value={level} onChange={(v) => { setLevel(v); setPicked(null); }} options={LEVELS.map((l) => ({ value: l.id, label: l.id }))} />}
      />

      <div className="mb-10 flex flex-wrap items-end gap-x-10 gap-y-4 border-y-[1.5px] border-ink py-4">
        <p className="flex items-baseline gap-2">
          <span className="display text-[44px] tabular-nums">{done}</span>
          <span className="text-[15px] font-medium text-ink-2">of {total} lessons done</span>
        </p>
        <Progress value={done / total} className="mb-3 max-w-[240px] flex-1" label={`${level} progress`} />
        <label className="mb-2 ml-auto flex items-center gap-2 text-[15px]">
          <input type="checkbox" checked={onlyBookmarks} onChange={(e) => setOnlyBookmarks(e.target.checked)} className="size-4 accent-[var(--ink)]" /> Only bookmarked
        </label>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
        <ol className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 xl:grid-cols-4" aria-label={`${level} units`}>
          {units.map((u) => {
            const st = statusOf(u);
            const ud = u.lessons.filter((l) => state.lessons[l.id]?.status === "completed").length;
            const isSel = u.id === selectedId;
            return (
              <li key={u.id}>
                <button onClick={() => pick(u.id)} aria-pressed={isSel} aria-label={`Unit ${u.number}: ${u.title}. ${st === "completed" ? "Finished." : `${ud} of ${u.lessons.length} lessons done.`}`} className="group block w-full text-left">
                  <Cover unit={u} level={level} status={st} selected={isSel} done={ud} />
                </button>
              </li>
            );
          })}
        </ol>

        <div ref={detailRef} className="scroll-mt-20 lg:sticky lg:top-10 lg:self-start">
          <UnitDetail unit={selected} status={statusOf(selected)} state={state} onlyBookmarks={onlyBookmarks} />
        </div>
      </div>

      <section className="mt-16 border-t-[1.5px] border-ink pt-6">
        <h2 className="display text-[30px]">After {L.id} you can</h2>
        <ul className="mt-4 grid gap-x-10 gap-y-2 text-[16px] text-ink-2 sm:grid-cols-2">
          {L.canDo.map((c) => (
            <li key={c} className="flex gap-3 border-b border-line pb-2">
              <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={3} aria-hidden /> {c}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Cover({ unit: u, level, status, selected, done }: { unit: Unit; level: string; status: UnitStatus; selected: boolean; done: number }) {
  const a2 = level === "A2";
  const finished = status === "completed";
  return (
    <div className="relative">
      <div
        className={cx(
          "relative aspect-[3/4] border-[1.5px] border-[#1e2023] p-2 transition-transform duration-150 group-hover:-translate-y-1",
          a2 ? "bg-[#1f4bb8] text-white" : "bg-butter text-[#1e2023]",
          selected && "-translate-y-1 shadow-[5px_5px_0_var(--ink)]",
        )}
      >
        <div className={cx("flex h-full flex-col border p-2.5", a2 ? "border-white/60" : "border-[#1e2023]/70")}>
          <p className="text-[12px] font-semibold">Heft {u.number}</p>
          <p lang="en" className="mt-1.5 hyphens-auto break-words text-[15px] font-bold leading-[1.1] tracking-[-0.01em] xl:text-[16px]">{u.title}</p>
          <div className={cx("mt-auto grid size-[58px] place-items-center self-center rounded-full", a2 ? "bg-white" : "bg-white/70")}>
            <Vignette name={UNIT_ART[u.id]} size={44} />
          </div>
          <div className="mt-2 flex gap-1" aria-hidden>
            {u.lessons.map((_, i) => (
              <span key={i} className={cx("h-1.5 flex-1 border", a2 ? "border-white" : "border-[#1e2023]", i < done && (a2 ? "bg-white" : "bg-[#1e2023]"))} />
            ))}
          </div>
        </div>
        {finished && (
          <span className="absolute -right-3 -top-3 grid size-12 rotate-[-12deg] place-items-center rounded-full border-2 border-accent bg-paper text-[11px] font-bold uppercase leading-none text-accent" aria-hidden>
            fertig
          </span>
        )}
      </div>
      <p className={cx("mt-2 text-[13px]", status === "current" ? "font-semibold text-accent" : "text-muted")}>
        {status === "current" ? "You're here" : finished ? "Finished" : done ? `${done} of ${u.lessons.length} done` : `${u.lessons.length} lessons`}
      </p>
    </div>
  );
}

function UnitDetail({ unit: u, status, state, onlyBookmarks }: { unit: Unit; status: UnitStatus; state: LearnerState; onlyBookmarks: boolean }) {
  const lessons = u.lessons.filter((l) => !onlyBookmarks || state.lessons[l.id]?.bookmarked);
  return (
    <section className="sheet p-5" aria-labelledby="unit-detail">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[13px] font-semibold text-muted">Heft {u.number}</p>
          <h2 id="unit-detail" className="display mt-1 text-[30px]">
            {u.title}
          </h2>
        </div>
        {status === "current" && <Wortel pose="backpack" size={78} className="-mt-2 shrink-0" title="Wortel is waiting at your current unit" />}
      </div>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{u.description}</p>
      <ol className="mt-4 border-t-[1.5px] border-ink">
        {lessons.map((l, i) => {
          const p = state.lessons[l.id];
          const isNext = state.nextLessonId === l.id;
          const fin = p?.status === "completed";
          return (
            <li key={l.id} className="border-b border-line">
              <Link href={`/learn/${l.id}`} className={cx("flex items-start gap-3 py-3 hover:bg-surface-2", isNext && "bg-butter-soft/70")}>
                <span className={cx("mt-0.5 grid size-6 shrink-0 place-items-center border-[1.5px] text-[12px] font-bold", fin ? "border-accent text-accent" : "border-ink")}>
                  {fin ? <Check className="size-4" strokeWidth={3} aria-label="Finished" /> : i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold leading-snug">{l.title}</span>
                  <span className="mt-0.5 flex flex-wrap items-center gap-x-3 text-[13px] text-muted">
                    <span>{l.topic}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3" aria-hidden /> {l.minutes} min
                    </span>
                    {fin && <span>best {Math.round(p.bestScore * 100)}%</span>}
                  </span>
                </span>
                {isNext && <span className="shrink-0 text-[13px] font-semibold text-accent">next</span>}
                {p?.bookmarked && <Bookmark className="size-4 shrink-0 fill-current text-warn" aria-label="Bookmarked" />}
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

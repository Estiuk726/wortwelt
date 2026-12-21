"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useLearner } from "./learner";
import { Wortel, type WortelPose } from "./wortel";
import { ACHIEVEMENT_BY_KEY } from "@/content/achievements";

const MILESTONES = [3, 7, 14, 21, 30, 50, 100, 150, 200, 365];

/**
 * Wortel shows up when something real happens during a session: the daily goal is reached,
 * a streak milestone is hit, or an achievement is earned. It compares fresh learner state
 * with what it saw before, so nothing fires on page load.
 */
export function WortelMoments() {
  const { state } = useLearner();
  const prev = useRef<{ goal: boolean; streak: number; ach: Set<string> } | null>(null);
  const [moment, setMoment] = useState<{ pose: WortelPose; title: string; text: string } | null>(null);

  useEffect(() => {
    if (!state) return;
    const now = { goal: state.today.goalMet, streak: state.streak.current, ach: new Set(state.achievements.map((a) => a.key)) };
    const p = prev.current;
    prev.current = now;
    if (!p) return;
    const newAch = [...now.ach].find((k) => !p.ach.has(k));
    if (now.streak > p.streak && MILESTONES.includes(now.streak)) {
      setMoment({ pose: "backpack", title: `${now.streak} days in a row`, text: "Same time tomorrow?" });
    } else if (now.goal && !p.goal) {
      setMoment({ pose: "celebrating", title: "Goal reached", text: "That's today done. Gut gemacht." });
    } else if (newAch && ACHIEVEMENT_BY_KEY[newAch]) {
      const a = ACHIEVEMENT_BY_KEY[newAch];
      setMoment({ pose: "celebrating", title: a.title, text: a.description });
    }
  }, [state]);

  return (
    <AnimatePresence>
      {moment && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          className="fixed bottom-20 right-4 z-40 flex w-[320px] items-center gap-3 rounded-[3px] border-[1.5px] border-ink bg-butter p-3 pr-4 text-[#1e2023] lg:bottom-6 lg:right-6"
          role="status"
        >
          <Wortel pose={moment.pose} size={84} />
          <div className="min-w-0 flex-1">
            <p className="display text-[20px] leading-tight">{moment.title}</p>
            <p className="mt-0.5 text-sm">{moment.text}</p>
          </div>
          <button onClick={() => setMoment(null)} className="self-start rounded-md p-1 text-muted hover:text-ink" aria-label="Close">
            <X className="size-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

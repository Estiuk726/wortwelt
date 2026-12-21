"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { LearnerState } from "@/lib/types";
import { api } from "@/lib/client/api";

interface Ctx {
  state: LearnerState | null;
  refresh: () => Promise<LearnerState | null>;
}
const LearnerCtx = createContext<Ctx>({ state: null, refresh: async () => null });
export const useLearner = () => useContext(LearnerCtx);

export function LearnerProvider({ initial, children }: { initial: LearnerState; children: ReactNode }) {
  const [state, setState] = useState<LearnerState | null>(initial);
  const inflight = useRef<Promise<LearnerState | null> | null>(null);
  const refresh = useCallback(async () => {
    if (inflight.current) return inflight.current;
    inflight.current = api<LearnerState>("/api/state")
      .then((s) => {
        setState(s);
        return s;
      })
      .catch(() => null)
      .finally(() => {
        inflight.current = null;
      });
    return inflight.current;
  }, []);
  // Keep the state fresh when the learner comes back to the tab.
  useEffect(() => {
    const onVis = () => document.visibilityState === "visible" && refresh();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [refresh]);
  return <LearnerCtx.Provider value={{ state, refresh }}>{children}</LearnerCtx.Provider>;
}

/**
 * Counts real study time: the tab must be visible and the learner must have interacted
 * (key, pointer, scroll) within the last 60 seconds. Sent to the server in small batches.
 */
export function ActivityTracker() {
  const { refresh } = useLearner();
  useEffect(() => {
    let lastInput = Date.now();
    let pending = 0;
    const mark = () => (lastInput = Date.now());
    const evs = ["keydown", "pointerdown", "scroll", "touchstart"] as const;
    evs.forEach((e) => window.addEventListener(e, mark, { passive: true }));
    const tick = setInterval(() => {
      if (document.visibilityState === "visible" && Date.now() - lastInput < 60_000) pending += 10;
    }, 10_000);
    const flush = (beacon = false) => {
      if (pending <= 0) return;
      const seconds = Math.min(120, pending);
      pending = 0;
      const body = JSON.stringify({ seconds });
      if (beacon && navigator.sendBeacon) navigator.sendBeacon("/api/activity", new Blob([body], { type: "application/json" }));
      else fetch("/api/activity", { method: "POST", headers: { "Content-Type": "application/json" }, body }).then(() => refresh()).catch(() => {});
    };
    const sender = setInterval(() => flush(), 60_000);
    const onHide = () => document.visibilityState === "hidden" && flush(true);
    document.addEventListener("visibilitychange", onHide);
    return () => {
      evs.forEach((e) => window.removeEventListener(e, mark));
      clearInterval(tick);
      clearInterval(sender);
      document.removeEventListener("visibilitychange", onHide);
      flush(true);
    };
  }, [refresh]);
  return null;
}

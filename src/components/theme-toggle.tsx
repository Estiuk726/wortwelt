"use client";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/shell";

/** Light/dark switch for pages outside the app shell (landing, log in, sign up). */
export function ThemeToggle() {
  const { dark, toggle } = useTheme();
  const opt = (on: boolean) =>
    `flex items-center gap-1.5 px-2.5 py-1.5 text-[14px] font-semibold ${on ? "bg-[#1e2023] text-[#fffdf5] dark:bg-[#ecebe6] dark:text-[#17181a]" : "hover:bg-[#1e2023]/10 dark:hover:bg-white/10"}`;
  return (
    <div role="group" aria-label="Colour theme" className="inline-flex overflow-hidden rounded-[3px] border-[1.5px] border-current">
      <button type="button" aria-pressed={!dark} onClick={() => dark && toggle()} className={opt(!dark)}>
        <Sun size={15} aria-hidden /> <span className="hidden sm:inline">Light</span>
        <span className="sr-only sm:hidden">Light</span>
      </button>
      <button type="button" aria-pressed={dark} onClick={() => !dark && toggle()} className={opt(dark)}>
        <Moon size={15} aria-hidden /> <span className="hidden sm:inline">Dark</span>
        <span className="sr-only sm:hidden">Dark</span>
      </button>
    </div>
  );
}

"use client";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/shell";

/**
 * Light/dark switch for pages outside the app shell (landing, log in, sign up).
 * Position comes from the `dark` class on <html>, set before first paint, so it never jumps on load.
 */
export function ThemeToggle() {
  const { dark, toggle } = useTheme();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      onClick={(e) => toggle(e.currentTarget)}
      className="group inline-flex items-center gap-2.5 rounded-[3px] py-1 text-[14px] font-semibold outline-offset-4"
    >
      <span className="relative block h-[30px] w-[58px] shrink-0 rounded-[3px] border-[1.5px] border-[#1e2023] bg-paper dark:border-[#ecebe6]">
        {/* the end the knob isn't covering shows the other option */}
        <Sun size={13} aria-hidden className="absolute left-[7px] top-1/2 -translate-y-1/2 opacity-40" />
        <Moon size={13} aria-hidden className="absolute right-[7px] top-1/2 -translate-y-1/2 opacity-40" />
        <span className="absolute left-[2px] top-[2px] block h-[23px] w-[25px] overflow-hidden rounded-[2px] border-[1.5px] border-[#1e2023] bg-butter text-[#1e2023] transition-[transform,background-color] duration-[600ms] ease-[cubic-bezier(.6,0,.3,1)] group-hover:bg-[#ffdd55] motion-reduce:transition-none dark:translate-x-[27px] dark:bg-[#c9d4ff] dark:group-hover:bg-[#d8e0ff]">
          {/* the sun sets below the edge, then the moon rises into place (and the other way round) */}
          <Sun size={14} strokeWidth={2.25} aria-hidden className="absolute inset-0 m-auto transition-[transform,opacity] delay-200 duration-[600ms] dark:delay-0 ease-[cubic-bezier(.6,0,.3,1)] motion-reduce:transition-none dark:translate-y-[150%] dark:rotate-90 dark:opacity-0" />
          <Moon size={14} strokeWidth={2.25} aria-hidden className="absolute inset-0 m-auto translate-y-[150%] -rotate-45 opacity-0 transition-[transform,opacity] delay-0 duration-[600ms] dark:delay-200 ease-[cubic-bezier(.6,0,.3,1)] motion-reduce:transition-none dark:translate-y-0 dark:rotate-0 dark:opacity-100" />
        </span>
      </span>
      <span className="hidden w-[2.6em] text-left sm:inline" aria-hidden>
        <span className="dark:hidden">Light</span>
        <span className="hidden dark:inline">Dark</span>
      </span>
    </button>
  );
}

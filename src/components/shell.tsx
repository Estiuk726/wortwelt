"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Home, Highlighter, BookOpen, Dumbbell, Library, Headphones, MessageCircle, BarChart3, Settings, Flame, Moon, Sun, LogOut, MoreHorizontal, X } from "lucide-react";
import { cx, api } from "@/lib/client/api";
import { useLearner } from "./learner";
import { WortelMark } from "./wortel";
import { WortelMoments } from "./moments";

const NAV = [
  { href: "/home", label: "Home", icon: Home },
  { href: "/learn", label: "Learn", icon: BookOpen },
  { href: "/practice", label: "Practice", icon: Dumbbell },
  { href: "/vocabulary", label: "Vocabulary", icon: Library },
  { href: "/wortfuerwort", label: "Wort für Wort", icon: Highlighter },
  { href: "/immersion", label: "Immersion", icon: Headphones },
  { href: "/tutor", label: "AI Tutor", icon: MessageCircle },
  { href: "/progress", label: "Progress", icon: BarChart3 },
];
const MOBILE_MAIN = NAV.slice(0, 4);
const MOBILE_MORE = [...NAV.slice(4), { href: "/settings", label: "Settings", icon: Settings }];

export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link href="/home" className="flex items-center gap-2" aria-label="Wortwelt home">
      <WortelMark size={34} />
      <span className={cx("display text-[27px] leading-none", onDark ? "text-[#1e2023] dark:text-[#ecebe6]" : "text-ink")}>Wortwelt</span>
    </Link>
  );
}

export function useTheme() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  /** Switches theme. Night falls (or day breaks) as a circle spreading out from the control that was pressed. */
  const toggle = (from?: Element | null) => {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    const apply = () => {
      root.classList.toggle("dark", next);
      localStorage.setItem("wortwelt-theme", next ? "dark" : "light");
      setDark(next);
    };
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
    const el = from ?? (document.activeElement !== document.body ? document.activeElement : null);
    const box = el?.getBoundingClientRect();
    const x = box ? box.left + box.width / 2 : innerWidth - 48;
    const y = box ? box.top + box.height / 2 : 48;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.dataset.themeShift = next ? "dusk" : "dawn";
    const t = document.startViewTransition(() => flushSync(apply));
    t.ready.then(() => {
      const ease = "cubic-bezier(.6,0,.3,1)";
      root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, { duration: 900, easing: ease, pseudoElement: "::view-transition-new(root)" });
      // The page being left fades like the light at dusk, or brightens like dawn, while the new one spreads over it.
      root.animate(
        { filter: next ? ["none", "brightness(.72) saturate(.7) sepia(.25) hue-rotate(-12deg)"] : ["none", "brightness(1.15) saturate(1.15) sepia(.2)"] },
        { duration: 900, easing: ease, pseudoElement: "::view-transition-old(root)" },
      );
    });
    t.finished.finally(() => delete root.dataset.themeShift);
  };
  return { dark, toggle };
}

function TodayWidget() {
  const { state } = useLearner();
  if (!state) return null;
  const goal = state.profile.dailyGoalMinutes;
  const mins = Math.floor(state.today.seconds / 60);
  return (
    <Link href="/progress" className="block border-t-[1.5px] border-current px-1 pt-3 text-sm leading-snug hover:opacity-80">
      <p className="flex items-baseline justify-between font-semibold">
        <span>Today</span>
        <span className="tabular-nums">
          {Math.min(mins, 999)} / {goal} min
        </span>
      </p>
      <div className="mt-1.5 h-[5px] bg-[#1e2023]/15 dark:bg-white/15" aria-hidden>
        <div className="h-full bg-[#1e2023] dark:bg-butter" style={{ width: `${Math.min(1, mins / goal) * 100}%` }} />
      </div>
      <p className="mt-2 flex items-center gap-1 opacity-75">
        <Flame className="size-3.5" aria-hidden />
        {state.streak.current === 1 ? "1 day in a row" : `${state.streak.current} days in a row`}
      </p>
    </Link>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const { state } = useLearner();
  const { dark, toggle } = useTheme();
  const [more, setMore] = useState(false);
  useEffect(() => setMore(false), [path]);
  const active = (href: string) => path === href || path.startsWith(href + "/");

  async function logout() {
    await api("/api/auth/logout", { body: {} }).catch(() => {});
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="min-h-dvh lg:pl-[232px]">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-[3px] focus:bg-surface focus:px-3 focus:py-2">
        Skip to content
      </a>
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[232px] flex-col border-r-[1.5px] border-[#1e2023] bg-butter px-4 py-5 text-[#1e2023] lg:flex dark:border-line dark:bg-[#1f2023] dark:text-[#ecebe6]">
        <div className="px-1">
          <Logo onDark />
          <p className="mt-1 pl-[42px] text-[13px] font-medium opacity-70">German, A1 to A2</p>
        </div>
        <nav className="mt-9 flex flex-col gap-0.5" aria-label="Main">
          {NAV.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={active(href) ? "page" : undefined}
              className={cx(
                "flex items-center gap-3 rounded-[3px] px-3 py-[7px] text-[16px] font-medium transition-colors",
                active(href) ? "bg-[#1e2023] text-butter dark:bg-butter dark:text-[#1e2023]" : "hover:bg-[#1e2023]/8 dark:hover:bg-white/8",
              )}
            >
              <Icon className="size-[18px]" strokeWidth={2.2} aria-hidden />
              {label}
              {href === "/practice" && state && state.dueCount > 0 && (
                <span className="ml-auto grid min-w-6 place-items-center rounded-[3px] bg-accent px-1.5 text-xs font-bold text-white" title={`${state.dueCount} words due`}>
                  {state.dueCount}
                </span>
              )}
            </Link>
          ))}
        </nav>
        <div className="mt-auto space-y-3">
          <TodayWidget />
          <div className="flex items-center gap-1 px-1">
            <Link href="/settings" aria-current={active("/settings") ? "page" : undefined} className={cx("flex min-w-0 flex-1 items-center gap-2 rounded-[3px] px-1.5 py-1.5 text-sm font-medium hover:bg-[#1e2023]/8 dark:hover:bg-white/8", active("/settings") && "underline underline-offset-4")}>
              <span className="grid size-7 shrink-0 place-items-center rounded-full border-[1.5px] border-current text-xs font-bold">{state?.user.name.slice(0, 1).toUpperCase()}</span>
              <span className="truncate">{state?.user.name}</span>
            </Link>
            <button onClick={(e) => toggle(e.currentTarget)} className="rounded-[3px] p-2 opacity-70 hover:bg-[#1e2023]/8 hover:opacity-100 dark:hover:bg-white/8" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>
              {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>
            <button onClick={logout} className="rounded-[3px] p-2 opacity-70 hover:bg-[#1e2023]/8 hover:opacity-100 dark:hover:bg-white/8" aria-label="Log out">
              <LogOut className="size-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b-[1.5px] border-[#1e2023] bg-butter px-4 text-[#1e2023] lg:hidden dark:border-line dark:bg-[#1f2023] dark:text-[#ecebe6]">
        <Logo onDark />
        {state && (
          <Link href="/progress" className="flex items-center gap-3 text-sm">
            <span className="flex items-center gap-1">
              <Flame className="size-4" aria-hidden />
              {state.streak.current}
            </span>
            <span className="font-semibold tabular-nums" aria-label="Minutes studied today">
              {Math.floor(state.today.seconds / 60)}/{state.profile.dailyGoalMinutes} min
            </span>
          </Link>
        )}
      </header>

      <WortelMoments />
      <main id="main" className="relative mx-auto min-h-dvh w-full max-w-[1100px] pb-28 pl-8 pr-4 pt-7 before:pointer-events-none before:absolute before:inset-y-0 before:left-4 before:w-[1.5px] before:bg-[var(--margin)] sm:pl-12 sm:pr-6 sm:before:left-6 lg:pb-16 lg:pl-16 lg:pr-10 lg:pt-12 lg:before:left-9">
        {children}
      </main>

      {/* Mobile bottom nav */}
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t-[1.5px] border-ink bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden" aria-label="Main">
        <div className="grid grid-cols-5">
          {MOBILE_MAIN.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} aria-current={active(href) ? "page" : undefined} className={cx("flex flex-col items-center gap-0.5 border-t-[3px] py-2 text-[11px]", active(href) ? "border-butter font-bold text-ink" : "border-transparent text-muted")}>
              <Icon className="size-5" aria-hidden />
              {label === "Vocabulary" ? "Words" : label}
            </Link>
          ))}
          <button onClick={() => setMore(true)} className={cx("flex flex-col items-center gap-0.5 border-t-[3px] py-2 text-[11px]", MOBILE_MORE.some((m) => active(m.href)) ? "border-butter font-bold text-ink" : "border-transparent text-muted")} aria-expanded={more}>
            <MoreHorizontal className="size-5" aria-hidden />
            More
          </button>
        </div>
      </nav>
      {more && (
        <div className="fixed inset-0 z-40 bg-ink/30 lg:hidden" onClick={() => setMore(false)}>
          <div className="absolute inset-x-0 bottom-0 border-t-[1.5px] border-ink bg-surface p-4 pb-[calc(env(safe-area-inset-bottom)+16px)]" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="More">
            <div className="mb-2 flex items-center justify-between">
              <p className="font-semibold">More</p>
              <button onClick={() => setMore(false)} aria-label="Close" className="rounded-md p-1 text-muted">
                <X className="size-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {MOBILE_MORE.map(({ href, label, icon: Icon }) => (
                <Link key={href} href={href} className="flex items-center gap-2 rounded-[3px] border-[1.5px] border-line-strong px-3 py-3 text-sm">
                  <Icon className="size-4 text-brand" aria-hidden /> {label}
                </Link>
              ))}
              <button onClick={(e) => toggle(e.currentTarget)} className="flex items-center gap-2 rounded-[3px] border-[1.5px] border-line-strong px-3 py-3 text-sm">
                {dark ? <Sun className="size-4 text-brand" /> : <Moon className="size-4 text-brand" />} {dark ? "Light mode" : "Dark mode"}
              </button>
              <button onClick={logout} className="flex items-center gap-2 rounded-[3px] border-[1.5px] border-line-strong px-3 py-3 text-sm">
                <LogOut className="size-4 text-brand" /> Log out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

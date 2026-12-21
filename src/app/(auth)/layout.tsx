import { Suspense } from "react";
import { BrandLink, InterlinearSentence } from "@/components/brand";
import { Wortel } from "@/components/wortel";
import { ThemeToggle } from "@/components/theme-toggle";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1fr_1fr]">
      <div className="relative flex flex-col py-8 pl-12 pr-6 before:pointer-events-none before:absolute before:inset-y-0 before:left-6 before:w-[1.5px] before:bg-[var(--margin)] sm:pl-16 sm:pr-12">
        <div className="flex items-center justify-between gap-4">
          <BrandLink />
          <ThemeToggle />
        </div>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
          <Suspense>{children}</Suspense>
        </div>
      </div>
      <aside className="relative hidden flex-col justify-between border-l-[1.5px] border-[#1e2023] bg-butter px-14 py-14 text-[#1e2023] lg:flex dark:border-line dark:bg-[#1f2023] dark:text-[#ecebe6]">
        <p className="text-[15px] font-semibold">Wort für Wort, in miniature</p>
        <div>
          <InterlinearSentence
            words={[
              ["Morgen", "tomorrow"],
              ["zeige", "show", "var(--ink)"],
              ["ich", "I"],
              ["dir", "(to) you", "var(--dat)"],
              ["die Stadt.", "the city", "var(--akk)"],
            ]}
          />
          <p className="mt-8 max-w-[44ch] text-[17px] leading-relaxed">
            The verb comes second, even when the sentence starts with <span className="de italic">Morgen</span>. <span className="de italic">Dir</span> is dative because it's the person receiving something; <span className="de italic">die Stadt</span> is the thing being shown, so it's accusative.
          </p>
        </div>
        <div className="flex items-end justify-between gap-6">
          <p className="max-w-[34ch] text-[15px] leading-snug opacity-80">Any German sentence in the course can be opened up like this, one word at a time.</p>
          <Wortel pose="pointing" size={130} title="Wortel the fox" />
        </div>
      </aside>
    </div>
  );
}

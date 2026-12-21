import Link from "next/link";
import { WortelMark } from "./wortel";

/** Logo for pages outside the app shell. */
export function BrandLink({ href = "/", onDark = false }: { href?: string; onDark?: boolean }) {
  return (
    <Link href={href} className="flex items-center gap-2" aria-label="Wortwelt home">
      <WortelMark size={36} />
      <span className={`display text-[27px] leading-none ${onDark ? "text-[#fffcf6]" : "text-ink"}`}>Wortwelt</span>
    </Link>
  );
}

/** A sentence with English under each word: the Wort für Wort idea in miniature. */
export function InterlinearSentence({ words, className = "", onDark = false }: { words: [string, string, string?][]; className?: string; onDark?: boolean }) {
  return (
    <p className={`flex flex-wrap gap-x-3 gap-y-3 ${className}`}>
      {words.map(([de, en, color], i) => (
        <span key={i} className="flex flex-col items-center">
          <span className="de text-[30px] leading-tight sm:text-[40px]" style={{ textDecoration: color ? "underline" : undefined, textDecorationColor: color, textDecorationThickness: 3, textUnderlineOffset: 8 }}>
            {de}
          </span>
          <span className={`mt-1.5 text-[12.5px] ${onDark ? "text-[#fffcf6]/70" : "opacity-70"}`}>{en}</span>
        </span>
      ))}
    </p>
  );
}

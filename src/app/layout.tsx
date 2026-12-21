import type { Metadata, Viewport } from "next";
import { Jost, Literata } from "next/font/google";
import "./globals.css";

const ui = Jost({ subsets: ["latin", "latin-ext"], variable: "--font-ui", display: "swap" });
const serif = Literata({ subsets: ["latin", "latin-ext"], variable: "--font-serif", display: "swap", style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: { default: "Wortwelt: German from A1 to A2", template: "%s · Wortwelt" },
  description: "A structured German course for A1 and A2: lessons, grammar, vocabulary with spaced repetition, listening, speaking and writing practice.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfcfa" },
    { media: "(prefers-color-scheme: dark)", color: "#17181a" },
  ],
};

// Applies the saved theme before first paint to avoid a flash.
const themeScript = `try{var t=localStorage.getItem("wortwelt-theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${ui.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh bg-paper text-ink">{children}</body>
    </html>
  );
}

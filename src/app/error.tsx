"use client";
import { useEffect, useState } from "react";

/** Catches errors outside the app pages, including the app layout, which loads the learner's data. */
export default function RootError() {
  const [dbDown, setDbDown] = useState(false);
  // Server error details are hidden from the browser in production, so ask the health check instead.
  useEffect(() => {
    fetch("/api/health", { cache: "no-store" })
      .then((r) => r.json())
      .then((h: { ok?: boolean }) => setDbDown(h.ok === false))
      .catch(() => {});
  }, []);
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-6">
      <h1 className="serif text-[22px] font-medium">{dbDown ? "Wortwelt can't reach its database right now." : "Something went wrong."}</h1>
      <p className="mt-1 text-muted">{dbDown ? "Your saved progress isn't lost, but it can't be loaded until the database is back. Please try again later." : "Try loading the page again."}</p>
      <button onClick={() => window.location.reload()} className="mt-5 self-start rounded-[3px] bg-brand px-4 py-2 font-medium text-brand-ink">
        Try again
      </button>
    </div>
  );
}

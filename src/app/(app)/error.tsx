"use client";
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto max-w-md py-16">
      <h1 className="serif text-[22px] font-medium">Something went wrong on this page.</h1>
      <p className="mt-1 text-muted">Your progress is saved. Try loading the page again.</p>
      <button onClick={reset} className="mt-5 rounded-[3px] bg-brand px-4 py-2 font-medium text-brand-ink">
        Try again
      </button>
    </div>
  );
}

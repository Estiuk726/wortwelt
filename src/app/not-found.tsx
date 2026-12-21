import Link from "next/link";
export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-6">
      <p className="de text-5xl">Hoppla.</p>
      <h1 className="mt-4 serif text-[22px] font-medium">This page doesn't exist.</h1>
      <p className="mt-1 text-muted">The link may be old, or the lesson may have moved.</p>
      <Link href="/home" className="mt-6 text-brand hover:underline">
        Back to home
      </Link>
    </div>
  );
}

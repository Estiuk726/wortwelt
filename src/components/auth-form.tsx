"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { api } from "@/lib/client/api";
import { Button, Field, Input, Notice } from "./ui";

function useSubmit() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await fn();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  return { busy, error, run };
}

const safeNext = (n: string | null) => (n && n.startsWith("/") && !n.startsWith("//") ? n : "/home");

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const { busy, error, run } = useSubmit();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    run(async () => {
      await api("/api/auth/login", { body: { email, password } });
      router.push(safeNext(params.get("next")));
      router.refresh();
    });
  };
  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <h1 className="display text-[28px] leading-tight">Log in</h1>
      {error && <Notice tone="bad">{error}</Notice>}
      <Field label="Email" htmlFor="email">
        <Input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </Field>
      <Field label="Password" htmlFor="password">
        <Input id="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
      </Field>
      <Button type="submit" loading={busy} className="w-full" size="lg">
        Log in
      </Button>
      <div className="flex justify-between text-sm">
        <Link href="/forgot-password" className="text-muted hover:text-ink">
          Forgot your password?
        </Link>
        <Link href="/register" className="font-medium text-brand hover:underline">
          Create an account
        </Link>
      </div>
    </form>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const { busy, error, run } = useSubmit();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    run(async () => {
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      await api("/api/auth/register", { body: { name, email, password, timezone } });
      router.push("/welcome");
      router.refresh();
    });
  };
  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <h1 className="display text-[28px] leading-tight">Create your account</h1>
      {error && <Notice tone="bad">{error}</Notice>}
      <Field label="Your name" htmlFor="name">
        <Input id="name" autoComplete="given-name" required value={name} onChange={(e) => setName(e.target.value)} />
      </Field>
      <Field label="Email" htmlFor="email">
        <Input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </Field>
      <Field label="Password" htmlFor="password" hint="At least 8 characters.">
        <Input id="password" type="password" autoComplete="new-password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} />
      </Field>
      <Button type="submit" loading={busy} className="w-full" size="lg">
        Create account
      </Button>
      <p className="text-center text-sm text-muted">
        Already learning with us?{" "}
        <Link href="/login" className="font-medium text-brand hover:underline">
          Log in
        </Link>
      </p>
    </form>
  );
}

export function ForgotForm() {
  const { busy, error, run } = useSubmit();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState<null | "sent" | "logged" | "unconfigured">(null);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    run(async () => {
      const r = await api<{ delivery: "sent" | "logged" | "unconfigured" }>("/api/auth/forgot", { body: { email } });
      setDone(r.delivery);
    });
  };
  if (done)
    return (
      <div className="space-y-4">
        <h1 className="display text-[28px] leading-tight">Check your inbox</h1>
        {done === "sent" && <p className="text-ink-2">If an account exists for {email}, we've sent a link to reset the password. It's valid for one hour.</p>}
        {done === "logged" && (
          <Notice tone="warn" title="Email isn't configured on this server">
            This is a development setup without SMTP, so no email was sent. If the account exists, the reset link was printed in the server console.
          </Notice>
        )}
        {done === "unconfigured" && (
          <Notice tone="warn" title="Email isn't configured on this server">
            Password-reset emails can't be sent until the administrator sets SMTP_URL. Please contact them for help.
          </Notice>
        )}
        <Link href="/login" className="inline-block text-sm font-medium text-brand hover:underline">
          Back to log in
        </Link>
      </div>
    );
  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <h1 className="display text-[28px] leading-tight">Reset your password</h1>
      <p className="text-sm text-muted">Enter the email you signed up with and we'll send you a reset link.</p>
      {error && <Notice tone="bad">{error}</Notice>}
      <Field label="Email" htmlFor="email">
        <Input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </Field>
      <Button type="submit" loading={busy} className="w-full" size="lg">
        Send reset link
      </Button>
      <Link href="/login" className="block text-center text-sm text-muted hover:text-ink">
        Back to log in
      </Link>
    </form>
  );
}

export function ResetForm() {
  const router = useRouter();
  const params = useSearchParams();
  const token = params.get("token") ?? "";
  const { busy, error, run } = useSubmit();
  const [password, setPassword] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    run(async () => {
      await api("/api/auth/reset", { body: { token, password } });
      router.push("/home");
      router.refresh();
    });
  };
  if (!token)
    return (
      <div className="space-y-3">
        <h1 className="display text-[28px] leading-tight">Link incomplete</h1>
        <p className="text-ink-2">This reset link is missing its token. Open the full link from your email, or request a new one.</p>
        <Link href="/forgot-password" className="text-sm font-medium text-brand hover:underline">
          Request a new link
        </Link>
      </div>
    );
  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <h1 className="display text-[28px] leading-tight">Choose a new password</h1>
      {error && <Notice tone="bad">{error}</Notice>}
      <Field label="New password" htmlFor="password" hint="At least 8 characters.">
        <Input id="password" type="password" autoComplete="new-password" minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} />
      </Field>
      <Button type="submit" loading={busy} className="w-full" size="lg">
        Save password and log in
      </Button>
    </form>
  );
}

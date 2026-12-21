"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Download, CheckCircle2, CircleAlert } from "lucide-react";
import { useLearner } from "@/components/learner";
import { useTheme } from "@/components/shell";
import { PageHeader, useMounted, Card, Field, Input, Select, Button, Segmented, Notice, Dialog, useToast } from "@/components/ui";
import { SpeakButton } from "@/components/german";
import { ALL_LESSONS } from "@/content/curriculum";
import { api } from "@/lib/client/api";

function Section({ title, desc, children }: { title: string; desc?: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line py-8 first:border-0 first:pt-0 md:grid-cols-[240px_1fr]">
      <div>
        <h2 className="font-semibold">{title}</h2>
        {desc && <p className="mt-1 text-sm text-muted">{desc}</p>}
      </div>
      <div className="max-w-lg space-y-4">{children}</div>
    </section>
  );
}

export function SettingsView() {
  const { state, refresh } = useLearner();
  const toast = useToast();
  const router = useRouter();
  const { dark, toggle } = useTheme();
  const [name, setName] = useState("");
  const [goal, setGoal] = useState(15);
  const [start, setStart] = useState("");
  const [rate, setRate] = useState(1);
  const [tz, setTz] = useState("UTC");
  const mounted = useMounted();
  const [busy, setBusy] = useState(false);
  const [pw, setPw] = useState({ current: "", next: "" });
  const [pwBusy, setPwBusy] = useState(false);
  const [pwMsg, setPwMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [del, setDel] = useState(false);
  const [delPw, setDelPw] = useState("");
  const [delErr, setDelErr] = useState<string | null>(null);

  useEffect(() => {
    if (!state) return;
    setName(state.user.name);
    setGoal(state.profile.dailyGoalMinutes);
    setStart(state.profile.startLesson ?? ALL_LESSONS[0].id);
    setRate(state.profile.ttsRate);
    setTz(state.profile.timezone);
  }, [state]);
  if (!state) return null;

  async function save() {
    setBusy(true);
    try {
      await api("/api/profile", { method: "PATCH", body: { name, dailyGoalMinutes: goal, startLesson: start, level: ALL_LESSONS.find((l) => l.id === start)?.level, ttsRate: rate, timezone: tz } });
      await refresh();
      toast("Settings saved", "good");
    } catch (e) {
      toast((e as Error).message, "bad");
    } finally {
      setBusy(false);
    }
  }

  async function changePw() {
    setPwBusy(true);
    setPwMsg(null);
    try {
      await api("/api/profile/password", { body: pw });
      setPw({ current: "", next: "" });
      setPwMsg({ ok: true, text: "Password changed." });
    } catch (e) {
      setPwMsg({ ok: false, text: (e as Error).message });
    } finally {
      setPwBusy(false);
    }
  }

  async function deleteAccount() {
    setDelErr(null);
    try {
      await api("/api/profile", { method: "DELETE", body: { password: delPw } });
      router.push("/");
      router.refresh();
    } catch (e) {
      setDelErr((e as Error).message);
    }
  }

  const browserTz = mounted ? Intl.DateTimeFormat().resolvedOptions().timeZone : tz;

  return (
    <div>
      <PageHeader title="Settings" description={state.user.email} />

      <Section title="Profile">
        <Field label="Name" htmlFor="name">
          <Input id="name" value={name} onChange={(e) => setName(e.target.value)} maxLength={60} />
        </Field>
      </Section>

      <Section title="Learning" desc="Your daily plan and the next recommended lesson use these.">
        <Field label="Daily goal" htmlFor="goal">
          <Select id="goal" value={goal} onChange={(e) => setGoal(Number(e.target.value))}>
            {[5, 10, 15, 20, 30, 45, 60].map((m) => (
              <option key={m} value={m}>
                {m} minutes
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Starting point" htmlFor="start" hint="Lessons before this one stay open. Change it if the course feels too easy or too hard.">
          <Select id="start" value={start} onChange={(e) => setStart(e.target.value)}>
            {ALL_LESSONS.map((l) => (
              <option key={l.id} value={l.id}>
                {l.level} · {l.title}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Explanation language" htmlFor="lang" hint="Explanations are written in English. The content model supports more languages; none are translated yet.">
          <Select id="lang" value="en" disabled>
            <option value="en">English</option>
          </Select>
        </Field>
        <Field label="Time zone" htmlFor="tz" hint="Used for your streak and daily goal.">
          <div className="flex gap-2">
            <Input id="tz" value={tz} onChange={(e) => setTz(e.target.value)} />
            {tz !== browserTz && (
              <Button variant="secondary" onClick={() => setTz(browserTz)}>
                Use {browserTz}
              </Button>
            )}
          </div>
        </Field>
      </Section>

      <Section title="Audio & display">
        <Field label={`Speech speed: ${rate.toFixed(2)}×`} htmlFor="rate" hint="Applies to all German audio. Listening lab items also have their own speed control.">
          <div className="flex items-center gap-3">
            <input id="rate" type="range" min={0.6} max={1.2} step={0.05} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="flex-1 accent-[var(--brand)]" />
            <SpeakButton text="Guten Tag! Wie geht es Ihnen heute?" opts={{ rate: rate / (state.profile.ttsRate || 1) }} />
          </div>
        </Field>
        <Field label="Theme" htmlFor="theme">
          <Segmented label="Theme" value={dark ? "dark" : "light"} onChange={(v) => (v === "dark") !== dark && toggle()} options={[{ value: "light", label: "Light" }, { value: "dark", label: "Dark" }]} />
        </Field>
      </Section>

      <div className="mb-2 flex justify-end border-t border-line pt-6 md:pl-[256px]">
        <Button onClick={save} loading={busy}>
          Save settings
        </Button>
      </div>

      <Section title="Password">
        <Field label="Current password" htmlFor="cur">
          <Input id="cur" type="password" autoComplete="current-password" value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} />
        </Field>
        <Field label="New password" htmlFor="new" hint="At least 8 characters.">
          <Input id="new" type="password" autoComplete="new-password" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} />
        </Field>
        {pwMsg && <Notice tone={pwMsg.ok ? "good" : "bad"}>{pwMsg.text}</Notice>}
        <Button variant="secondary" onClick={changePw} loading={pwBusy} disabled={!pw.current || pw.next.length < 8}>
          Change password
        </Button>
      </Section>

      <Section title="Services" desc="Optional features that depend on server configuration.">
        <div className="flex items-start gap-3 text-sm">
          {state.ai.configured ? <CheckCircle2 className="mt-0.5 size-4 text-good" /> : <CircleAlert className="mt-0.5 size-4 text-warn" />}
          <p>
            <span className="font-medium">AI tutor, conversation and writing correction: </span>
            {state.ai.configured ? `active (${state.ai.model}).` : "not configured. The server needs ANTHROPIC_API_KEY."}
          </p>
        </div>
        <div className="flex items-start gap-3 text-sm">
          {state.mail.configured ? <CheckCircle2 className="mt-0.5 size-4 text-good" /> : <CircleAlert className="mt-0.5 size-4 text-warn" />}
          <p>
            <span className="font-medium">Password-reset email: </span>
            {state.mail.configured ? "active." : "not configured. The server needs SMTP_URL."}
          </p>
        </div>
        <div className="flex items-start gap-3 text-sm">
          <CheckCircle2 className="mt-0.5 size-4 text-good" />
          <p>
            <span className="font-medium">Audio and speech recognition: </span>provided by your browser and device, so quality varies between them.
          </p>
        </div>
      </Section>

      <Section title="Your data">
        <a href="/api/profile/export" className="inline-flex h-10 items-center gap-2 rounded-[3px] border border-line-strong bg-surface px-4 text-[15px] font-medium hover:bg-surface-2">
          <Download className="size-4" /> Download my data (JSON)
        </a>
        <div>
          <Button variant="ghost" className="text-bad" onClick={() => setDel(true)}>
            Delete my account
          </Button>
        </div>
      </Section>

      <Dialog
        open={del}
        onClose={() => setDel(false)}
        title="Delete your account?"
        footer={
          <>
            <Button variant="ghost" onClick={() => setDel(false)}>
              Keep my account
            </Button>
            <Button variant="danger" onClick={deleteAccount} disabled={!delPw}>
              Delete permanently
            </Button>
          </>
        }
      >
        <p className="text-sm text-ink-2">This removes your progress, vocabulary, writing and conversations for good. It can't be undone.</p>
        <Field label="Confirm with your password" htmlFor="delpw" error={delErr}>
          <Input id="delpw" type="password" value={delPw} onChange={(e) => setDelPw(e.target.value)} autoComplete="current-password" />
        </Field>
      </Dialog>
    </div>
  );
}

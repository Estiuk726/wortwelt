import { redirect } from "next/navigation";
import { currentUser } from "@/lib/server/auth";
import { buildState } from "@/lib/server/learner";
import { LearnerProvider, ActivityTracker } from "@/components/learner";
import { AppShell } from "@/components/shell";
import { ToastProvider } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await currentUser();
  if (!user) redirect("/login");
  const state = await buildState(user);
  if (!state.profile.onboarded) redirect("/welcome");
  return (
    <LearnerProvider initial={state}>
      <ToastProvider>
        <ActivityTracker />
        <AppShell>{children}</AppShell>
      </ToastProvider>
    </LearnerProvider>
  );
}

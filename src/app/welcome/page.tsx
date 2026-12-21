import { redirect } from "next/navigation";
import { currentUser } from "@/lib/server/auth";
import { buildState } from "@/lib/server/learner";
import { Onboarding } from "./onboarding";

export const dynamic = "force-dynamic";
export const metadata = { title: "Welcome" };

export default async function WelcomePage() {
  const user = await currentUser();
  if (!user) redirect("/login");
  const state = await buildState(user);
  if (state.profile.onboarded) redirect("/home");
  return <Onboarding name={user.name} />;
}

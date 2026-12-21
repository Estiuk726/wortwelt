import { notFound } from "next/navigation";
import { SCENARIO_BY_ID } from "@/content/scenarios";
import { ScenarioView } from "./view";
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  return { title: SCENARIO_BY_ID[(await params).id]?.title ?? "Scenario" };
}
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!SCENARIO_BY_ID[id]) notFound();
  return <ScenarioView id={id} />;
}

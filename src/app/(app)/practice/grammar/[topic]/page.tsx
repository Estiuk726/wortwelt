import { notFound } from "next/navigation";
import { GRAMMAR_BY_ID } from "@/content/grammar";
import { TopicView } from "./view";

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  return { title: GRAMMAR_BY_ID[topic]?.title ?? "Grammar" };
}
export default async function Page({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  if (!GRAMMAR_BY_ID[topic]) notFound();
  return <TopicView id={topic} />;
}

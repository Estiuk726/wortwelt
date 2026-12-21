import { notFound } from "next/navigation";
import { READING_BY_ID } from "@/content/immersion";
import { Reader } from "./view";
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  return { title: READING_BY_ID[(await params).id]?.title ?? "Reading" };
}
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!READING_BY_ID[id]) notFound();
  return <Reader id={id} />;
}

import { notFound } from "next/navigation";
import { LISTENING_BY_ID } from "@/content/immersion";
import { ListeningLab } from "./view";
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  return { title: LISTENING_BY_ID[(await params).id]?.title ?? "Listening" };
}
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!LISTENING_BY_ID[id]) notFound();
  return <ListeningLab id={id} />;
}

import { notFound } from "next/navigation";
import { EXAMS } from "@/content/extras";
import { ExamView } from "./view";
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return { title: EXAMS.find((e) => e.id === id)?.title ?? "Exam practice" };
}
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!EXAMS.some((e) => e.id === id)) notFound();
  return <ExamView id={id} />;
}

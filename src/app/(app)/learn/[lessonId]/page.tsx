import { notFound } from "next/navigation";
import { LESSON_BY_ID } from "@/content/curriculum";
import { LessonPlayer } from "./player";

export async function generateMetadata({ params }: { params: Promise<{ lessonId: string }> }) {
  const { lessonId } = await params;
  return { title: LESSON_BY_ID[lessonId]?.title ?? "Lesson" };
}

export default async function Page({ params }: { params: Promise<{ lessonId: string }> }) {
  const { lessonId } = await params;
  if (!LESSON_BY_ID[lessonId]) notFound();
  return <LessonPlayer lessonId={lessonId} />;
}

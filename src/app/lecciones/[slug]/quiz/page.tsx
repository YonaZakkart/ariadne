import { notFound } from "next/navigation";
import { LearningLesson } from "@/components/learning/lesson";
import { progression } from "@/content/progression";
export default async function Page({
  params,
}: PageProps<"/lecciones/[slug]/quiz">) {
  const { slug } = await params;
  if (!progression.some((l) => l.id === slug)) notFound();
  return <LearningLesson id={slug} quiz />;
}

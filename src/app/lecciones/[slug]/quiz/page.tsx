import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LessonQuiz } from "@/components/lessons/lesson-quiz";
import type { LessonSlug } from "@/content/diagnostic";
import { lessons } from "@/content/lessons";

export function generateStaticParams() {
  return Object.keys(lessons).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/lecciones/[slug]/quiz">): Promise<Metadata> {
  const { slug } = await params;
  const lesson = slug in lessons ? lessons[slug as LessonSlug] : undefined;
  return { title: lesson ? `Quiz · ${lesson.title}` : "Quiz de comprobación" };
}

export default async function LessonQuizPage({
  params,
}: PageProps<"/lecciones/[slug]/quiz">) {
  const { slug } = await params;
  if (!(slug in lessons)) notFound();

  const lesson = lessons[slug as LessonSlug];
  return <LessonQuiz key={slug} lesson={lesson} />;
}

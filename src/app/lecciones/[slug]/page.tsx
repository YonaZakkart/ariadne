import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LessonTheory } from "@/components/lessons/lesson-theory";
import type { LessonSlug } from "@/content/diagnostic";
import { lessons } from "@/content/lessons";

export function generateStaticParams() {
  return Object.keys(lessons).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/lecciones/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const lesson = slug in lessons ? lessons[slug as LessonSlug] : undefined;
  return { title: lesson ? lesson.title : "Lección" };
}

export default async function LessonTheoryPage({
  params,
}: PageProps<"/lecciones/[slug]">) {
  const { slug } = await params;
  if (!(slug in lessons)) notFound();

  const lesson = lessons[slug as LessonSlug];
  return <LessonTheory key={slug} lesson={lesson} />;
}

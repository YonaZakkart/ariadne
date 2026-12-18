import { notFound } from "next/navigation";
import { LearningPath } from "@/frontend/pages/mapa-progreso/path";
import { progression } from "@/shared/content/progression";

export default async function Page({ params }: PageProps<"/mapa/[slug]">) {
  const { slug } = await params;
  if (!progression.some((l) => l.id === slug)) notFound();
  return (
    <LearningPath
      progress
      lessonId={slug}
      designPreview={
        process.env.VERCEL_ENV === "preview" ||
        process.env.NODE_ENV === "development"
      }
    />
  );
}

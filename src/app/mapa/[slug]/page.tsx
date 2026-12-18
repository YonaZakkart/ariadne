import { notFound } from "next/navigation";
import {
  MapDefinedGate,
  RegistrationGate,
} from "@/frontend/layout/registration-gate";
import { LearningPath } from "@/frontend/pages/mapa-progreso/path";
import { progression } from "@/shared/content/progression";

export default async function Page({ params }: PageProps<"/mapa/[slug]">) {
  const { slug } = await params;
  if (!progression.some((l) => l.id === slug)) notFound();
  return (
    <RegistrationGate>
      <MapDefinedGate>
        <LearningPath
          progress
          lessonId={slug}
          designPreview={
            process.env.VERCEL_ENV === "preview" ||
            process.env.NODE_ENV === "development"
          }
        />
      </MapDefinedGate>
    </RegistrationGate>
  );
}

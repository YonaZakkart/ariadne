import { notFound } from "next/navigation";
import {
  MapDefinedGate,
  RegistrationGate,
} from "@/frontend/layout/registration-gate";
import { LearningLesson } from "@/frontend/pages/lesson/lesson";
import { progression } from "@/shared/content/progression";

export default async function Page({
  params,
}: PageProps<"/lecciones/[slug]/quiz">) {
  const { slug } = await params;
  if (!progression.some((l) => l.id === slug)) notFound();
  return (
    <RegistrationGate>
      <MapDefinedGate>
        <LearningLesson key={slug} id={slug} quiz />
      </MapDefinedGate>
    </RegistrationGate>
  );
}

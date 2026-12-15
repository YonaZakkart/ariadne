import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { UnitScreen } from "@/components/units/unit-screen";
import { conceptById } from "@/content/concepts";

export async function generateMetadata({
  params,
}: PageProps<"/unidad/[conceptId]">): Promise<Metadata> {
  const { conceptId } = await params;
  const concept = /^\d+$/.test(conceptId)
    ? conceptById.get(Number(conceptId))
    : undefined;
  return { title: concept?.title.es ?? "Unidad" };
}

export default async function UnitPage({
  params,
}: PageProps<"/unidad/[conceptId]">) {
  const { conceptId } = await params;
  const concept = /^\d+$/.test(conceptId)
    ? conceptById.get(Number(conceptId))
    : undefined;
  if (!concept) notFound();

  return <UnitScreen conceptId={concept.id} />;
}

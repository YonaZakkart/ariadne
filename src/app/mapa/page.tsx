import type { Metadata } from "next";

import { AppShell } from "@/components/layout/app-shell";
import { LearningMap } from "@/components/map/learning-map";

export const metadata: Metadata = {
  title: "Mapa de Aprendizaje",
};

export default function MapaPage() {
  return (
    <AppShell>
      <LearningMap />
    </AppShell>
  );
}

import type { Metadata } from "next";

import { LearningPath } from "@/frontend/pages/ruta/learning-path";

export const metadata: Metadata = {
  title: "Ruta de aprendizaje",
};

export default function RutaPage() {
  return <LearningPath />;
}

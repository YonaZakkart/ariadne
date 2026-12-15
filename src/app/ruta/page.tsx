import type { Metadata } from "next";

import { LearningPath } from "@/components/path/learning-path";

export const metadata: Metadata = {
  title: "Ruta de aprendizaje",
};

export default function RutaPage() {
  return <LearningPath />;
}

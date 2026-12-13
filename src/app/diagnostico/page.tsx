import type { Metadata } from "next";

import { DiagnosticQuiz } from "@/components/diagnostic/diagnostic-quiz";

export const metadata: Metadata = {
  title: "Prueba Diagnóstica",
};

export default function DiagnosticoPage() {
  return <DiagnosticQuiz />;
}

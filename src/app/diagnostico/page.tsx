import { Suspense } from "react";
import { RegistrationGate } from "@/frontend/layout/registration-gate";
import { LearningDiagnostic } from "@/frontend/pages/diagnostic/diagnostic";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const evaluationKey = JSON.stringify([
    query.prueba,
    query.nuevo,
    query.iniciar,
  ]);
  return (
    <RegistrationGate>
      <Suspense fallback={null}>
        <LearningDiagnostic key={evaluationKey} />
      </Suspense>
    </RegistrationGate>
  );
}

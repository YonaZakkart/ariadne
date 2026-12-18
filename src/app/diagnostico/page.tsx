import { Suspense } from "react";
import { RegistrationGate } from "@/frontend/layout/registration-gate";
import { LearningDiagnostic } from "@/frontend/pages/diagnostic/diagnostic";

export default function Page() {
  return (
    <RegistrationGate>
      <Suspense fallback={null}>
        <LearningDiagnostic />
      </Suspense>
    </RegistrationGate>
  );
}

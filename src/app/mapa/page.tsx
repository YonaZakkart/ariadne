import { RegistrationGate } from "@/frontend/layout/registration-gate";
import { LearningPath } from "@/frontend/pages/mapa-progreso/path";

export default function Page() {
  return (
    <RegistrationGate>
      <LearningPath />
    </RegistrationGate>
  );
}

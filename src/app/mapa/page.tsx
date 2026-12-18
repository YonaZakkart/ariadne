import {
  MapDefinedGate,
  RegistrationGate,
} from "@/frontend/layout/registration-gate";
import { LearningPath } from "@/frontend/pages/mapa-progreso/path";

export default function Page() {
  return (
    <RegistrationGate>
      <MapDefinedGate>
        <LearningPath />
      </MapDefinedGate>
    </RegistrationGate>
  );
}

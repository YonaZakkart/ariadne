import { RegistrationGate } from "@/frontend/layout/registration-gate";
import { Achievements } from "@/frontend/pages/achievements/achievements";

export default function Page() {
  return (
    <RegistrationGate>
      <Achievements />
    </RegistrationGate>
  );
}

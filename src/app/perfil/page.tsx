import { RegistrationGate } from "@/frontend/layout/registration-gate";
import { LearningProfile } from "@/frontend/pages/profile/profile";
export default function Page() {
  return (
    <RegistrationGate>
      <LearningProfile />
    </RegistrationGate>
  );
}

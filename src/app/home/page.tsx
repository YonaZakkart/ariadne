import { RegistrationGate } from "@/frontend/layout/registration-gate";
import { HomeDashboard } from "@/frontend/pages/home/dashboard";

export default function Page() {
  return (
    <RegistrationGate>
      <HomeDashboard />
    </RegistrationGate>
  );
}

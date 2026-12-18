import { RegistrationGate } from "@/frontend/layout/registration-gate";
import { Glossary } from "@/frontend/pages/lesson/glossary";

export default function Page() {
  return (
    <RegistrationGate>
      <Glossary />
    </RegistrationGate>
  );
}

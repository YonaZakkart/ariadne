import type { Metadata } from "next";

import { LegalDocument } from "@/frontend/pages/legal/legal-document";

export const metadata: Metadata = {
  title: "Declaración de accesibilidad",
};

export default function Page() {
  return <LegalDocument slug="accessibility" />;
}

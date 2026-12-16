import type { Metadata } from "next";

import { LegalDocument } from "@/frontend/pages/legal/legal-document";

export const metadata: Metadata = {
  title: "Términos de uso",
};

export default function Page() {
  return <LegalDocument slug="terms" />;
}

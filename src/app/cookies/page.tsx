import type { Metadata } from "next";

import { LegalDocument } from "@/frontend/pages/legal/legal-document";

export const metadata: Metadata = {
  title: "Política de cookies",
};

export default function Page() {
  return <LegalDocument slug="cookies" />;
}

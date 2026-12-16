import type { Metadata } from "next";

import { DiagnosticReport } from "@/frontend/_review/diagnostic/diagnostic-report";
import { AppShell } from "@/frontend/layout/app-shell";

export const metadata: Metadata = {
  title: "Informe Diagnóstico",
};

export default function InformePage() {
  return (
    <AppShell>
      <DiagnosticReport />
    </AppShell>
  );
}

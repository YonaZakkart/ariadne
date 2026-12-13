import type { Metadata } from "next";

import { DiagnosticReport } from "@/components/diagnostic/diagnostic-report";
import { AppShell } from "@/components/layout/app-shell";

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

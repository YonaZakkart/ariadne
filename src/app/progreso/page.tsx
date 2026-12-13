import type { Metadata } from "next";

import { AppShell } from "@/components/layout/app-shell";
import { ProgressOverview } from "@/components/map/progress-overview";

export const metadata: Metadata = {
  title: "Mi Progreso",
};

export default function ProgresoPage() {
  return (
    <AppShell>
      <ProgressOverview />
    </AppShell>
  );
}

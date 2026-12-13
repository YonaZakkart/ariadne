import type { ReactNode } from "react";

import { MobileTopNav, Sidebar } from "@/components/layout/sidebar";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-surface lg:flex-row">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <MobileTopNav />
        <main className="min-w-0 flex-1 px-page-x py-page-y sm:px-8 lg:px-page-x-lg lg:py-page-y-lg">
          {children}
        </main>
      </div>
    </div>
  );
}

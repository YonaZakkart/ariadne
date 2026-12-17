"use client";

import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Sidebar } from "@/frontend/layout/sidebar";
import { ConnectionNotice } from "./degradation-status";

export function AppShell({ children }: { children: ReactNode }) {
  const t = useTranslations("ui.common");

  return (
    <Sidebar>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:font-label focus:text-label-lg focus:text-on-primary"
      >
        {t("skipToContent")}
      </a>
      <main
        id="main"
        tabIndex={-1}
        className="min-w-0 flex-1 px-page-x-lg py-page-y-lg"
      >
        <ConnectionNotice />
        {children}
      </main>
    </Sidebar>
  );
}

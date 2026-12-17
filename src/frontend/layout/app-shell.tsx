"use client";

import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import {
  MobileBottomNav,
  MobileTopNav,
  Sidebar,
} from "@/frontend/layout/sidebar";
import { ConnectionNotice } from "./degradation-status";

export function AppShell({ children }: { children: ReactNode }) {
  const t = useTranslations("ui.common");

  return (
    <div className="flex min-h-dvh flex-col bg-surface lg:flex-row">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:font-label focus:text-label-lg focus:text-on-primary"
      >
        {t("skipToContent")}
      </a>
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <MobileTopNav />
        <main
          id="main"
          tabIndex={-1}
          className="min-w-0 flex-1 px-page-x py-page-y pb-28 sm:px-8 lg:px-page-x-lg lg:py-page-y-lg lg:pb-page-y-lg"
        >
          <ConnectionNotice />
          {children}
        </main>
      </div>
      <MobileBottomNav />
    </div>
  );
}

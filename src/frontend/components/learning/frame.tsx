"use client";

import type { ReactNode } from "react";
import { ConnectionNotice } from "@/frontend/layout/degradation-status";
import { Sidebar } from "@/frontend/layout/sidebar";

export function LearningFrame({
  children,
  landing = false,
}: {
  children: ReactNode;
  landing?: boolean;
}) {
  if (landing) return <>{children}</>;

  return (
    <Sidebar>
      <main
        id="main"
        className="mx-auto w-full min-w-0 max-w-6xl space-y-8 px-page-x-lg py-page-y-lg"
      >
        <ConnectionNotice />
        {children}
      </main>
    </Sidebar>
  );
}

export const panel = "rounded-2xl border border-ink-800 bg-ink-900 p-5 sm:p-8";
export const field =
  "min-h-12 w-full rounded-lg border border-ink-800 bg-ink-950 px-4 py-3 text-txt-primary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";

"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { AccessibilityMenu } from "@/frontend/layout/accessibility-menu";
import { ThemeToggle } from "@/frontend/layout/theme-toggle";
import { useUiCopy } from "@/frontend/shared/lib/ui-copy";
import { cn } from "@/frontend/shared/lib/utils";

interface FocusBarProps {
  label: ReactNode;
  progress: number;
  tone?: "primary" | "success";
  labelTone?: "muted" | "success";
  backHref?: string;
  backLabel?: string;
  right?: ReactNode;
}

export function FocusBar({
  label,
  progress,
  tone = "primary",
  labelTone = "muted",
  backHref = "/mapa",
  backLabel,
  right,
}: FocusBarProps) {
  const copy = useUiCopy();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:font-label focus:text-label-lg focus:text-on-primary"
      >
        {copy.common.skipToContent}
      </a>
      <header className="sticky top-0 z-20 border-b border-outline bg-surface/95 backdrop-blur-sm">
        <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 sm:px-8">
          <div className="flex items-center justify-start">
            <Link
              href={backHref}
              aria-label={backLabel ?? copy.common.backToMap}
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 font-label sm:justify-start text-label-lg text-on-surface-variant transition-colors hover:text-on-surface"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">
                {backLabel ?? copy.common.backToMap}
              </span>
            </Link>
          </div>

          <div className="flex flex-col items-center gap-1.5">
            <span
              className={cn(
                "whitespace-nowrap font-mono text-[11px] tabular-nums sm:text-mono-sm",
                labelTone === "success"
                  ? "text-on-success-container"
                  : "text-on-surface-variant",
              )}
            >
              {label}
            </span>
            <div
              className="h-1.5 w-24 overflow-hidden rounded-full bg-surface-elevated sm:w-64"
              role="progressbar"
              aria-label={copy.common.progress}
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className={cn(
                  "h-full rounded-full transition-[width]",
                  tone === "success" ? "bg-success" : "bg-primary",
                )}
                style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-1.5">
            {right}
            <span className="hidden sm:inline-flex">
              <ThemeToggle />
            </span>
            <AccessibilityMenu variant="compact" />
          </div>
        </div>
      </header>
    </>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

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
  backLabel = "← Volver al mapa",
  right,
}: FocusBarProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-outline bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:px-8">
        <div className="flex items-center justify-start">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 font-label text-label-lg text-on-surface-variant transition-colors hover:text-on-surface"
          >
            <span>{backLabel}</span>
          </Link>
        </div>

        <div className="flex flex-col items-center gap-1.5">
          <span
            className={cn(
              "font-mono text-mono-sm tabular-nums",
              labelTone === "success"
                ? "text-on-success-container"
                : "text-on-surface-variant",
            )}
          >
            {label}
          </span>
          <div
            className="h-1.5 w-40 overflow-hidden rounded-full bg-surface-elevated sm:w-64"
            role="progressbar"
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

        <div className="flex items-center justify-end gap-2">{right}</div>
      </div>
    </header>
  );
}

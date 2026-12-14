import Link from "next/link";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils";

export function AriadneMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="5 5 38 38"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M8 40V8h32v32H16V16h16v16h-8"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.9"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 48V12h24v24H20V20h8v6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-primary"
      />
      <circle cx="28" cy="27.5" r="3" className="fill-primary" />
    </svg>
  );
}

export function BrandLockup({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <AriadneMark className="size-8 shrink-0 text-on-surface" />
      <span className="flex min-w-0 flex-col leading-tight">
        <span className="truncate font-display text-[22px] font-semibold tracking-tight text-on-surface">
          Ariadne
        </span>
        {compact ? null : (
          <span className="font-mono text-mono-xs uppercase tracking-[0.18em] text-on-surface-muted">
            PySistemas
          </span>
        )}
      </span>
    </span>
  );
}

export function Brand({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const t = useTranslations("ui.nav");
  return (
    <Link
      href="/"
      aria-label={t("homeLink")}
      className={cn("inline-flex min-h-11 items-center rounded-sm", className)}
    >
      <BrandLockup compact={compact} />
    </Link>
  );
}

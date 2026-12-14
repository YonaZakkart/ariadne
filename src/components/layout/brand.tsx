import Link from "next/link";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils";

export function AriadneMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M6 27 16 5l10 22"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.5 20h11"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M20 15c5 2 5 8 9 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="text-primary"
      />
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
      <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-outline bg-surface-card text-on-surface">
        <AriadneMark className="size-6" />
      </span>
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
      className={cn("rounded-sm", className)}
    >
      <BrandLockup compact={compact} />
    </Link>
  );
}

import Link from "next/link";
import { useTranslations } from "next-intl";

import { cn } from "@/frontend/shared/lib/utils";

export function AriadneMark({ className }: { className?: string }) {
  return <AriadneLogo className={cn("size-8 shrink-0", className)} />;
}

export function AriadneLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 268 268"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M6 262V56C6 28.386 28.386 6 56 6h156c27.614 0 50 22.386 50 50v113.333c0 27.615-22.386 50-50 50h-82.857c-27.614 0-50-22.385-50-50v-62"
        stroke="currentColor"
        strokeWidth="12"
        strokeLinecap="round"
        className="text-txt-primary"
      />
      <path
        d="M42.571 244.933v-154.8c0-27.614 22.386-50 50-50h82.857c27.615 0 50 22.386 50 50v45.067c0 27.614-22.386 50-50 50h-36.097"
        stroke="currentColor"
        strokeWidth="12"
        strokeLinecap="round"
        className="text-accent"
      />
      <path
        d="M188.857 116.933c0 18.852-15.282 34.134-34.133 34.134h-4.876c-18.852 0-34.134-15.282-34.134-34.134 0-18.851 15.282-34.133 34.134-34.133h4.876c18.851 0 34.133 15.282 34.133 34.133Z"
        stroke="currentColor"
        strokeWidth="12"
        className="text-ink-500"
      />
    </svg>
  );
}

export function BrandLockup({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <AriadneMark />
      <span className="truncate font-display text-[22px] font-semibold leading-tight tracking-tight text-txt-primary">
        Ariadne
      </span>
    </span>
  );
}

export function Brand({
  href = "/home",
  className,
}: {
  href?: string;
  className?: string;
}) {
  const t = useTranslations("ui.nav");
  return (
    <Link
      href={href}
      aria-label={t("homeLink")}
      className={cn("inline-flex min-h-11 items-center rounded-sm", className)}
    >
      <BrandLockup />
    </Link>
  );
}

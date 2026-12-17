import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";

import { cn } from "@/frontend/shared/lib/utils";

export function AriadneMark({ className }: { className?: string }) {
  return (
    <Image
      src="/brand/logo-mark.svg"
      alt=""
      width={26}
      height={26}
      className={cn("size-8 shrink-0", className)}
      aria-hidden="true"
    />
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

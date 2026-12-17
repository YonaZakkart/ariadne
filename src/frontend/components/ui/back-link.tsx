import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { cn } from "@/frontend/shared/lib/utils";

export function BackLink({
  href = "/",
  label = "Volver",
  className,
}: {
  href?: string;
  label?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-10 items-center gap-2 rounded-md px-3 font-label text-label-lg text-txt-secondary transition-colors hover:bg-ink-800 hover:text-txt-primary",
        className,
      )}
    >
      <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </Link>
  );
}

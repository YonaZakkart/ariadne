import type { ComponentProps } from "react";

import { cn } from "@/frontend/shared/lib/utils";

export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-md bg-surface-elevated motion-reduce:animate-none",
        className,
      )}
      {...props}
    />
  );
}

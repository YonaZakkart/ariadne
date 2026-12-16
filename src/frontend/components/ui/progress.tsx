import type { ComponentProps } from "react";

import { cn } from "@/frontend/shared/lib/utils";

export interface ProgressProps extends Omit<ComponentProps<"div">, "children"> {
  value: number;
  max?: number;
  label: string;
}

export function Progress({
  className,
  label,
  max = 100,
  value,
  ...props
}: ProgressProps) {
  const percentage =
    max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={Math.min(max, Math.max(0, value))}
      className={cn(
        "h-2.5 overflow-hidden rounded-full bg-surface-elevated",
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="h-full rounded-full bg-primary transition-[width] duration-300 motion-reduce:transition-none"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}

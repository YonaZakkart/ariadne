import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/frontend/shared/lib/utils";

export const badgeVariants = cva(
  "inline-flex items-center gap-1.5 border font-label text-label-sm",
  {
    variants: {
      variant: {
        success:
          "rounded-full border-success/30 bg-success-container text-on-success-container",
        warning:
          "rounded-full border-primary/35 bg-primary-container text-on-primary-container",
        error:
          "rounded-full border-error/35 bg-error-container text-on-error-container",
        neutral:
          "rounded-full border-outline bg-surface-elevated text-on-surface-variant",
        numeric:
          "rounded-sm border-outline bg-surface-elevated font-mono text-mono-sm text-on-surface-variant",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  },
);

export type BadgeProps = ComponentProps<"span"> &
  VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/frontend/shared/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-label transition-colors disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-primary text-on-primary hover:bg-primary-hover",
        secondary:
          "border border-outline bg-surface-card text-on-surface hover:bg-surface-elevated",
        subtle:
          "border border-outline bg-surface-card text-on-surface-variant hover:bg-surface-elevated hover:text-on-surface",
        ghost: "text-on-surface-variant hover:text-on-surface",
      },
      size: {
        sm: "min-h-11 min-w-11 rounded-sm px-3 py-1.5 text-label-sm",
        md: "min-h-11 rounded-md px-4 py-2.5 text-label-lg",
        lg: "rounded-md px-6 py-3 text-label-lg",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants>;

export function Button({
  className,
  variant,
  size,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

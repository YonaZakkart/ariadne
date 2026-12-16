"use client";

import { useTranslations } from "next-intl";
import type { ComponentProps, ReactNode } from "react";
import { Toaster, toast } from "sonner";
import { cn } from "@/frontend/shared/lib/utils";
import { useThemeResolved } from "@/frontend/shared/stores/preferences";

export { toast };

export function ToastProvider() {
  const t = useTranslations("ui.toast");
  const theme = useThemeResolved();

  return (
    <Toaster
      position="top-right"
      theme={theme}
      richColors
      closeButton
      containerAriaLabel={t("regionLabel")}
      toastOptions={{ closeButtonAriaLabel: t("close") }}
    />
  );
}

export function Toast({
  children,
  className,
  variant = "info",
  ...props
}: Omit<ComponentProps<"output">, "role"> & {
  variant?: "info" | "success" | "error";
  children: ReactNode;
}) {
  return (
    <output
      aria-live={variant === "error" ? "assertive" : "polite"}
      className={cn(
        "rounded-md border px-4 py-3 font-body text-body-sm shadow-card",
        variant === "info" &&
          "border-outline bg-surface-elevated text-on-surface",
        variant === "success" &&
          "border-success/35 bg-success-container text-on-success-container",
        variant === "error" &&
          "border-error/35 bg-error-container text-on-error-container",
        className,
      )}
      {...props}
    >
      {children}
    </output>
  );
}

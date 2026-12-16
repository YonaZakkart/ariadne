"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/frontend/shared/lib/utils";
import {
  setPreferences,
  usePreferences,
} from "@/frontend/shared/stores/preferences";

export function LocaleSwitch({ compact = false }: { compact?: boolean }) {
  const preferences = usePreferences();
  const t = useTranslations("ui.language");

  return (
    <fieldset
      data-compact={compact || undefined}
      className="inline-flex items-center rounded-md border border-outline bg-surface-elevated p-0.5"
    >
      <legend className="sr-only">{t("selector")}</legend>
      {(["es", "en"] as const).map((locale) => {
        const active = preferences.locale === locale;
        return (
          <button
            key={locale}
            type="button"
            aria-pressed={active}
            aria-label={t("switchTo", { language: t(locale) })}
            onClick={() => setPreferences({ locale })}
            className={cn(
              "min-h-10 min-w-10 rounded-sm px-2.5 font-mono text-mono-sm uppercase transition-colors",
              active
                ? "bg-primary-container text-on-primary-container"
                : "text-on-surface-variant hover:text-on-surface",
            )}
          >
            {locale}
          </button>
        );
      })}
    </fieldset>
  );
}

"use client";

import { Languages } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  setPreferences,
  usePreferences,
} from "@/frontend/shared/stores/preferences";

/** One tap toggles to the other language; no bordered segmented control. */
export function LocaleSwitch({ compact = false }: { compact?: boolean }) {
  const preferences = usePreferences();
  const t = useTranslations("ui.language");
  const next = preferences.locale === "es" ? "en" : "es";

  return (
    <button
      type="button"
      data-compact={compact || undefined}
      aria-label={t("switchTo", { language: t(next) })}
      onClick={() => setPreferences({ locale: next })}
      className="flex min-h-11 items-center gap-1.5 rounded-md px-2.5 font-mono text-mono-sm uppercase text-txt-secondary transition-colors hover:bg-ink-800 hover:text-txt-primary"
    >
      <Languages className="size-[18px]" aria-hidden="true" />
      <span aria-hidden="true">{preferences.locale}</span>
    </button>
  );
}

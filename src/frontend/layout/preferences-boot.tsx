"use client";

import { useEffect } from "react";

import { LOCALE_STORAGE_KEY, type Locale } from "@/frontend/shared/lib/locale";
import {
  applyPreferences,
  setPreferences,
  usePreferences,
} from "@/frontend/shared/stores/preferences";

export function PreferencesBoot({ initialLocale }: { initialLocale: Locale }) {
  const preferences = usePreferences();

  useEffect(() => {
    applyPreferences(preferences);

    try {
      if (!window.localStorage.getItem(LOCALE_STORAGE_KEY)) {
        setPreferences({ locale: initialLocale });
      }
    } catch {
      // Storage is optional; the cookie-rendered locale still applies.
    }

    const media = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = () => applyPreferences(preferences);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [initialLocale, preferences]);

  return null;
}

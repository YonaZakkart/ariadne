export type Locale = "es" | "en";

export const DEFAULT_LOCALE: Locale = "es";
export const LOCALE_COOKIE = "ariadne.locale";
export const LOCALE_STORAGE_KEY = "ariadne.locale";
export const READING_MODE_STORAGE_KEY = "ariadne.reading-mode";
export const THEME_STORAGE_KEY = "ariadne.theme";
export const PLAIN_LANGUAGE_STORAGE_KEY = "ariadne.plain-language";
export const VOICE_STORAGE_KEY = "ariadne.voice";
export const APP_STORAGE_PREFIX = "ariadne.";

export function normalizeLocale(value: string | undefined | null): Locale {
  return value === "en" ? "en" : DEFAULT_LOCALE;
}

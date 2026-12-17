"use client";

import { useSyncExternalStore } from "react";
import { DELETE_QUEUE_KEY } from "@/frontend/services/degradation";

import {
  APP_STORAGE_PREFIX,
  LOCALE_COOKIE,
  LOCALE_STORAGE_KEY,
  type Locale,
  normalizeLocale,
  PLAIN_LANGUAGE_STORAGE_KEY,
  READING_MODE_STORAGE_KEY,
  THEME_STORAGE_KEY,
  VOICE_STORAGE_KEY,
} from "@/frontend/shared/lib/locale";

export type ThemePreference = "dark" | "light" | "system";

export interface Preferences {
  theme: ThemePreference;
  readingMode: boolean;
  plainLanguage: boolean;
  voice: boolean;
  locale: Locale;
}

export const DEFAULT_PREFERENCES: Preferences = {
  theme: "dark",
  readingMode: false,
  plainLanguage: false,
  voice: false,
  locale: "es",
};

function isTheme(value: string | null): value is ThemePreference {
  return value === "dark" || value === "light" || value === "system";
}

export function resolveTheme(
  preference: ThemePreference,
  prefersLight: boolean,
): "dark" | "light" {
  if (preference === "system") return prefersLight ? "light" : "dark";
  return preference;
}

function readBoolean(key: string): boolean {
  try {
    return window.localStorage.getItem(key) === "true";
  } catch {
    return false;
  }
}

function readPreferences(): Preferences {
  try {
    const theme = window.localStorage.getItem(THEME_STORAGE_KEY);
    return {
      theme: isTheme(theme) ? theme : DEFAULT_PREFERENCES.theme,
      readingMode: readBoolean(READING_MODE_STORAGE_KEY),
      plainLanguage: readBoolean(PLAIN_LANGUAGE_STORAGE_KEY),
      voice: readBoolean(VOICE_STORAGE_KEY),
      locale: normalizeLocale(window.localStorage.getItem(LOCALE_STORAGE_KEY)),
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

function persistPreferences(preferences: Preferences) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, preferences.theme);
    window.localStorage.setItem(
      READING_MODE_STORAGE_KEY,
      String(preferences.readingMode),
    );
    window.localStorage.setItem(
      PLAIN_LANGUAGE_STORAGE_KEY,
      String(preferences.plainLanguage),
    );
    window.localStorage.setItem(VOICE_STORAGE_KEY, String(preferences.voice));
    window.localStorage.setItem(LOCALE_STORAGE_KEY, preferences.locale);
  } catch {
    // Storage can be unavailable in private contexts; the UI still works.
  }
}

function persistLocaleCookie(locale: Locale) {
  // biome-ignore lint/suspicious/noDocumentCookie: the cookie lets the server render the correct lang attribute.
  document.cookie = `${LOCALE_COOKIE}=${locale};path=/;max-age=31536000;SameSite=Lax`;
}

export function applyPreferences(preferences: Preferences) {
  const root = document.documentElement;
  const prefersLight = window.matchMedia(
    "(prefers-color-scheme: light)",
  ).matches;
  const theme = resolveTheme(preferences.theme, prefersLight);

  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  root.classList.toggle("reading-mode", preferences.readingMode);
  root.dataset.plain = String(preferences.plainLanguage);
  root.dataset.voice = String(preferences.voice);
  root.lang = preferences.locale;
  root.dataset.locale = preferences.locale;
}

let current: Preferences = DEFAULT_PREFERENCES;
let hydrated = false;
const listeners = new Set<() => void>();

function snapshot(): Preferences {
  if (!hydrated && typeof window !== "undefined") {
    current = readPreferences();
    hydrated = true;
  }
  return current;
}

function serverSnapshot(): Preferences {
  return DEFAULT_PREFERENCES;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function emit() {
  for (const listener of listeners) listener();
}

export function setPreferences(patch: Partial<Preferences>) {
  const next = { ...snapshot(), ...patch };
  current = next;
  hydrated = true;
  persistPreferences(next);
  if (patch.locale) persistLocaleCookie(next.locale);
  applyPreferences(next);
  emit();
}

export function resetPreferences() {
  current = DEFAULT_PREFERENCES;
  hydrated = true;
  persistPreferences(current);
  persistLocaleCookie(current.locale);
  applyPreferences(current);
  emit();
}

export function clearUserData() {
  try {
    const pending = window.sessionStorage.getItem(DELETE_QUEUE_KEY);
    for (const key of Object.keys(window.localStorage)) {
      if (key.startsWith(APP_STORAGE_PREFIX)) {
        window.localStorage.removeItem(key);
      }
    }
    window.sessionStorage.clear();
    if (pending) window.sessionStorage.setItem(DELETE_QUEUE_KEY, pending);
  } catch {
    // Nothing to clear when storage is unavailable.
  }
  resetPreferences();
}

export function usePreferences(): Preferences {
  return useSyncExternalStore(subscribe, snapshot, serverSnapshot);
}

export function useLocale(initialLocale: Locale): Locale {
  return useSyncExternalStore(
    subscribe,
    () => snapshot().locale,
    () => initialLocale,
  );
}

export function useThemeResolved(): "dark" | "light" {
  const preferences = usePreferences();
  if (typeof window === "undefined") return "dark";
  return resolveTheme(
    preferences.theme,
    window.matchMedia("(prefers-color-scheme: light)").matches,
  );
}

import type { Locale } from "@/frontend/shared/lib/locale";

import en from "./en.json";
import es from "./es.json";

export function getApiCopy(locale: Locale) {
  return locale === "en" ? en.api : es.api;
}

export function fillTemplate(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    const value = values[key];
    return value === undefined ? match : String(value);
  });
}

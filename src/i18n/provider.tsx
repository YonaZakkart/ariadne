"use client";

import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/locale";
import { useLocale } from "@/lib/preferences";
import en from "./en.json";
import es from "./es.json";

const messages = { en, es };
const TIME_ZONE = "UTC";

export function I18nProvider({
  children,
  initialLocale,
}: {
  children: ReactNode;
  initialLocale: Locale;
}) {
  const locale = useLocale(initialLocale);

  return (
    <NextIntlClientProvider
      locale={locale}
      messages={messages[locale]}
      timeZone={TIME_ZONE}
    >
      {children}
    </NextIntlClientProvider>
  );
}

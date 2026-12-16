import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";

import { LOCALE_COOKIE, normalizeLocale } from "@/frontend/shared/lib/locale";

export default getRequestConfig(async () => {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get(LOCALE_COOKIE)?.value);
  const messages =
    locale === "en"
      ? (await import("./en.json")).default
      : (await import("./es.json")).default;

  return { locale, messages, timeZone: "UTC" };
});

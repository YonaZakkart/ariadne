import { cookies } from "next/headers";

import { HomeLanding } from "@/components/layout/home-landing";
import { LOCALE_COOKIE, normalizeLocale } from "@/lib/locale";

export default async function Home() {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get(LOCALE_COOKIE)?.value);

  return <HomeLanding initialLocale={locale} />;
}

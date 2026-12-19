import type { Metadata, Viewport } from "next";
import {
  Atkinson_Hyperlegible,
  Cormorant_Garamond,
  Inter,
  JetBrains_Mono,
} from "next/font/google";
import { cookies } from "next/headers";
import { AchievementNotifications } from "@/frontend/components/learning/achievement-notifications";
import { ToastProvider } from "@/frontend/components/ui/toast";
import { DegradationBoot } from "@/frontend/layout/degradation-status";
import { PreferencesBoot } from "@/frontend/layout/preferences-boot";
import { DESIGN_TOKENS } from "@/frontend/shared/lib/design-tokens";
import { LOCALE_COOKIE, normalizeLocale } from "@/frontend/shared/lib/locale";
import { I18nProvider } from "@/i18n/provider";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const atkinson = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-atkinson",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const PREFERENCES_SCRIPT = `(() => {
  try {
    const root = document.documentElement;
    const locale = window.localStorage.getItem("ariadne.locale");
    if (locale === "es" || locale === "en") {
      root.lang = locale;
      root.dataset.locale = locale;
    }
    const storedTheme = window.localStorage.getItem("ariadne.theme");
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    const theme =
      storedTheme === "light" || storedTheme === "dark"
        ? storedTheme
        : storedTheme === "system" && prefersLight
          ? "light"
          : "dark";
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    if (window.localStorage.getItem("ariadne.reading-mode") === "true") {
      root.classList.add("reading-mode");
    }
    if (window.localStorage.getItem("ariadne.plain-language") === "true") {
      root.dataset.plain = "true";
    }
    if (window.localStorage.getItem("ariadne.voice") === "true") {
      root.dataset.voice = "true";
    }
  } catch {
    // Preferences are optional; the server-rendered defaults remain valid.
  }
})();`;

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://ariadne-studio.vercel.app",
  ),
  title: {
    default: "Ariadne",
    template: "%s · Ariadne",
  },
  description:
    "Diagnóstico adaptativo, mapa de prerrequisitos y lecciones de Python que siguen el hilo hasta el concepto que necesitas reforzar.",
  applicationName: "Ariadne",
  keywords: [
    "Python",
    "aprendizaje adaptativo",
    "diagnóstico",
    "mapa de aprendizaje",
    "programación",
  ],
  category: "education",
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "Ariadne",
    description:
      "Sigue el hilo de vuelta a lo que todavía no entiendes. Diagnóstico, mapa y lecciones de Python.",
    type: "website",
    locale: "es_ES",
    siteName: "Ariadne",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ariadne",
    description:
      "Sigue el hilo de vuelta a lo que todavía no entiendes. Diagnóstico, mapa y lecciones de Python.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: DESIGN_TOKENS.bg },
    {
      media: "(prefers-color-scheme: light)",
      color: DESIGN_TOKENS.bgLight,
    },
  ],
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get(LOCALE_COOKIE)?.value);

  return (
    <html
      data-scroll-behavior="smooth"
      lang={locale}
      data-locale={locale}
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${cormorant.variable} ${atkinson.variable} ${jetbrains.variable}`}
    >
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static bootstrap script with no user input. */}
        <script dangerouslySetInnerHTML={{ __html: PREFERENCES_SCRIPT }} />
      </head>
      <body className="bg-bg font-body text-txt-primary antialiased">
        <I18nProvider initialLocale={locale}>
          <PreferencesBoot initialLocale={locale} />
          <DegradationBoot />
          <ToastProvider />
          <AchievementNotifications />
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible, Inter, JetBrains_Mono } from "next/font/google";
import { cookies } from "next/headers";

import { DESIGN_TOKENS } from "@/lib/design-tokens";
import { LOCALE_COOKIE, normalizeLocale } from "@/lib/locale";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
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
    const reading = window.localStorage.getItem("ariadne.reading-mode");
    if (reading === "true") root.classList.add("reading-mode");
    const theme = window.localStorage.getItem("ariadne.theme");
    if (theme === "dark" || theme === "light") root.dataset.theme = theme;
  } catch {
    // Preferences are optional; the server-rendered defaults remain valid.
  }
})();`;

export const metadata: Metadata = {
  title: {
    default: "Ariadne · PySistemas",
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
  authors: [{ name: "PySistemas" }],
  creator: "PySistemas",
  category: "education",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "Ariadne · PySistemas",
    description:
      "Sigue el hilo de vuelta a lo que todavía no entiendes. Diagnóstico, mapa y lecciones de Python.",
    type: "website",
    locale: "es_ES",
    siteName: "Ariadne",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ariadne · PySistemas",
    description:
      "Sigue el hilo de vuelta a lo que todavía no entiendes. Diagnóstico, mapa y lecciones de Python.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: DESIGN_TOKENS.surface,
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get(LOCALE_COOKIE)?.value);

  return (
    <html
      lang={locale}
      data-locale={locale}
      suppressHydrationWarning
      className={`dark ${inter.variable} ${atkinson.variable} ${jetbrains.variable}`}
    >
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static bootstrap script with no user input. */}
        <script dangerouslySetInnerHTML={{ __html: PREFERENCES_SCRIPT }} />
      </head>
      <body className="bg-surface font-body text-on-surface antialiased">
        {children}
      </body>
    </html>
  );
}

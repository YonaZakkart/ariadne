"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";

import { AccessibilityMenu } from "@/components/layout/accessibility-menu";
import { Brand } from "@/components/layout/brand";
import { LocaleSwitch } from "@/components/layout/locale-switch";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { LEGAL_ORDER, legalPages } from "@/content/legal";

const SKIP_LINK =
  "sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:font-label focus:text-label-lg focus:text-on-primary";

export function SiteHeader() {
  const nav = useTranslations("ui.nav");
  const common = useTranslations("ui.common");
  const links = [
    { href: "/diagnostico", label: nav("diagnostic") },
    { href: "/mapa", label: nav("map") },
    { href: "/progreso", label: nav("progress") },
  ];

  return (
    <>
      <a href="#main" className={SKIP_LINK}>
        {common("skipToContent")}
      </a>
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-page-x py-4 sm:px-8 lg:px-10">
        <Brand />
        <nav
          aria-label={nav("primaryNavigation")}
          className="hidden items-center gap-1 lg:flex"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 font-label text-label-lg text-on-surface-variant transition-colors hover:bg-surface-elevated hover:text-on-surface"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1.5">
          <LocaleSwitch compact />
          <ThemeToggle />
          <AccessibilityMenu variant="compact" />
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  const t = useTranslations("ui.legal");

  return (
    <footer className="border-t border-outline">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-page-x py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <p className="font-body text-body-sm text-on-surface-muted">
          Ariadne · {new Date().getFullYear()}
        </p>
        <nav
          aria-label={t("navigation")}
          className="-my-2 flex flex-wrap items-center gap-x-5"
        >
          {LEGAL_ORDER.map((slug) => (
            <Link
              key={slug}
              href={legalPages[slug].href}
              className="inline-flex min-h-11 items-center font-label text-label-sm text-on-surface-muted transition-colors hover:text-on-surface"
            >
              {t(slug)}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}

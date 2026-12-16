"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { type ReactNode, useState } from "react";
import { AccessibilityMenu } from "@/components/layout/accessibility-menu";
import { Brand } from "@/components/layout/brand";
import { LocaleSwitch } from "@/components/layout/locale-switch";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { useLearning } from "@/lib/learning-store";
export function LearningFrame({
  children,
  landing = false,
}: {
  children: ReactNode;
  landing?: boolean;
}) {
  const t = useTranslations("learning"),
    path = usePathname(),
    data = useLearning();
  const [open, setOpen] = useState(true);
  const nav = [
    ["/", "home"],
    ["/diagnostico", "diagnostic"],
    ["/mapa", "map"],
    ["/progreso", "progress"],
  ] as const;
  return (
    <div className="min-h-dvh bg-surface text-on-surface">
      <a href="#main" className="sr-only focus:not-sr-only focus:p-4">
        {t("continue")}
      </a>
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-outline px-5 py-4">
        <Brand />
        <div className="flex items-center gap-2">
          {!landing && (
            <Button
              variant="ghost"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {t("menu")}
            </Button>
          )}
          <AccessibilityMenu variant="compact" />
          {data.name && (
            <Link className="min-h-11 p-3" href="/perfil">
              {data.name}
            </Link>
          )}
        </div>
      </header>
      <div className="flex flex-col lg:flex-row">
        {!landing && open && (
          <aside className="w-full shrink-0 border-b border-outline p-5 lg:min-h-[85dvh] lg:w-60 lg:border-r">
            <nav className="flex flex-wrap gap-2 lg:flex-col">
              {nav.map(([href, key]) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={path === href ? "page" : undefined}
                  className={`rounded-md px-4 py-3 ${path === href ? "bg-primary-container text-on-primary-container" : "hover:bg-surface-elevated"}`}
                >
                  {t(key)}
                </Link>
              ))}
            </nav>
            <div className="mt-8 flex flex-wrap gap-2 lg:flex-col">
              <AccessibilityMenu />
              <LocaleSwitch />
              <ThemeToggle />
              <Link className="p-3" href="/perfil">
                {t("profile")}
              </Link>
            </div>
          </aside>
        )}
        <main
          id="main"
          className="mx-auto w-full min-w-0 max-w-6xl space-y-8 px-5 py-10 sm:px-8"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
export const panel =
  "rounded-lg border border-outline bg-surface-card p-5 sm:p-7";
export const field =
  "min-h-11 w-full rounded-md border border-outline bg-surface px-4 py-3 text-on-surface";

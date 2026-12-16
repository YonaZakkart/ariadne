"use client";

import { Home, ListChecks, Map as MapIcon, TrendingUp } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";

import { AccessibilityMenu } from "@/frontend/layout/accessibility-menu";
import { Brand } from "@/frontend/layout/brand";
import { LocaleSwitch } from "@/frontend/layout/locale-switch";
import { ThemeToggle } from "@/frontend/layout/theme-toggle";
import { useUiCopy } from "@/frontend/shared/lib/ui-copy";
import { cn } from "@/frontend/shared/lib/utils";

function useNavigation() {
  const t = useTranslations("ui.nav");
  return [
    { href: "/", label: t("home"), icon: Home },
    { href: "/diagnostico", label: t("diagnostic"), icon: ListChecks },
    { href: "/mapa", label: t("map"), icon: MapIcon },
    { href: "/progreso", label: t("progress"), icon: TrendingUp },
  ];
}

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/mapa") {
    return pathname === "/mapa" || pathname.startsWith("/lecciones");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Sidebar() {
  const pathname = usePathname();
  const navigation = useNavigation();
  const copy = useUiCopy();
  const t = useTranslations("ui.nav");

  return (
    <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col justify-between border-r border-outline bg-surface-sidebar p-5 lg:flex">
      <div className="flex flex-col gap-8">
        <Brand />

        <nav
          aria-label={t("primaryNavigation")}
          className="flex flex-col gap-1"
        >
          {navigation.map(({ href, label, icon: Icon }) => {
            const active = isActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-10 items-center gap-3 rounded-md px-3 font-label text-label-lg transition-colors",
                  active
                    ? "bg-primary-container text-on-primary-container"
                    : "text-on-surface-variant hover:bg-surface-elevated hover:text-on-surface",
                )}
              >
                <Icon
                  className={cn(
                    "size-[18px]",
                    active ? "text-primary" : undefined,
                  )}
                  aria-hidden="true"
                />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex flex-col gap-3 border-t border-outline pt-4">
        <AccessibilityMenu />
        <div className="flex items-center justify-between gap-2">
          <LocaleSwitch />
          <ThemeToggle />
        </div>
        <p className="font-body text-body-sm text-on-surface-muted">
          {copy.settings.storageNote}
        </p>
      </div>
    </aside>
  );
}

export function MobileTopNav() {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-outline bg-surface-sidebar/95 px-4 backdrop-blur lg:hidden">
      <Brand />
      <div className="flex items-center gap-1">
        <LocaleSwitch compact />
        <ThemeToggle />
        <AccessibilityMenu variant="compact" />
      </div>
    </header>
  );
}

export function MobileBottomNav() {
  const pathname = usePathname();
  const navigation = useNavigation();
  const t = useTranslations("ui.nav");

  return (
    <nav
      aria-label={t("primaryNavigation")}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-outline bg-surface-sidebar/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
    >
      <ul className="grid grid-cols-4">
        {navigation.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-14 flex-col items-center justify-center gap-1 px-1 font-label text-label-sm transition-colors",
                  active
                    ? "text-primary"
                    : "text-on-surface-variant hover:text-on-surface",
                )}
              >
                <Icon className="size-[18px]" aria-hidden="true" />
                <span className="truncate">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

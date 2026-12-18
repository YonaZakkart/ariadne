"use client";

import { Home, ListChecks, Map as MapIcon, TrendingUp } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Avatar } from "@/frontend/components/learning/avatar";
import { AccessibilityMenu } from "@/frontend/layout/accessibility-menu";
import { Brand } from "@/frontend/layout/brand";
import { LocaleSwitch } from "@/frontend/layout/locale-switch";
import { ThemeToggle } from "@/frontend/layout/theme-toggle";
import { useUiCopy } from "@/frontend/shared/lib/ui-copy";
import { cn } from "@/frontend/shared/lib/utils";
import { useLearning } from "@/frontend/shared/stores/learning-store";

function useNavigation() {
  const t = useTranslations("ui.nav");
  return [
    { href: "/home", label: t("home"), icon: Home },
    { href: "/diagnostico", label: t("diagnostic"), icon: ListChecks },
    { href: "/mapa", label: t("map"), icon: MapIcon },
  ];
}

function isActive(pathname: string, href: string) {
  if (href === "/home") return pathname === "/home";
  if (href === "/mapa")
    return (
      pathname === "/mapa" ||
      pathname.startsWith("/mapa/") ||
      pathname.startsWith("/lecciones")
    );
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Sidebar({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const navigation = useNavigation();
  const copy = useUiCopy();
  const t = useTranslations("ui.nav");
  const data = useLearning();
  const profileName = data.name || "Invitado";
  const profileActive =
    pathname === "/perfil" || pathname.startsWith("/perfil/");

  return (
    <div className="flex min-h-dvh flex-row bg-ink-950">
      <aside className="sticky top-0 flex h-dvh w-64 shrink-0 flex-col justify-between border-r border-ink-800 bg-ink-900 p-5">
        <div className="flex flex-col gap-8">
          <Brand href="/home" />
          <nav
            aria-label={t("primaryNavigation")}
            className="flex flex-col gap-1"
          >
            {navigation.map(({ href, label, icon: Icon }) => {
              const active = isActive(pathname, href);
              const mapLocked = href === "/mapa" && !data.started;
              const classes = cn(
                "flex min-h-10 items-center gap-3 rounded-md px-3 font-label text-label-lg transition-colors",
                active
                  ? "bg-ink-800 text-txt-primary"
                  : "text-txt-secondary hover:bg-ink-800 hover:text-txt-primary",
                mapLocked &&
                  "cursor-not-allowed opacity-50 hover:bg-transparent",
              );
              if (mapLocked)
                return (
                  <span
                    key={href}
                    aria-disabled="true"
                    title={t("mapLockedHint")}
                    className={classes}
                  >
                    <Icon className="size-[18px]" aria-hidden="true" />
                    <span>{label}</span>
                  </span>
                );
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={classes}
                >
                  <Icon className="size-[18px]" aria-hidden="true" />
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-3 border-t border-ink-800 pt-4">
          <AccessibilityMenu />

          <div className="flex items-center justify-between gap-2 text-txt-secondary">
            <LocaleSwitch />
            <ThemeToggle />
          </div>

          <p className="font-body text-body-sm text-txt-tertiary">
            {copy.settings.storageNote}
          </p>

          <Link
            href="/perfil"
            aria-current={profileActive ? "page" : undefined}
            className={cn(
              "flex min-h-16 items-center gap-3 rounded-md border-t border-ink-800 px-3 py-3 transition-colors hover:bg-ink-800 hover:text-txt-primary",
              profileActive && "bg-ink-800 text-txt-primary",
            )}
            aria-label={`Perfil de ${profileName}`}
          >
            <Avatar photo={data.photo} name={profileName} />
            <span className="min-w-0">
              <span className="block truncate font-label text-label-lg text-gold-300">
                {profileName}
              </span>
              <span className="block truncate font-body text-body-sm text-xs text-txt-secondary">
                Python Professional
              </span>
            </span>
          </Link>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">{children}</div>
    </div>
  );
}

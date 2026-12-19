"use client";

import { Home, ListChecks, Map as MapIcon, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Avatar } from "@/frontend/components/learning/avatar";
import {
  TitleBadge,
  titleRank,
} from "@/frontend/components/learning/title-badge";
import rankStyles from "@/frontend/components/learning/title-badge.module.css";
import { AccessibilityMenu } from "@/frontend/layout/accessibility-menu";
import { AriadneMark, BrandLockup } from "@/frontend/layout/brand";
import { LocaleSwitch } from "@/frontend/layout/locale-switch";
import { ThemeToggle } from "@/frontend/layout/theme-toggle";
import { useUiCopy } from "@/frontend/shared/lib/ui-copy";
import { cn } from "@/frontend/shared/lib/utils";
import { useLearning } from "@/frontend/shared/stores/learning-store";
import { usePreferences } from "@/frontend/shared/stores/preferences";

// Full prefetch reuses these client-owned learning pages in the browser router cache.
// API responses and anonymous server sessions keep their existing cache boundaries.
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
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const aside = useRef<HTMLElement>(null);
  const { locale } = usePreferences();
  const label = (es: string, en: string) => (locale === "es" ? es : en);
  const changeOpen = useCallback((value: boolean) => {
    setOpen(value);
    try {
      sessionStorage.setItem("ariadne.sidebar", String(value));
    } catch {
      /* Keep the menu usable without storage. */
    }
    if (!value) requestAnimationFrame(() => toggle.current?.focus());
  }, []);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 1023px)");
    function sync() {
      const focusRoute =
        pathname.startsWith("/mapa") ||
        pathname.startsWith("/lecciones") ||
        pathname.startsWith("/diagnostico") ||
        pathname.startsWith("/unidad") ||
        pathname.startsWith("/glosario") ||
        pathname.startsWith("/logros");
      let preferred = true;
      try {
        preferred = sessionStorage.getItem("ariadne.sidebar") !== "false";
        if (pathname === "/home" && !media.matches) {
          preferred = true;
          sessionStorage.setItem("ariadne.sidebar", "true");
        }
      } catch {
        /* Preference storage is optional. */
      }
      setMobile(media.matches);
      setOpen(
        !media.matches && (pathname === "/home" || (!focusRoute && preferred)),
      );
    }
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    if (mobile) {
      document.body.style.overflow = "hidden";
      aside.current?.querySelector<HTMLButtonElement>("button")?.focus();
    }
    function key(event: KeyboardEvent) {
      if (document.querySelector("dialog[open]")) return;
      if (event.key === "Escape") {
        changeOpen(false);
      }
      if (event.key === "Tab" && mobile) {
        const items = aside.current?.querySelectorAll<HTMLElement>(
          'a[href], button, [tabindex="0"]',
        );
        const first = items?.[0],
          last = items?.[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    }
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", key);
    };
  }, [open, mobile, changeOpen]);

  const navigation = useNavigation();
  const copy = useUiCopy();
  const t = useTranslations("ui.nav");
  const data = useLearning();
  const profileName = data.name || "Invitado";
  const rank = titleRank(data.title);
  const profileActive =
    pathname === "/perfil" || pathname.startsWith("/perfil/");

  return (
    <div className="flex min-h-dvh flex-row bg-ink-950">
      <button
        ref={toggle}
        type="button"
        aria-label={label("Abrir menú", "Open menu")}
        aria-expanded={open}
        aria-controls="app-sidebar"
        onClick={() => changeOpen(true)}
        className={`${open ? "hidden" : "fixed"} left-3 top-3 z-30 rounded-xl border border-ink-700 bg-ink-900 p-2`}
      >
        <AriadneMark />
      </button>
      {open && (
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => changeOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}
      <aside
        ref={aside}
        id="app-sidebar"
        role={mobile ? "dialog" : undefined}
        aria-label={label("Menú principal", "Main menu")}
        inert={!open}
        className={`${open ? "flex" : "hidden"} fixed left-0 top-0 z-50 h-dvh w-64 shrink-0 flex-col justify-between overflow-y-auto border-r border-ink-800 bg-ink-900 p-5 lg:sticky`}
      >
        <div className="flex flex-col gap-8">
          <div className="flex items-center justify-between gap-2">
            <BrandLockup />
            <button
              type="button"
              onClick={() => changeOpen(false)}
              aria-label={label("Cerrar menú", "Close menu")}
              className="rounded-lg p-2 hover:bg-ink-800"
            >
              <X className="size-5" />
            </button>
          </div>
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
                  prefetch={true}
                  key={href}
                  href={href}
                  onClick={() => {
                    if (window.matchMedia("(max-width: 1023px)").matches)
                      changeOpen(false);
                  }}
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
            prefetch={true}
            href="/perfil"
            onClick={() => {
              if (window.matchMedia("(max-width: 1023px)").matches)
                changeOpen(false);
            }}
            aria-current={profileActive ? "page" : undefined}
            className={cn(
              "flex min-h-16 items-center gap-3 rounded-md border-t border-ink-800 px-3 py-3 transition-colors hover:bg-ink-800 hover:text-txt-primary",
              profileActive && "bg-ink-800 text-txt-primary",
              rank && `${rank.theme} ${rankStyles.panel}`,
            )}
            aria-label={`Perfil de ${profileName}`}
          >
            <Avatar photo={data.photo} name={profileName} />
            <span className="min-w-0">
              <span
                className={`${rankStyles.name} block truncate font-label text-label-lg`}
              >
                {profileName}
              </span>
              <span className="mt-1 block">
                <TitleBadge id={data.title} locale={locale} />
              </span>
            </span>
          </Link>
        </div>
      </aside>
      <div inert={mobile && open} className="flex min-w-0 flex-1 flex-col">
        {children}
      </div>
    </div>
  );
}

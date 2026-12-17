"use client";
import {
  BookOpen,
  House,
  ListChecks,
  Map as MapIcon,
  PanelLeftClose,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { AccessibilityMenu } from "@/frontend/layout/accessibility-menu";
import { AriadneMark, Brand } from "@/frontend/layout/brand";
import { ConnectionNotice } from "@/frontend/layout/degradation-status";
import { LocaleSwitch } from "@/frontend/layout/locale-switch";
import { ThemeToggle } from "@/frontend/layout/theme-toggle";
import { useLearning } from "@/frontend/shared/stores/learning-store";
import { Avatar } from "./avatar";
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
  const [open, setOpenState] = useState(false);
  const [mobile, setMobile] = useState(false);
  const aside = useRef<HTMLElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  function setOpen(value: boolean) {
    setOpenState(value);
    try {
      sessionStorage.setItem("ariadne.ui.sidebar", String(value));
    } catch {
      /* Keep navigation usable without storage. */
    }
  }
  function closeMenu() {
    setOpen(false);
    requestAnimationFrame(() => opener.current?.focus());
  }

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const sync = () => setMobile(!query.matches);
    sync();
    query.addEventListener("change", sync);
    try {
      setOpenState(
        query.matches &&
          sessionStorage.getItem("ariadne.ui.sidebar") !== "false",
      );
    } catch {
      setOpenState(query.matches);
    }
    return () => query.removeEventListener("change", sync);
  }, []);
  const nav = [
    ["/", "home", House],
    ["/diagnostico", "diagnostic", ListChecks],
    ["/mapa", "map", MapIcon],
    ["/progreso", "progress", BookOpen],
  ] as const;
  return (
    <div className="min-h-dvh bg-surface text-on-surface">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-24 focus:top-4 focus:z-50 focus:bg-surface-card focus:p-4"
      >
        {t("continue")}
      </a>
      {landing ? (
        <header className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-5 sm:px-10">
          <Brand />
          <div className="flex items-center gap-2">
            <AccessibilityMenu variant="compact" />
            {data.name && (
              <Link href="/perfil" aria-label={t("profile")}>
                <Avatar photo={data.photo} name={data.name} />
              </Link>
            )}
          </div>
        </header>
      ) : (
        <>
          <aside
            ref={aside}
            id="learning-navigation"
            onKeyDown={(event) => {
              if (event.key === "Escape" && open) {
                closeMenu();
                return;
              }
              if (event.key === "Tab" && open && mobile) {
                const items = aside.current?.querySelectorAll<HTMLElement>(
                  "a[href],button,input,select",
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
            }}
            className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-outline bg-surface-sidebar pb-[max(1.25rem,env(safe-area-inset-bottom))] ${open ? "w-64" : "w-20"}`}
          >
            <div
              className={`flex min-h-24 items-center ${open ? "justify-between px-5" : "justify-center"}`}
            >
              {open ? (
                <>
                  <Brand />
                  <button
                    type="button"
                    aria-label={t("closeMenu")}
                    aria-expanded={open}
                    aria-controls="learning-navigation"
                    onClick={closeMenu}
                    className="flex size-11 items-center justify-center rounded-md text-on-surface-variant hover:bg-surface-elevated"
                  >
                    <PanelLeftClose className="size-5" aria-hidden="true" />
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  className="flex size-12 items-center justify-center rounded-md text-primary hover:bg-surface-elevated"
                  aria-label={t("openMenu")}
                  aria-expanded={open}
                  aria-controls="learning-navigation"
                  ref={opener}
                  onClick={() => {
                    setOpen(true);
                    requestAnimationFrame(() =>
                      aside.current?.querySelector<HTMLElement>("a")?.focus(),
                    );
                  }}
                >
                  <AriadneMark className="size-8" />
                </button>
              )}
            </div>
            {open && (
              <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4">
                <nav aria-label={t("navigation")} className="space-y-2">
                  {nav.map(([href, key, Icon]) => (
                    <Link
                      key={href}
                      href={href}
                      aria-current={path === href ? "page" : undefined}
                      onClick={() => {
                        if (window.innerWidth < 1024) setOpen(false);
                      }}
                      className={`flex min-h-12 items-center gap-3 rounded-lg px-4 transition-colors ${path === href ? "bg-primary-container text-on-primary-container" : "text-on-surface-variant hover:bg-surface-elevated hover:text-on-surface"}`}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                      {t(key)}
                    </Link>
                  ))}
                </nav>
                <div className="mt-auto space-y-3 border-t border-outline pt-5">
                  <AccessibilityMenu />
                  <div className="flex items-center justify-between gap-2 px-1">
                    <LocaleSwitch />
                    <ThemeToggle />
                  </div>
                  <Link
                    href="/perfil"
                    onClick={() => {
                      if (window.innerWidth < 1024) setOpen(false);
                    }}
                    className="flex min-h-16 items-center gap-3 rounded-lg bg-surface-elevated p-3 transition-colors hover:bg-primary-container"
                  >
                    <Avatar photo={data.photo} name={data.name} />
                    <span className="min-w-0">
                      <span className="block truncate font-medium">
                        {data.name || t("profile")}
                      </span>
                      <span className="text-sm text-on-surface-variant">
                        {t("profile")}
                      </span>
                    </span>
                  </Link>
                </div>
              </div>
            )}
          </aside>
          {open && (
            <button
              type="button"
              tabIndex={-1}
              aria-label={t("closeMenu")}
              onClick={closeMenu}
              className="fixed inset-y-0 left-64 right-0 z-30 bg-scrim/70 lg:hidden"
            />
          )}
        </>
      )}
      <div
        inert={!landing && mobile && open}
        className={landing ? "" : open ? "pl-20 lg:pl-64" : "pl-20"}
      >
        <main
          id="main"
          className={`mx-auto w-full min-w-0 space-y-8 px-5 py-8 sm:px-8 lg:px-12 lg:py-12 ${landing ? "max-w-7xl" : "max-w-6xl"}`}
        >
          <ConnectionNotice />
          {children}
        </main>
      </div>
    </div>
  );
}
export const panel =
  "rounded-2xl border border-outline bg-surface-card p-5 sm:p-8";
export const field =
  "min-h-12 w-full rounded-lg border border-outline bg-surface px-4 py-3 text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30";

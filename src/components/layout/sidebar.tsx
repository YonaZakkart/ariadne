"use client";

import { ListChecks, Map as MapIcon, Terminal, TrendingUp } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const NAVIGATION = [
  { href: "/mapa", label: "Mapa de Ruta", icon: MapIcon },
  { href: "/diagnostico/informe", label: "Diagnóstico", icon: ListChecks },
  { href: "/progreso", label: "Mi Progreso", icon: TrendingUp },
];

function BrandMark() {
  return (
    <div className="flex items-center gap-3 px-2">
      <div className="flex size-8 items-center justify-center rounded-sm border border-primary/40 bg-primary/15 text-primary">
        <Terminal className="size-[18px]" aria-hidden="true" />
      </div>
      <div className="flex flex-col">
        <span className="font-title text-title-md tracking-tight text-on-surface">
          PySistemas
        </span>
        <span className="font-mono text-mono-sm text-on-surface-variant">
          Ing. Software
        </span>
      </div>
    </div>
  );
}

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col justify-between border-r border-outline bg-surface-sidebar p-5 lg:flex">
      <div className="flex flex-col gap-8">
        <BrandMark />

        <nav
          aria-label="Navegación principal"
          className="flex flex-col gap-1.5"
        >
          {NAVIGATION.map(({ href, label, icon: Icon }) => {
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2.5 font-label text-label-lg transition-colors",
                  active
                    ? "border border-primary/35 bg-primary/10 text-on-primary-container"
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

      <div className="border-t border-outline pt-4">
        <div className="flex items-center justify-between rounded-md border border-outline bg-surface-card px-3 py-2.5">
          <span className="font-label text-label-sm text-on-surface-variant">
            Nivel: Intermedio
          </span>
          <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
        </div>
      </div>
    </aside>
  );
}

export function MobileTopNav() {
  const pathname = usePathname();

  return (
    <div className="flex items-center justify-between gap-3 border-b border-outline bg-surface-sidebar px-4 py-3 lg:hidden">
      <BrandMark />
      <nav
        aria-label="Navegación principal"
        className="flex items-center gap-1"
      >
        {NAVIGATION.map(({ href, label, icon: Icon }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-label={label}
              aria-current={active ? "page" : undefined}
              className={cn(
                "rounded-md p-2 transition-colors",
                active
                  ? "border border-primary/35 bg-primary/10 text-primary"
                  : "text-on-surface-variant hover:bg-surface-elevated hover:text-on-surface",
              )}
            >
              <Icon className="size-[18px]" aria-hidden="true" />
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

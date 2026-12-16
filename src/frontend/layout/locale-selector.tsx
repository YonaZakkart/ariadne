"use client";

import type { Locale } from "@/frontend/shared/lib/locale";
import { cn } from "@/frontend/shared/lib/utils";

const OPTIONS: { value: Locale; label: string; title: string }[] = [
  { value: "es", label: "ES", title: "Español" },
  { value: "en", label: "EN", title: "English" },
];

export function LocaleSelector({
  value,
  onChange,
  className,
}: {
  value: Locale;
  onChange: (locale: Locale) => void;
  className?: string;
}) {
  return (
    <fieldset
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-outline bg-surface-card p-1",
        className,
      )}
    >
      <legend className="sr-only">Idioma / Language</legend>
      {OPTIONS.map((option) => {
        const active = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            title={option.title}
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={cn(
              "rounded-full px-3 py-1 font-mono text-mono-sm transition-colors",
              active
                ? "bg-primary text-on-primary"
                : "text-on-surface-variant hover:bg-surface-elevated hover:text-on-surface",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </fieldset>
  );
}

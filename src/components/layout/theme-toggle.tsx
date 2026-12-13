"use client";

import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { setPreferences, useThemeResolved } from "@/lib/preferences";
import { useUiCopy } from "@/lib/ui-copy";

export function ThemeToggle() {
  const resolved = useThemeResolved();
  const copy = useUiCopy();
  const next = resolved === "dark" ? "light" : "dark";

  return (
    <Button
      variant="subtle"
      size="sm"
      aria-label={`${copy.settings.theme}: ${copy.settings[next]}`}
      onClick={() => setPreferences({ theme: next })}
      className="px-2.5"
    >
      {resolved === "dark" ? (
        <Sun className="size-4" aria-hidden="true" />
      ) : (
        <Moon className="size-4" aria-hidden="true" />
      )}
      <span className="sr-only">{copy.settings[next]}</span>
    </Button>
  );
}

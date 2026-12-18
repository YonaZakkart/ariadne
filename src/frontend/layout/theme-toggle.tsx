"use client";

import { Moon, Sun } from "lucide-react";

import { Button } from "@/frontend/components/ui/button";
import { useUiCopy } from "@/frontend/shared/lib/ui-copy";
import {
  setPreferences,
  useThemeResolved,
} from "@/frontend/shared/stores/preferences";

export function ThemeToggle() {
  const resolved = useThemeResolved();
  const copy = useUiCopy();
  const next = resolved === "dark" ? "light" : "dark";

  return (
    <Button
      variant="ghost"
      size="sm"
      aria-label={`${copy.settings.theme}: ${copy.settings[next]}`}
      onClick={() => setPreferences({ theme: next })}
      className="px-2.5 hover:bg-ink-800 hover:text-txt-primary"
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

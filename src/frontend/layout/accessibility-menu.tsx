"use client";

import { Check, Monitor, Moon, Settings, Sun, Trash2, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId, useRef, useState } from "react";
import { Button } from "@/frontend/components/ui/button";
import { deleteSession } from "@/frontend/services/api/client";
import { useUiCopy } from "@/frontend/shared/lib/ui-copy";
import { cn } from "@/frontend/shared/lib/utils";
import {
  clearUserData,
  setPreferences,
  type ThemePreference,
  usePreferences,
} from "@/frontend/shared/stores/preferences";
import { OwnKeySettings } from "./own-key-settings";

const THEMES: {
  value: ThemePreference;
  icon: typeof Sun;
  key: "dark" | "light" | "system";
}[] = [
  { value: "dark", icon: Moon, key: "dark" },
  { value: "light", icon: Sun, key: "light" },
  { value: "system", icon: Monitor, key: "system" },
];

function ToggleRow({
  label,
  hint,
  checked,
  onChange,
}: {
  label: string;
  hint: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex min-h-11 w-full items-center justify-between gap-4 rounded-md px-1 py-2 text-left transition-colors hover:bg-surface-elevated"
    >
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="font-label text-label-lg text-on-surface">
          {label}
        </span>
        <span className="font-body text-body-sm text-on-surface-variant">
          {hint}
        </span>
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors",
          checked
            ? "border-primary bg-primary"
            : "border-outline-strong bg-surface-elevated",
        )}
      >
        <span
          className={cn(
            "inline-block size-4 rounded-full bg-surface transition-transform",
            checked ? "translate-x-6" : "translate-x-1",
          )}
        />
      </span>
    </button>
  );
}

export function AccessibilityMenu({
  variant = "sidebar",
}: {
  variant?: "sidebar" | "compact";
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const preferences = usePreferences();
  const copy = useUiCopy();
  const t = useTranslations("degradation");
  const [resetError, setResetError] = useState(false);

  function open() {
    dialog.current?.showModal();
  }

  function close() {
    dialog.current?.close();
  }

  async function reset() {
    if (!window.confirm(copy.settings.resetConfirm)) return;
    setResetError(false);
    const deletion = deleteSession();
    clearUserData();
    try {
      await deletion;
    } catch {
      setResetError(true);
      return;
    }
    close();
    window.location.assign("/");
  }

  return (
    <>
      <Button
        variant="ghost"
        size={variant === "compact" ? "sm" : "md"}
        onClick={open}
        aria-label={copy.nav.settings}
        aria-haspopup="dialog"
        className={cn(
          variant === "sidebar" && "w-full justify-start",
          variant === "compact" && "px-2.5",
        )}
      >
        <Settings className="size-[18px]" aria-hidden="true" />
        {variant === "sidebar" ? <span>{copy.nav.settings}</span> : null}
      </Button>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") close();
        }}
        className="m-auto w-[min(94vw,520px)] rounded-lg border border-outline bg-surface-card p-0 text-on-surface shadow-elevated"
      >
        <div className="flex items-start justify-between gap-4 border-b border-outline p-5">
          <div className="flex flex-col gap-1">
            <h2
              id={titleId}
              className="font-display text-[26px] font-semibold leading-tight text-on-surface"
            >
              {copy.settings.title}
            </h2>
            <p
              id={descriptionId}
              className="font-body text-body-sm text-on-surface-variant"
            >
              {copy.settings.description}
            </p>
          </div>
          <Button
            variant="subtle"
            size="sm"
            onClick={close}
            aria-label={copy.common.close}
            className="shrink-0 px-2"
          >
            <X className="size-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="flex max-h-[70dvh] flex-col gap-6 overflow-y-auto p-5">
          <section className="flex flex-col gap-2">
            <h3 className="font-label text-label-lg text-on-surface">
              {copy.settings.theme}
            </h3>
            <fieldset className="grid grid-cols-3 gap-2">
              <legend className="sr-only">{copy.settings.theme}</legend>
              {THEMES.map(({ value, icon: Icon, key }) => {
                const active = preferences.theme === value;
                return (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPreferences({ theme: value })}
                    className={cn(
                      "flex min-h-11 items-center justify-center gap-2 rounded-md border px-2 font-label text-label-sm transition-colors",
                      active
                        ? "border-primary bg-primary-container text-on-primary-container"
                        : "border-outline bg-surface-elevated text-on-surface-variant hover:text-on-surface",
                    )}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    {copy.settings[key]}
                  </button>
                );
              })}
            </fieldset>
          </section>

          <section className="flex flex-col gap-1">
            <ToggleRow
              label={copy.settings.reading}
              hint={copy.settings.readingHint}
              checked={preferences.readingMode}
              onChange={(readingMode) => setPreferences({ readingMode })}
            />
            <ToggleRow
              label={copy.settings.plain}
              hint={copy.settings.plainHint}
              checked={preferences.plainLanguage}
              onChange={(plainLanguage) => setPreferences({ plainLanguage })}
            />
            <ToggleRow
              label={copy.settings.voice}
              hint={copy.settings.voiceHint}
              checked={preferences.voice}
              onChange={(voice) => setPreferences({ voice })}
            />
          </section>

          <section className="flex flex-col gap-2">
            <h3 className="font-label text-label-lg text-on-surface">
              {copy.settings.language}
            </h3>
            <fieldset className="flex gap-2">
              <legend className="sr-only">{copy.settings.language}</legend>
              {(["es", "en"] as const).map((locale) => {
                const active = preferences.locale === locale;
                return (
                  <button
                    key={locale}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPreferences({ locale })}
                    className={cn(
                      "flex min-h-11 min-w-16 items-center justify-center gap-2 rounded-md border px-4 font-mono text-mono-sm uppercase transition-colors",
                      active
                        ? "border-primary bg-primary-container text-on-primary-container"
                        : "border-outline bg-surface-elevated text-on-surface-variant hover:text-on-surface",
                    )}
                  >
                    {active ? (
                      <Check className="size-3.5" aria-hidden="true" />
                    ) : null}
                    {locale}
                  </button>
                );
              })}
            </fieldset>
            <p className="font-body text-body-sm text-on-surface-variant">
              {copy.settings.languageHint}
            </p>
          </section>

          <OwnKeySettings />

          <section className="flex flex-col gap-2 border-t border-outline pt-5">
            <Button
              variant="subtle"
              onClick={reset}
              className="w-full justify-start border-error/35 text-on-error-container hover:bg-error-container"
            >
              <Trash2 className="size-4" aria-hidden="true" />
              {copy.settings.reset}
            </Button>
            <p className="font-body text-body-sm text-on-surface-variant">
              {copy.settings.resetHint}
            </p>
            {resetError && (
              <p role="alert" className="text-sm text-error">
                {t("resetError")}
              </p>
            )}
          </section>
        </div>
      </dialog>
    </>
  );
}

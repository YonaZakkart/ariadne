"use client";

import { Check, Monitor, Moon, Settings, Sun, Trash2, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/frontend/components/ui/button";
import { deleteSession } from "@/frontend/services/api/client";
import { useUiCopy } from "@/frontend/shared/lib/ui-copy";
import { cn } from "@/frontend/shared/lib/utils";
import {
  resetLearningProgress,
  useLearning,
} from "@/frontend/shared/stores/learning-store";
import {
  clearUserData,
  setPreferences,
  type ThemePreference,
  usePreferences,
} from "@/frontend/shared/stores/preferences";
import { AiQuota } from "./ai-quota";
import { OwnKeySettings } from "./own-key-settings";

// Light/system preferences are stored now; the light palette lands later.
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
      className="flex min-h-11 w-full items-center justify-between gap-4 rounded-md px-1 py-2 text-left transition-colors hover:bg-ink-800"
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
            ? "border-green-500 bg-green-500"
            : "border-ink-600 bg-ink-800",
        )}
      >
        <span
          className={cn(
            "inline-block size-4 rounded-full transition-transform",
            checked ? "translate-x-6 bg-ink-950" : "translate-x-1 bg-ink-200",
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
  const data = useLearning();
  const pathname = usePathname();
  const registered = Boolean(data.name) && pathname !== "/";
  const [confirmation, setConfirmation] = useState<
    "delete" | "progress" | null
  >(null);
  const [isOpen, setIsOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [resetError, setResetError] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const confirmDialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = confirmDialog.current;
    if (confirmation) element?.showModal();
    return () => element?.close();
  }, [confirmation]);
  const titleId = useId();
  const descriptionId = useId();
  const preferences = usePreferences();
  const copy = useUiCopy();

  function open() {
    setConfirmation(null);
    setResetError(false);
    setIsOpen(true);
    dialog.current?.showModal();
  }

  function close() {
    if (busy) return;
    dialog.current?.close();
    setIsOpen(false);
  }

  async function reset() {
    if (confirmation === "progress") {
      if (!resetLearningProgress()) {
        setResetError(true);
        return;
      }
      setConfirmation(null);
      close();
      window.location.assign("/home");
      return;
    }
    setBusy(true);
    const deletion = deleteSession();
    clearUserData();
    // Local data is already gone; a failed server deletion stays queued and
    // the boot retry finishes it. Always land back at the start.
    try {
      await deletion;
    } catch {
      // Queued for retry on next load (see degradation service).
    }
    dialog.current?.close();
    window.location.assign("/");
  }

  const text = (es: string, en: string) =>
    preferences.locale === "es" ? es : en;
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
          variant === "sidebar" && "hover:bg-ink-800 hover:text-txt-primary",
        )}
      >
        <Settings className="size-[18px]" aria-hidden="true" />
        {variant === "sidebar" ? <span>{copy.nav.settings}</span> : null}
      </Button>

      <dialog
        ref={dialog}
        onClose={() => setIsOpen(false)}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && !confirmation && !busy) close();
        }}
        onCancel={(event) => {
          if (busy) event.preventDefault();
        }}
        className="m-auto w-[min(94vw,780px)] rounded-lg border border-ink-700 bg-ink-900 p-0 text-txt-primary shadow-2xl backdrop:bg-ink-950/75"
      >
        <div className="flex items-start justify-between gap-4 border-b border-ink-700 p-5">
          <div className="flex flex-col gap-1">
            <h2
              id={titleId}
              className="font-display text-[26px] font-semibold leading-tight text-txt-primary"
            >
              {copy.settings.title}
            </h2>
            <p
              id={descriptionId}
              className="font-body text-body-sm text-txt-secondary"
            >
              {copy.settings.description}
            </p>
          </div>
          <Button
            variant="subtle"
            size="sm"
            onClick={close}
            aria-label={copy.common.close}
            className="shrink-0 border-0 bg-transparent px-2 shadow-none"
          >
            <X className="size-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="flex max-h-[70dvh] flex-col gap-6 overflow-y-auto p-5">
          <h3 className="text-lg font-semibold text-accent">
            {text("Preferencias", "Preferences")}
          </h3>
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
                        : "border-ink-700 bg-ink-800 text-txt-secondary hover:bg-ink-700 hover:text-txt-primary",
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
                        : "border-ink-700 bg-ink-800 text-txt-secondary hover:bg-ink-700 hover:text-txt-primary",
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
          </section>

          {registered && (
            <section className="space-y-4 border-t border-ink-700 pt-5">
              <h3 className="text-lg font-semibold text-accent">
                {text("Créditos de IA", "AI credits")}
              </h3>
              {isOpen && <AiQuota />}
              <OwnKeySettings />
            </section>
          )}
          <section className="space-y-4 border-t border-ink-700 pt-5">
            <h3 className="text-lg font-semibold text-accent">
              {text("General", "General")}
            </h3>
            <details>
              <summary className="min-h-11 cursor-pointer py-2">
                {text("Sobre nosotros", "About us")}
              </summary>
              <p className="text-sm leading-7 text-txt-secondary">
                {text(
                  "Somos el equipo de Ariadne, un proyecto educativo creado para Ryze Hacks 2026. Queremos ayudarte a aprender Python a tu ritmo con lecciones accesibles, diagnósticos y una ruta de repaso personalizada. Ariadne te guía y Yoro te ayuda a practicar.",
                  "We are the Ariadne team, an educational project built for Ryze Hacks 2026. We help you learn Python at your own pace through accessible lessons, diagnostics and a personal review route. Ariadne guides you and Yoro helps you practice.",
                )}
              </p>
            </details>
            <a
              href="https://github.com/YonaZakkart/ariadne"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center text-blue-300"
            >
              {text("Código fuente", "Source code")} ↗
            </a>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {(
                [
                  ["/privacidad", text("Privacidad", "Privacy")],
                  ["/terminos", text("Términos", "Terms")],
                  ["/cookies", "Cookies"],
                  ["/accesibilidad", text("Accesibilidad", "Accessibility")],
                ] as const
              ).map(([href, title]) => (
                <Link
                  key={href}
                  href={href}
                  onClick={close}
                  className="inline-flex min-h-11 items-center text-blue-300"
                >
                  {title}
                </Link>
              ))}
            </div>
          </section>
          {registered && (
            <section className="space-y-3 border-t border-ink-700 pt-5">
              <h3 className="text-lg font-semibold text-accent">
                {text("Gestionar datos", "Manage data")}
              </h3>
              <div className="flex flex-wrap gap-3">
                <Button
                  variant="subtle"
                  onClick={() => setConfirmation("delete")}
                  className="border-red-500 text-red-500 hover:bg-red-500 hover:text-ink-950"
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                  {copy.settings.reset}
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => setConfirmation("progress")}
                >
                  {text("Reiniciar progreso", "Reset progress")}
                </Button>
              </div>
            </section>
          )}
          {confirmation && (
            <dialog
              ref={confirmDialog}
              onCancel={(event) => {
                if (busy) event.preventDefault();
                else setConfirmation(null);
              }}
              role="alertdialog"
              aria-modal="true"
              aria-labelledby={`${titleId}-confirm`}
              aria-describedby={`${descriptionId}-confirm`}
              className="m-auto w-[min(92vw,520px)] space-y-4 rounded-xl border border-red-500/50 bg-ink-950 p-5 text-txt-primary shadow-2xl backdrop:bg-black/60"
            >
              <h3 id={`${titleId}-confirm`} className="font-semibold">
                {text(
                  "¿Seguro que deseas continuar?",
                  "Are you sure you want to continue?",
                )}
              </h3>
              <p
                id={`${descriptionId}-confirm`}
                className="text-sm leading-6 text-txt-secondary"
              >
                {confirmation === "delete"
                  ? text(
                      "Elimina el progreso y las preferencias de este navegador, y tu sesión anónima del servidor.",
                      "Deletes progress and preferences from this browser and your anonymous server session.",
                    )
                  : text(
                      "Elimina el progreso actual y los títulos obtenidos. Conserva tu perfil, tus preferencias, el registro de lecciones hechas y tu racha.",
                      "Deletes current progress and earned titles. Keeps your profile, preferences, lesson activity and streak.",
                    )}
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  disabled={busy}
                  onClick={() => void reset()}
                  className="bg-red-600 text-white hover:bg-red-500"
                >
                  {confirmation === "delete"
                    ? text("Sí, borrar mis datos", "Yes, delete my data")
                    : text("Sí, reiniciar", "Yes, reset")}
                </Button>
                <Button
                  disabled={busy}
                  variant="secondary"
                  onClick={() => {
                    setConfirmation(null);
                    setResetError(false);
                  }}
                >
                  {text("Cancelar", "Cancel")}
                </Button>
              </div>
              {resetError && (
                <p role="alert" className="text-red-400">
                  {text(
                    "No se pudo guardar el cambio. Intenta de nuevo.",
                    "Could not save the change. Try again.",
                  )}
                </p>
              )}
            </dialog>
          )}
        </div>
      </dialog>
    </>
  );
}

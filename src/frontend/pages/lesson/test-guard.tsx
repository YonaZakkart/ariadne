"use client";

import { useEffect, useRef, useState } from "react";
import { Dialog } from "@/frontend/components/ui/dialog";
import { usePreferences } from "@/frontend/shared/stores/preferences";

/** Capture links before Next handles them. Reloads are safe because drafts persist. */
export function TestGuard({ onAbandon }: { onAbandon: () => void }) {
  const { locale } = usePreferences();
  const es = locale === "es";
  const [pending, setPending] = useState<(() => void) | null>(null);
  const continueButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (pending) continueButton.current?.focus();
  }, [pending]);
  const allowed = useRef(false);
  const backPending = useRef(false);
  useEffect(() => {
    const click = (event: MouseEvent) => {
      if (
        allowed.current ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const target =
        event.target instanceof Element
          ? event.target.closest<HTMLAnchorElement | HTMLButtonElement>(
              "a[href], [data-abandon-test]",
            )
          : null;
      if (
        !target ||
        (target instanceof HTMLAnchorElement &&
          (target.target === "_blank" ||
            target.hasAttribute("download") ||
            target.href === location.href))
      )
        return;
      event.preventDefault();
      event.stopPropagation();
      setPending(() => () => target.click());
    };
    // A same-URL entry gives Back a chance to ask before leaving this route.
    if (!window.history.state?.ariadneTest)
      window.history.pushState(
        { ...window.history.state, ariadneTest: true },
        "",
        window.location.href,
      );
    const pop = () => {
      if (allowed.current) return;
      if (backPending.current) {
        backPending.current = false;
        return;
      }
      backPending.current = true;
      window.history.go(1);
      setPending(() => () => window.history.go(-2));
    };
    document.addEventListener("click", click, true);
    window.addEventListener("popstate", pop);
    return () => {
      document.removeEventListener("click", click, true);
      window.removeEventListener("popstate", pop);
    };
  }, []);
  return (
    <Dialog
      open={!!pending}
      onOpenChange={(open) => {
        if (!open) setPending(null);
      }}
      title={es ? "¿Abandonar prueba?" : "Abandon test?"}
      description={
        es
          ? "Si sales, se descartará esta prueba en curso."
          : "Leaving will discard this test in progress."
      }
      closeLabel={es ? "Cerrar" : "Close"}
    >
      <div className="flex justify-end gap-3">
        <button
          type="button"
          className="min-h-11 rounded-xl border border-ink-700 px-4"
          onClick={() => {
            allowed.current = true;
            onAbandon();
            pending?.();
            setPending(null);
          }}
        >
          {es ? "Salir" : "Leave"}
        </button>
        <button
          type="button"
          ref={continueButton}
          className="min-h-11 rounded-xl bg-orange-400 px-4 font-semibold text-on-accent"
          onClick={() => setPending(null)}
        >
          {es ? "Continuar prueba" : "Continue test"}
        </button>
      </div>
    </Dialog>
  );
}

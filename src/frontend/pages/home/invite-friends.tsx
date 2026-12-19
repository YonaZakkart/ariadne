"use client";

import { Share2 } from "lucide-react";
import { useState } from "react";
import { Dialog } from "@/frontend/components/ui/dialog";
import { recordEngagement } from "@/frontend/shared/stores/learning-store";
import { usePreferences } from "@/frontend/shared/stores/preferences";

export function invitation(name: string, locale: "es" | "en", url: string) {
  return locale === "es"
    ? `${name} te invita a aprender y practicar programación en Python con Ariadne y Yoro! ${url}`
    : `${name} invites you to learn and practice Python programming with Ariadne and Yoro! ${url}`;
}
export function InviteFriends({
  name,
  count,
}: {
  name: string;
  count: number;
}) {
  const { locale } = usePreferences();
  const es = locale === "es";
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const url =
    typeof window === "undefined"
      ? "https://ariadne-studio.vercel.app/"
      : `${window.location.origin}/`;
  const message = invitation(name, locale, url);
  function shared() {
    if (!recordEngagement("invite"))
      setError(
        es
          ? "No se pudo guardar la invitación."
          : "The invitation could not be saved.",
      );
    else {
      setError("");
      setOpen(false);
    }
  }
  async function share() {
    if (pending) return;
    setError("");
    if (!navigator.share) {
      setOpen(true);
      return;
    }
    setPending(true);
    try {
      await navigator.share({
        title: "Ariadne",
        text: invitation(name, locale, "").trim(),
        url,
      });
      shared();
    } catch (error) {
      if (!(error instanceof Error && error.name === "AbortError"))
        setOpen(true);
    } finally {
      setPending(false);
    }
  }
  return (
    <section className="mt-8 rounded-2xl border border-ink-800 bg-bg-secondary p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <Share2 aria-hidden="true" className="size-6 text-gold-300" />
        <span className="font-mono text-accent">{count} / 5</span>
      </div>
      <h2 className="mt-4 text-lg font-semibold">
        {es
          ? "El camino es mejor con amigos"
          : "Learning is better with friends"}
      </h2>
      <p className="mt-2 text-sm leading-7 text-txt-secondary">
        {es
          ? "Invita a tus amigos a aprender Python con Ariadne y Yoro."
          : "Invite your friends to learn Python with Ariadne and Yoro."}
      </p>
      <button
        type="button"
        disabled={pending}
        onClick={() => void share()}
        className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent px-5 font-semibold text-on-accent disabled:opacity-50"
      >
        <Share2 aria-hidden="true" className="size-4" />
        {es ? "Invitar" : "Invite"}
      </button>
      {error && (
        <p role="alert" className="mt-3 text-sm text-red-400">
          {error}
        </p>
      )}
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title={es ? "Comparte la invitación" : "Share the invitation"}
        description={
          es
            ? "Elige dónde compartirla. Al abrir una opción se contará una invitación."
            : "Choose where to share it. Opening an option counts as one invitation."
        }
        closeLabel={es ? "Cerrar" : "Close"}
      >
        <p className="mb-4 rounded-lg bg-ink-800 p-3 text-sm leading-7 text-txt-secondary">
          {message}
        </p>
        <div className="grid gap-3">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={shared}
            className="min-h-11 rounded-lg border border-ink-700 p-3 text-center text-txt-primary"
          >
            WhatsApp
          </a>
          <a
            href={`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(invitation(name, locale, "").trim())}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={shared}
            className="min-h-11 rounded-lg border border-ink-700 p-3 text-center text-txt-primary"
          >
            Telegram
          </a>
          <button
            type="button"
            className="min-h-11 rounded-lg bg-accent p-3 font-semibold text-on-accent"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(message);
                shared();
              } catch {
                setError(
                  es
                    ? "No se pudo copiar. Prueba otra opción."
                    : "Could not copy. Try another option.",
                );
              }
            }}
          >
            {es ? "Copiar invitación" : "Copy invitation"}
          </button>
        </div>
      </Dialog>
    </section>
  );
}

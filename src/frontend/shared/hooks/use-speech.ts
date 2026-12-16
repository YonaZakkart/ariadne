"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import type { Locale } from "@/frontend/shared/lib/locale";

export type SpeechState = "idle" | "speaking" | "paused";

export function useSpeech(locale: Locale) {
  const [state, setState] = useState<SpeechState>("idle");
  const utterance = useRef<SpeechSynthesisUtterance | null>(null);
  const supported =
    typeof window !== "undefined" && "speechSynthesis" in window;

  const stop = useCallback(() => {
    if (supported) window.speechSynthesis.cancel();
    utterance.current = null;
    setState("idle");
  }, [supported]);

  useEffect(() => {
    return () => {
      if (supported) window.speechSynthesis.cancel();
    };
  }, [supported]);

  const speak = useCallback(
    (text: string) => {
      if (!supported) return;
      window.speechSynthesis.cancel();
      const next = new SpeechSynthesisUtterance(
        text.replaceAll("`", "").replaceAll("**", ""),
      );
      next.lang = locale === "en" ? "en-US" : "es-ES";
      next.rate = 0.95;
      next.onend = () => setState("idle");
      next.onerror = () => setState("idle");
      utterance.current = next;
      window.speechSynthesis.speak(next);
      setState("speaking");
    },
    [locale, supported],
  );

  const pause = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.pause();
    setState("paused");
  }, [supported]);

  const resume = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.resume();
    setState("speaking");
  }, [supported]);

  return { supported, state, speak, pause, resume, stop };
}

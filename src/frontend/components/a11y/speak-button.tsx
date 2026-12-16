"use client";

import { Pause, Play, Square, Volume2 } from "lucide-react";

import { Button } from "@/frontend/components/ui/button";
import { useSpeech } from "@/frontend/shared/hooks/use-speech";
import { useUiCopy } from "@/frontend/shared/lib/ui-copy";
import { usePreferences } from "@/frontend/shared/stores/preferences";

export function SpeakButton({
  text,
  size = "sm",
  className,
  forceVisible = false,
  disabled = false,
}: {
  text: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  forceVisible?: boolean;
  disabled?: boolean;
}) {
  const preferences = usePreferences();
  const copy = useUiCopy();
  const { supported, state, speak, pause, resume, stop } = useSpeech(
    preferences.locale,
  );

  if ((!preferences.voice && !forceVisible) || (!supported && !forceVisible)) {
    return null;
  }

  const label =
    state === "speaking"
      ? copy.common.pause
      : state === "paused"
        ? copy.common.resume
        : copy.common.listen;

  function toggle() {
    if (state === "speaking") {
      pause();
      return;
    }
    if (state === "paused") {
      resume();
      return;
    }
    speak(text);
  }

  return (
    <span className={`inline-flex items-center gap-1.5 ${className ?? ""}`}>
      <Button
        variant="subtle"
        size={size}
        onClick={toggle}
        aria-label={label}
        aria-pressed={state === "speaking"}
        disabled={disabled || !supported || !text.trim()}
      >
        {state === "speaking" ? (
          <Pause className="size-4" aria-hidden="true" />
        ) : state === "paused" ? (
          <Play className="size-4" aria-hidden="true" />
        ) : (
          <Volume2 className="size-4" aria-hidden="true" />
        )}
        <span className="hidden sm:inline">{label}</span>
      </Button>
      {state !== "idle" ? (
        <Button
          variant="ghost"
          size={size}
          onClick={stop}
          aria-label={copy.common.stop}
        >
          <Square className="size-3.5" aria-hidden="true" />
        </Button>
      ) : null}
    </span>
  );
}

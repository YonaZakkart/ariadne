import type { ComponentProps } from "react";
import { useId } from "react";

import { cn } from "@/frontend/shared/lib/utils";

export interface InputProps extends ComponentProps<"input"> {
  label?: string;
  hint?: string;
  error?: string;
}

export function Input({
  className,
  error,
  hint,
  id,
  label,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  const input = (
    <input
      id={inputId}
      aria-describedby={describedBy}
      aria-invalid={error ? true : undefined}
      className={cn(
        "min-h-11 w-full rounded-md border border-outline bg-surface-elevated px-3 py-2 font-body text-body-md text-on-surface placeholder:text-on-surface-muted disabled:cursor-not-allowed disabled:opacity-55",
        className,
      )}
      {...props}
    />
  );

  if (!label && !hint && !error) return input;

  return (
    <div className="flex flex-col gap-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          className="font-label text-label-lg text-on-surface"
        >
          {label}
        </label>
      ) : null}
      {input}
      {hint ? (
        <p id={hintId} className="font-body text-body-sm text-on-surface-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="font-body text-body-sm text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

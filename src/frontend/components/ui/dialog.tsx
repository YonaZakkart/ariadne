"use client";

import { X } from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useId, useRef } from "react";

import { Button } from "@/frontend/components/ui/button";
import { cn } from "@/frontend/shared/lib/utils";

export function Dialog({
  children,
  className,
  description,
  closeLabel,
  onOpenChange,
  open,
  title,
}: {
  children: ReactNode;
  className?: string;
  description: string;
  closeLabel: string;
  onOpenChange: (open: boolean) => void;
  open: boolean;
  title: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={() => onOpenChange(false)}
      className={cn(
        "m-auto w-[min(94vw,520px)] rounded-lg border border-outline bg-surface-card p-0 text-on-surface shadow-elevated backdrop:bg-scrim/70",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4 border-b border-outline p-5">
        <div className="flex flex-col gap-1">
          <h2 id={titleId} className="font-display text-xl font-semibold">
            {title}
          </h2>
          <p
            id={descriptionId}
            className="font-body text-body-sm text-on-surface-variant"
          >
            {description}
          </p>
        </div>
        <Button
          variant="subtle"
          size="sm"
          aria-label={closeLabel}
          onClick={() => onOpenChange(false)}
        >
          <X className="size-4" aria-hidden="true" />
        </Button>
      </div>
      <div className="p-5">{children}</div>
    </dialog>
  );
}

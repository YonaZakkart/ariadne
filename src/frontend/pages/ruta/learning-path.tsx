"use client";

import { Check, Circle, SkipForward } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Badge } from "@/frontend/components/ui/badge";
import { Button, buttonVariants } from "@/frontend/components/ui/button";
import { AppShell } from "@/frontend/layout/app-shell";
import {
  type ApiPathItem,
  getPath,
  updatePath,
} from "@/frontend/services/api/client";
import { useUiCopy } from "@/frontend/shared/lib/ui-copy";
import { cn } from "@/frontend/shared/lib/utils";
import { usePreferences } from "@/frontend/shared/stores/preferences";
import { conceptById } from "@/shared/content/concepts";

function statusLabel(
  status: ApiPathItem["status"],
  copy: ReturnType<typeof useUiCopy>,
) {
  if (status === "active") return copy.flow.active;
  if (status === "done") return copy.flow.done;
  if (status === "skipped") return copy.flow.skipped;
  return copy.flow.pending;
}

export function LearningPath() {
  const copy = useUiCopy();
  const preferences = usePreferences();
  const [items, setItems] = useState<ApiPathItem[]>([]);
  const [rationale, setRationale] = useState("");
  const [status, setStatus] = useState<"loading" | "ready" | "empty" | "error">(
    "loading",
  );
  const [updating, setUpdating] = useState<string | null>(null);

  const loadPath = useCallback(async () => {
    setStatus("loading");
    try {
      const response = await getPath();
      setItems(response.items);
      setRationale(response.rationale);
      setStatus(response.items.length > 0 ? "ready" : "empty");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    void loadPath();
  }, [loadPath]);

  async function changeStatus(
    itemId: string,
    nextStatus: "active" | "skipped",
  ) {
    setUpdating(itemId);
    try {
      const response = await updatePath({ itemId, status: nextStatus });
      setItems(response.items);
    } catch {
      setStatus("error");
    } finally {
      setUpdating(null);
    }
  }

  return (
    <AppShell>
      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        <header className="flex flex-col gap-3 border-b border-outline pb-6">
          <span className="font-mono text-mono-sm uppercase tracking-[0.16em] text-primary">
            {copy.flow.pathEyebrow}
          </span>
          <h1 className="font-display text-display-md-mobile text-on-surface sm:text-display-md">
            {copy.flow.pathTitle}
          </h1>
          <p className="max-w-3xl font-body text-body-md text-on-surface-variant">
            {copy.flow.pathDescription}
          </p>
        </header>

        {status === "loading" ? (
          <output className="font-body text-body-md text-on-surface-variant">
            {copy.flow.pathLoading}
          </output>
        ) : status === "error" ? (
          <section className="flex max-w-lg flex-col gap-4 rounded-lg border border-error/40 bg-error-container p-6">
            <p
              role="alert"
              className="font-body text-body-md text-on-error-container"
            >
              {copy.flow.pathError}
            </p>
            <Button onClick={() => void loadPath()}>{copy.flow.retry}</Button>
          </section>
        ) : status === "empty" ? (
          <section className="rounded-lg border border-outline bg-surface-card p-6">
            <p className="font-body text-body-md text-on-surface-variant">
              {copy.flow.pathEmpty}
            </p>
          </section>
        ) : (
          <>
            <p className="rounded-md border border-primary/30 bg-primary-container p-4 font-body text-body-md text-on-primary-container">
              {rationale}
            </p>
            <ol className="flex flex-col gap-3">
              {items.map((item, index) => {
                const concept = conceptById.get(item.conceptId);
                if (!concept) return null;
                const title = concept.title[preferences.locale];
                const isActive = item.status === "active";
                const isDone = item.status === "done";
                return (
                  <li key={item.id} className="relative">
                    {index < items.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="absolute left-5 top-12 h-[calc(100%-1.5rem)] w-px bg-outline"
                      />
                    ) : null}
                    <article
                      className={cn(
                        "relative flex flex-col gap-4 rounded-lg border p-5 sm:flex-row sm:items-center sm:justify-between",
                        isActive
                          ? "border-primary bg-primary-container"
                          : "border-outline bg-surface-card",
                      )}
                    >
                      <div className="flex items-start gap-4">
                        <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full border border-primary/50 bg-surface text-primary">
                          {isDone ? (
                            <Check className="size-5" aria-hidden="true" />
                          ) : isActive ? (
                            <Circle
                              className="size-4 fill-current"
                              aria-hidden="true"
                            />
                          ) : (
                            <span className="font-mono text-mono-sm">
                              {index + 1}
                            </span>
                          )}
                        </span>
                        <div className="flex flex-col gap-1">
                          <span className="font-mono text-mono-sm text-on-surface-variant">
                            {copy.flow.pathStep} {index + 1} ·{" "}
                            {statusLabel(item.status, copy)}
                          </span>
                          <h2 className="font-title text-title-lg text-on-surface">
                            {title}
                          </h2>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                        <Badge
                          variant={
                            isDone
                              ? "success"
                              : isActive
                                ? "warning"
                                : "neutral"
                          }
                        >
                          {statusLabel(item.status, copy)}
                        </Badge>
                        {isActive ? (
                          <>
                            <Button
                              disabled={updating === item.id}
                              onClick={() =>
                                void changeStatus(item.id, "skipped")
                              }
                              variant="subtle"
                            >
                              <SkipForward
                                className="size-4"
                                aria-hidden="true"
                              />
                              {copy.flow.skip}
                            </Button>
                            <Link
                              href={`/unidad/${concept.id}`}
                              className={buttonVariants({ size: "sm" })}
                            >
                              {copy.flow.accept}
                            </Link>
                          </>
                        ) : null}
                      </div>
                    </article>
                  </li>
                );
              })}
            </ol>
          </>
        )}
      </div>
    </AppShell>
  );
}

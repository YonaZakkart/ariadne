"use client";

import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  allLessons,
  curriculum,
  lessonState,
  moduleProgress,
  totalLessons,
} from "@/content/curriculum";
import { resetProgress, useCompletedLessons } from "@/lib/progress-storage";

const STATUS_SYMBOL = {
  completed: "✓",
  review: "!",
  available: "→",
  locked: "•",
} as const;

const STATUS_TONE = {
  completed: "text-on-success-container",
  review: "text-primary",
  available: "text-on-surface",
  locked: "text-on-surface-muted",
} as const;

export function ProgressOverview() {
  const completed = useCompletedLessons();
  const percent = Math.round((completed.length / totalLessons) * 100);
  const states = allLessons.map((lesson) => ({
    lesson,
    state: lessonState(lesson.code, completed),
  }));
  const reviewLessons = states.filter((item) => item.state === "review").length;
  const lockedLessons = states.filter((item) => item.state === "locked").length;

  function onReset() {
    if (
      window.confirm("¿Reiniciar todo el progreso guardado en este navegador?")
    ) {
      resetProgress();
    }
  }

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8">
      <header className="flex flex-col items-start justify-between gap-6 border-b border-outline pb-6 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-mono-sm uppercase text-primary">
            Mi progreso · Python 3.12
          </span>
          <h1 className="font-display text-display-md-mobile text-on-surface sm:text-display-md">
            Mi Progreso
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="subtle" onClick={onReset}>
            Reiniciar progreso
          </Button>
          <Link
            href="/mapa"
            className={buttonVariants({ variant: "secondary" })}
          >
            Volver al mapa
          </Link>
        </div>
      </header>

      <section className="flex flex-col gap-4 rounded-lg border border-outline bg-surface-card p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-lg text-on-surface-variant">
              Avance total del currículo
            </span>
            <span className="font-mono text-display-md tabular-nums text-on-surface">
              {completed.length} / {totalLessons}
            </span>
          </div>
          <span className="font-mono text-headline-md tabular-nums text-primary">
            {percent}%
          </span>
        </div>
        <div
          className="h-2 overflow-hidden rounded-full bg-surface-elevated"
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-primary"
            style={{ width: `${percent}%` }}
          />
        </div>
        <div className="flex flex-wrap gap-2 pt-1">
          <Badge variant="success">✓ {completed.length} completadas</Badge>
          <Badge variant="warning">! {reviewLessons} para repasar</Badge>
          <Badge variant="neutral">{lockedLessons} bloqueadas</Badge>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="font-headline text-headline-md text-on-surface">
          Desglose por módulo
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {curriculum.map((module) => {
            const progress = moduleProgress(module, completed);
            const modulePercent = Math.round(
              (progress.completed / progress.total) * 100,
            );
            return (
              <article
                key={module.code}
                className="flex flex-col gap-4 rounded-lg border border-outline bg-surface-card p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-title text-title-md text-on-surface">
                    {module.code}. {module.title}
                  </h3>
                  <span className="font-mono text-mono-sm tabular-nums text-on-surface-variant">
                    {progress.completed} / {progress.total}
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-surface-elevated">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${modulePercent}%` }}
                  />
                </div>
                <ul className="flex flex-col gap-1.5">
                  {module.lessons.map((lesson) => {
                    const state = lessonState(lesson.code, completed);
                    return (
                      <li
                        key={lesson.code}
                        className="flex items-center justify-between gap-2 font-body text-body-sm text-on-surface-variant"
                      >
                        <span className="truncate">{lesson.title}</span>
                        <span className={STATUS_TONE[state]} aria-hidden="true">
                          {STATUS_SYMBOL[state]}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

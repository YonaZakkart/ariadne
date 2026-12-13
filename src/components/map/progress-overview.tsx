import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  allLessons,
  completedLessons,
  curriculum,
  moduleProgress,
  totalLessons,
} from "@/content/curriculum";

export function ProgressOverview() {
  const percent = Math.round((completedLessons / totalLessons) * 100);
  const reviewLessons = allLessons.filter(
    (lesson) => lesson.status === "review",
  ).length;
  const lockedLessons = allLessons.filter(
    (lesson) => lesson.status === "locked",
  ).length;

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
        <Link href="/mapa" className={buttonVariants({ variant: "secondary" })}>
          Volver al mapa
        </Link>
      </header>

      <section className="flex flex-col gap-4 rounded-lg border border-outline bg-surface-card p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-lg text-on-surface-variant">
              Avance total del currículo
            </span>
            <span className="font-mono text-display-md tabular-nums text-on-surface">
              {completedLessons} / {totalLessons}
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
          <Badge variant="success">✓ {completedLessons} completadas</Badge>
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
            const progress = moduleProgress(module);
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
                  {module.lessons.map((lesson) => (
                    <li
                      key={lesson.code}
                      className="flex items-center justify-between gap-2 font-body text-body-sm text-on-surface-variant"
                    >
                      <span className="truncate">{lesson.title}</span>
                      <span
                        className={
                          lesson.status === "completed"
                            ? "text-on-success-container"
                            : lesson.status === "review"
                              ? "text-primary"
                              : "text-on-surface-muted"
                        }
                      >
                        {lesson.status === "completed"
                          ? "✓"
                          : lesson.status === "review"
                            ? "!"
                            : "•"}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

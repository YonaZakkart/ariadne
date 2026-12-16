"use client";

import { Check } from "lucide-react";
import Link from "next/link";

import {
  type MapState,
  MapStateIcon,
  mapStateLabel,
} from "@/frontend/_review/map/map-state-icon";
import { Badge } from "@/frontend/components/ui/badge";
import { buttonVariants } from "@/frontend/components/ui/button";
import { useUiCopy } from "@/frontend/shared/lib/ui-copy";
import { cn } from "@/frontend/shared/lib/utils";
import { useDiagnosticFlags } from "@/frontend/shared/stores/diagnostic-storage";
import { useCompletedLessons } from "@/frontend/shared/stores/progress-storage";
import {
  type CurriculumLesson,
  completedLessonCount,
  curriculum,
  type LessonState,
  lessonState,
  moduleProgress,
  totalLessons,
} from "@/shared/content/curriculum";

function LessonRow({
  lesson,
  state,
  copy,
}: {
  lesson: CurriculumLesson;
  state: LessonState;
  copy: ReturnType<typeof useUiCopy>;
}) {
  const review = state === "review";
  const locked = state === "locked";
  const completed = state === "completed";
  const mapState: MapState = completed
    ? "mastered"
    : review
      ? "review"
      : locked
        ? "locked"
        : "available";

  return (
    <article
      className={cn(
        "flex flex-col justify-between gap-4 rounded-md border px-5 py-4 sm:flex-row sm:items-center",
        review
          ? "border-map-review/35 bg-map-review/10"
          : locked
            ? "border-outline bg-surface"
            : completed
              ? "border-map-mastered/25 bg-surface-card"
              : "border-outline bg-surface-card",
      )}
    >
      <div className="flex min-w-0 flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-2 rounded-sm border px-2.5 py-1 font-mono text-mono-sm",
            completed
              ? "border-map-mastered/40 bg-map-mastered-container text-on-map-mastered-container"
              : review
                ? "border-map-review/40 bg-map-review-container text-on-map-review-container"
                : locked
                  ? "border-map-locked/30 bg-map-locked-container text-on-map-locked-container"
                  : "border-map-available/40 bg-map-available-container text-on-map-available-container",
          )}
        >
          <MapStateIcon state={mapState} className="size-3.5" />
          {lesson.code}
          <span className="sr-only"> · {mapStateLabel(copy, mapState)}</span>
        </span>
        <div className="flex min-w-0 flex-col gap-0.5">
          <h3
            className={cn(
              "font-title text-title-md",
              locked ? "text-on-surface-variant" : "text-on-surface",
            )}
          >
            {lesson.title}
          </h3>
          <p className="font-body text-body-sm text-on-surface-variant">
            {lesson.description}
          </p>
        </div>
      </div>

      <div className="-my-2 flex shrink-0 items-center justify-end gap-4 sm:my-0">
        {completed ? (
          <>
            <Badge variant="success">
              <Check className="size-3.5" aria-hidden="true" />
              {copy.lesson.completed}
            </Badge>
            <Link
              href={`/lecciones/${lesson.slug}`}
              className="inline-flex min-h-11 items-center font-label text-label-lg text-on-surface-variant transition-colors hover:text-on-surface"
            >
              {copy.lesson.reviewTheory}
            </Link>
          </>
        ) : review ? (
          <>
            <Badge variant="warning">
              <MapStateIcon state="review" className="size-3.5" />
              {copy.map.reviewBadge}
            </Badge>
            <Link
              href={`/lecciones/${lesson.slug}`}
              className="inline-flex min-h-11 items-center font-label text-label-lg text-map-review transition-colors hover:text-on-map-review-container"
            >
              {copy.map.open}
            </Link>
          </>
        ) : locked ? (
          <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-on-map-locked-container">
            <MapStateIcon state="locked" className="size-4" />
            {copy.map.locked}
          </span>
        ) : (
          <Link
            href={`/lecciones/${lesson.slug}`}
            className="inline-flex min-h-11 items-center gap-1.5 font-label text-label-lg text-map-available transition-colors hover:text-on-map-available-container"
          >
            <MapStateIcon state="available" className="size-3.5" />
            {copy.map.open}
          </Link>
        )}
      </div>
    </article>
  );
}

export function LearningMap() {
  const completed = useCompletedLessons();
  const flags = useDiagnosticFlags();
  const completedCount = completedLessonCount(completed);
  const copy = useUiCopy();

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8">
      <header className="flex flex-col items-start justify-between gap-6 border-b border-outline pb-6 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-mono-sm uppercase tracking-[0.16em] text-primary">
            {copy.map.eyebrow}
          </span>
          <h1 className="font-display text-display-md-mobile text-on-surface sm:text-display-md">
            {copy.map.title}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <span className="font-mono text-mono-sm tabular-nums text-on-surface-variant">
            {completedCount} / {totalLessons} {copy.map.completed}
          </span>
          <Link
            href="/diagnostico"
            className={buttonVariants({ variant: "secondary" })}
          >
            {copy.map.repeat}
          </Link>
        </div>
      </header>

      <div className="flex flex-col gap-8">
        {curriculum.map((module) => {
          const progress = moduleProgress(module, completed);
          return (
            <section key={module.code} className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-md text-on-surface">
                  {module.code}. {module.title}{" "}
                  <span className="ml-1 font-normal tabular-nums text-on-surface-variant">
                    ({progress.completed} / {progress.total}{" "}
                    {copy.progress.completed})
                  </span>
                </h2>
              </div>

              <div className="flex flex-col gap-2.5">
                {module.lessons.map((lesson) => (
                  <LessonRow
                    key={lesson.code}
                    lesson={lesson}
                    state={lessonState(lesson.code, completed, flags)}
                    copy={copy}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <p className="border-t border-outline pt-4 font-body text-body-sm text-on-surface-variant">
        {copy.map.footer}
      </p>
    </div>
  );
}

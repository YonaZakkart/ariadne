"use client";

import { Check } from "lucide-react";
import Link from "next/link";

import {
  type MapState,
  MapStateIcon,
  mapStateLabel,
} from "@/frontend/_review/map/map-state-icon";
import { Badge } from "@/frontend/components/ui/badge";
import { Button, buttonVariants } from "@/frontend/components/ui/button";
import { useUiCopy } from "@/frontend/shared/lib/ui-copy";
import { useDiagnosticFlags } from "@/frontend/shared/stores/diagnostic-storage";
import {
  resetProgress,
  useCompletedLessons,
} from "@/frontend/shared/stores/progress-storage";
import {
  allLessons,
  completedLessonCount,
  curriculum,
  lessonState,
  moduleProgress,
  totalLessons,
} from "@/shared/content/curriculum";

function toMapState(state: ReturnType<typeof lessonState>): MapState {
  if (state === "completed") return "mastered";
  if (state === "review") return "review";
  if (state === "locked") return "locked";
  return "available";
}

export function ProgressOverview() {
  const completed = useCompletedLessons();
  const flags = useDiagnosticFlags();
  const completedCount = completedLessonCount(completed);
  const copy = useUiCopy();
  const percent = Math.round((completedCount / totalLessons) * 100);
  const states = allLessons.map((lesson) => ({
    lesson,
    state: lessonState(lesson.code, completed, flags),
  }));
  const reviewLessons = states.filter((item) => item.state === "review").length;
  const lockedLessons = states.filter((item) => item.state === "locked").length;

  function onReset() {
    if (window.confirm(copy.progress.resetConfirm)) {
      resetProgress();
    }
  }

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8">
      <header className="flex flex-col items-start justify-between gap-6 border-b border-outline pb-6 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-mono-sm uppercase tracking-[0.16em] text-primary">
            {copy.progress.eyebrow}
          </span>
          <h1 className="font-display text-display-md-mobile text-on-surface sm:text-display-md">
            {copy.progress.title}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="subtle" onClick={onReset}>
            {copy.progress.reset}
          </Button>
          <Link
            href="/mapa"
            className={buttonVariants({ variant: "secondary" })}
          >
            {copy.progress.back}
          </Link>
        </div>
      </header>

      <section className="flex flex-col gap-4 rounded-lg border border-outline bg-surface-card p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-lg text-on-surface-variant">
              {copy.progress.total}
            </span>
            <span className="font-mono text-display-md tabular-nums text-on-surface">
              {completedCount} / {totalLessons}
            </span>
          </div>
          <span className="font-mono text-headline-md tabular-nums text-primary">
            {percent}%
          </span>
        </div>
        <div
          className="h-2 overflow-hidden rounded-full bg-surface-elevated"
          role="progressbar"
          aria-label={copy.progress.total}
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
          <Badge variant="success">
            <Check className="size-3.5" aria-hidden="true" />
            {completedCount} {copy.progress.completed}
          </Badge>
          <Badge variant="warning">
            <MapStateIcon state="review" className="size-3.5" />
            {reviewLessons} {copy.progress.review}
          </Badge>
          <Badge variant="neutral">
            <MapStateIcon state="locked" className="size-3.5" />
            {lockedLessons} {copy.progress.locked}
          </Badge>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="font-headline text-headline-md text-on-surface">
          {copy.progress.breakdown}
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
                    const state = lessonState(lesson.code, completed, flags);
                    const mapState = toMapState(state);
                    return (
                      <li
                        key={lesson.code}
                        className="flex items-center justify-between gap-2 font-body text-body-sm text-on-surface-variant"
                      >
                        <span className="min-w-0 text-pretty">
                          {lesson.title}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1.5">
                          <MapStateIcon state={mapState} className="size-3.5" />
                          <span className="sr-only">
                            {mapStateLabel(copy, mapState)}
                          </span>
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

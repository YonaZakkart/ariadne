import { Lock } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  type CurriculumLesson,
  completedLessons,
  curriculum,
  moduleProgress,
  totalLessons,
} from "@/content/curriculum";
import { cn } from "@/lib/utils";

function LessonRow({ lesson }: { lesson: CurriculumLesson }) {
  const review = lesson.status === "review";
  const locked = lesson.status === "locked";

  return (
    <article
      className={cn(
        "flex flex-col justify-between gap-4 rounded-md border px-5 py-4 sm:flex-row sm:items-center",
        review
          ? "border-primary/35 bg-primary/10"
          : locked
            ? "border-outline bg-surface"
            : "border-outline bg-surface-card",
      )}
    >
      <div className="flex min-w-0 items-center gap-4">
        <span
          className={cn(
            "shrink-0 rounded-sm border px-2.5 py-1 font-mono text-mono-sm",
            review
              ? "border-primary/35 bg-primary/15 text-on-primary-container"
              : "border-outline bg-surface-elevated text-on-surface-variant",
          )}
        >
          {lesson.code}
        </span>
        <div className="flex min-w-0 flex-col gap-0.5">
          <h3 className="font-title text-title-md text-on-surface">
            {lesson.title}
          </h3>
          <p className="font-body text-body-sm text-on-surface-variant">
            {lesson.description}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-4 self-end sm:self-auto">
        {lesson.status === "completed" ? (
          <Badge variant="success">✓ Completada</Badge>
        ) : review && lesson.slug ? (
          <>
            <Badge variant="warning">! Repaso sugerido</Badge>
            <Link
              href={`/lecciones/${lesson.slug}`}
              className="font-label text-label-lg text-primary transition-colors hover:text-primary-hover"
            >
              Disponible →
            </Link>
          </>
        ) : (
          <Lock
            className="size-[18px] text-on-surface-variant"
            aria-label="Lección bloqueada"
          />
        )}
      </div>
    </article>
  );
}

export function LearningMap() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8">
      <header className="flex flex-col items-start justify-between gap-6 border-b border-outline pb-6 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-mono-sm uppercase text-primary">
            Currículo estructurado · Python 3.12
          </span>
          <h1 className="font-display text-display-md-mobile text-on-surface sm:text-display-md">
            Mapa de Aprendizaje
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <span className="font-mono text-mono-sm tabular-nums text-on-surface-variant">
            {completedLessons} de {totalLessons} lecciones completadas
          </span>
          <Link
            href="/diagnostico"
            className={buttonVariants({ variant: "secondary" })}
          >
            Repetir diagnóstico
          </Link>
        </div>
      </header>

      <div className="flex flex-col gap-8">
        {curriculum.map((module) => {
          const progress = moduleProgress(module);
          return (
            <section key={module.code} className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-md text-on-surface">
                  {module.code}. {module.title}{" "}
                  <span className="ml-1 font-normal tabular-nums text-on-surface-variant">
                    ({progress.completed} / {progress.total} completadas)
                  </span>
                </h2>
              </div>

              <div className="flex flex-col gap-2.5">
                {module.lessons.map((lesson) => (
                  <LessonRow key={lesson.code} lesson={lesson} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

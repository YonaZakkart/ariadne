"use client";

import {
  AlertCircle,
  CheckCircle2,
  HelpCircle,
  ListChecks,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { RichText } from "@/components/ui/rich-text";
import { findLessonBySlug } from "@/content/curriculum";
import {
  type DiagnosticAnswer,
  demoDiagnosticAnswers,
  diagnosticQuestions,
} from "@/content/diagnostic";
import { summarizeDiagnostic } from "@/domain/diagnostic";
import { readDiagnosticAnswers } from "@/lib/diagnostic-storage";
import { useCompletedLessons } from "@/lib/progress-storage";
import { cn } from "@/lib/utils";

export function DiagnosticReport() {
  const [answers, setAnswers] = useState<DiagnosticAnswer[]>(
    demoDiagnosticAnswers,
  );
  const completed = useCompletedLessons();

  useEffect(() => {
    const stored = readDiagnosticAnswers();
    if (stored && stored.length === diagnosticQuestions.length) {
      setAnswers(stored);
    }
  }, []);

  const summary = summarizeDiagnostic(answers);
  const priorityTopics = summary.recommendations
    .filter((recommendation) => recommendation.priority)
    .map((recommendation) => recommendation.topic);
  const topics =
    priorityTopics.length > 0
      ? priorityTopics.join(" y ")
      : "los conceptos marcados";
  const mentorText =
    summary.blindSpots > 0
      ? `Tu ruta inicia en el **Nivel ${summary.level}** porque resuelves con seguridad ${summary.solid} de ${summary.total} preguntas. Sin embargo, detectamos ${summary.blindSpots} puntos ciegos con alta certeza en ${topics}, por lo que marcamos esas lecciones base como repaso prioritario antes de avanzar a generadores.`
      : `Tu ruta inicia en el **Nivel ${summary.level}** porque resuelves con seguridad ${summary.solid} de ${summary.total} preguntas. No detectamos puntos ciegos con alta certeza: las recomendaciones se centran en consolidar los conceptos que respondiste con menor confianza.`;

  const metrics = [
    {
      label: "Aciertos sólidos",
      value: `${summary.solid} / ${summary.total}`,
      hint: "Respuestas correctas con certeza alta",
      icon: CheckCircle2,
      tone: "border-success/30 bg-success-container",
      iconTone: "text-success",
      labelTone: "text-on-success-container",
    },
    {
      label: "Aciertos por intuición",
      value: `${summary.intuitive} / ${summary.total}`,
      hint: "Aciertos marcados como “Adivinando” o “Algo seguro”",
      icon: HelpCircle,
      tone: "border-primary/35 bg-primary-container",
      iconTone: "text-primary",
      labelTone: "text-on-primary-container",
    },
    {
      label: "Puntos ciegos",
      value: `${summary.blindSpots} / ${summary.total}`,
      hint: "Errores respondidos con alta seguridad",
      icon: AlertCircle,
      tone: "border-error/35 bg-error-container",
      iconTone: "text-error",
      labelTone: "text-on-error-container",
    },
  ] as const;

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8">
      <header className="flex flex-col gap-2">
        <span className="font-mono text-mono-sm uppercase text-primary">
          Informe diagnóstico · {summary.total} preguntas
        </span>
        <h1 className="text-balance font-display text-display-md-mobile text-on-surface sm:text-display-md">
          Diagnóstico Completado — Ruta Sugerida: Nivel {summary.level}
        </h1>
      </header>

      <section
        aria-label="Resumen de resultados"
        className="grid items-stretch gap-5 sm:grid-cols-3"
      >
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <article
              key={metric.label}
              className={cn(
                "flex h-full flex-col justify-between gap-4 rounded-lg border p-5",
                metric.tone,
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn("font-label text-label-lg", metric.labelTone)}
                >
                  {metric.label}
                </span>
                <Icon
                  className={cn("size-[18px]", metric.iconTone)}
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-display-md tabular-nums text-on-surface">
                  {metric.value}
                </span>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {metric.hint}
                </p>
              </div>
            </article>
          );
        })}
      </section>

      <section
        aria-label="Regla determinista de asignación"
        className="flex flex-col gap-2.5 rounded-lg border border-outline border-l-2 border-l-primary bg-surface-card p-6"
      >
        <div className="flex items-center gap-2.5">
          <ListChecks className="size-[18px] text-primary" aria-hidden="true" />
          <h2 className="font-title text-title-md text-on-primary-container">
            El Mentor · Regla determinista
          </h2>
        </div>
        <p className="max-w-4xl text-pretty font-body text-body-md text-on-surface-variant">
          <RichText text={mentorText} />
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="font-headline text-headline-md text-on-surface">
          Lecciones específicas recomendadas según tus respuestas
        </h2>

        <div className="flex flex-col gap-3">
          {summary.recommendations.map((recommendation) => {
            const lesson = findLessonBySlug(recommendation.slug);
            const isCompleted = lesson
              ? completed.includes(lesson.code)
              : false;

            return (
              <article
                key={recommendation.slug}
                className="flex flex-col justify-between gap-5 rounded-md border border-outline bg-surface-card p-5 sm:flex-row sm:items-center"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-sm border border-outline bg-surface-elevated px-2.5 py-1 font-mono text-mono-sm text-on-surface-variant">
                      {recommendation.module}
                    </span>
                    <Badge
                      variant={
                        isCompleted
                          ? "success"
                          : recommendation.priority
                            ? "error"
                            : "warning"
                      }
                    >
                      {isCompleted
                        ? "✓ Completada"
                        : recommendation.priority
                          ? "Repaso prioritario"
                          : "Repaso sugerido"}
                    </Badge>
                  </div>
                  <h3 className="font-title text-title-md text-on-surface">
                    {recommendation.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {recommendation.description}
                  </p>
                </div>
                <Link
                  href={`/lecciones/${recommendation.slug}`}
                  className={cn(
                    buttonVariants({ variant: "secondary" }),
                    "shrink-0",
                  )}
                >
                  {isCompleted ? "Repasar lección →" : "Estudiar lección →"}
                </Link>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

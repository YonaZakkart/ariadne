"use client";

import {
  AlertCircle,
  Check,
  CheckCircle2,
  HelpCircle,
  ListChecks,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Badge } from "@/frontend/components/ui/badge";
import { buttonVariants } from "@/frontend/components/ui/button";
import { RichText } from "@/frontend/components/ui/rich-text";
import { useUiCopy } from "@/frontend/shared/lib/ui-copy";
import { cn } from "@/frontend/shared/lib/utils";
import {
  readDiagnosticAnswers,
  readDiagnosticProfile,
} from "@/frontend/shared/stores/diagnostic-storage";
import { useCompletedLessons } from "@/frontend/shared/stores/progress-storage";
import { allLessons, findLessonBySlug } from "@/shared/content/curriculum";
import {
  type DiagnosticAnswer,
  demoDiagnosticAnswers,
  diagnosticQuestions,
} from "@/shared/content/diagnostic";
import type { DiagnosticProfile } from "@/shared/contracts/api-contract";
import { summarizeDiagnostic } from "@/shared/domain/diagnostic";

function levelLabel(
  level: "Básico" | "Intermedio" | "Avanzado",
  copy: ReturnType<typeof useUiCopy>,
) {
  if (level === "Avanzado") return copy.report.levels.Avanzado;
  if (level === "Intermedio") return copy.report.levels.Intermedio;
  return copy.report.levels.Basico;
}

export function DiagnosticReport() {
  const copy = useUiCopy();
  const [answers, setAnswers] = useState<DiagnosticAnswer[]>(
    demoDiagnosticAnswers,
  );
  const [serverProfile, setServerProfile] = useState<DiagnosticProfile | null>(
    null,
  );
  const completed = useCompletedLessons();

  useEffect(() => {
    const stored = readDiagnosticAnswers();
    if (stored && stored.length === diagnosticQuestions.length) {
      setAnswers(stored);
    }
    setServerProfile(readDiagnosticProfile());
  }, []);

  const summary = summarizeDiagnostic(
    answers,
    diagnosticQuestions,
    allLessons,
    copy.report.topics,
  );
  const serverLevel =
    serverProfile?.level === "experienced"
      ? "Avanzado"
      : serverProfile?.level === "some"
        ? "Intermedio"
        : "Básico";
  const display = serverProfile
    ? {
        blindSpots: serverProfile.blindSpots,
        intuitive: serverProfile.intuitive,
        solid: serverProfile.solid,
        total: serverProfile.total,
      }
    : summary;
  const level = levelLabel(serverLevel, copy);
  const priorityTopics = summary.recommendations
    .filter((recommendation) => recommendation.priority)
    .map((recommendation) => recommendation.topic);
  const topics =
    priorityTopics.length > 0
      ? priorityTopics.join(copy.report.and)
      : copy.report.recommendations;
  const mentorTemplate =
    display.blindSpots > 0 ? copy.report.mentorBlind : copy.report.mentorSolid;
  const mentorText = mentorTemplate
    .replaceAll("{level}", level)
    .replaceAll("{solid}", String(display.solid))
    .replaceAll("{total}", String(display.total))
    .replaceAll("{blind}", String(display.blindSpots))
    .replaceAll("{topics}", topics);

  const metrics = [
    {
      label: copy.report.solid,
      value: `${display.solid} / ${display.total}`,
      hint: copy.report.solidHint,
      icon: CheckCircle2,
      tone: "border-success/30 bg-success-container",
      iconTone: "text-success",
      labelTone: "text-on-success-container",
    },
    {
      label: copy.report.intuitive,
      value: `${display.intuitive} / ${display.total}`,
      hint: copy.report.intuitiveHint,
      icon: HelpCircle,
      tone: "border-primary/35 bg-primary-container",
      iconTone: "text-primary",
      labelTone: "text-on-primary-container",
    },
    {
      label: copy.report.blind,
      value: `${display.blindSpots} / ${display.total}`,
      hint: copy.report.blindHint,
      icon: AlertCircle,
      tone: "border-error/35 bg-error-container",
      iconTone: "text-error",
      labelTone: "text-on-error-container",
    },
  ] as const;

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8">
      <header className="flex flex-col gap-3">
        <span className="font-mono text-mono-sm uppercase tracking-[0.16em] text-primary">
          {copy.report.eyebrow} · {display.total} {copy.report.questions}
        </span>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-balance font-display text-display-md-mobile text-on-surface sm:text-display-md">
            {copy.report.title}
          </h1>
          <Badge variant="warning" className="font-mono">
            {copy.report.level}: {level}
          </Badge>
        </div>
      </header>

      {serverProfile ? (
        <section className="rounded-lg border border-primary/35 bg-primary-container p-5">
          <p className="font-body text-body-md text-on-primary-container">
            {serverProfile.summary}
          </p>
        </section>
      ) : null}

      <section
        aria-label={copy.report.title}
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

      <Link
        href="/ruta"
        className={cn(buttonVariants({ size: "lg" }), "self-start")}
      >
        {copy.flow.continuePath}
      </Link>

      <section
        aria-label={copy.report.mentor}
        className="flex flex-col gap-2.5 rounded-lg border border-outline border-l-2 border-l-primary bg-surface-card p-6"
      >
        <div className="flex items-center gap-2.5">
          <ListChecks className="size-[18px] text-primary" aria-hidden="true" />
          <h2 className="font-title text-title-md text-on-primary-container">
            {copy.report.mentor}
          </h2>
        </div>
        <p className="max-w-4xl text-pretty font-body text-body-md text-on-surface-variant">
          <RichText text={mentorText} />
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="font-headline text-headline-md text-on-surface">
          {copy.report.recommendations}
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
                      {recommendation.code}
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
                      {isCompleted ? (
                        <>
                          <Check className="size-3.5" aria-hidden="true" />
                          {copy.report.completed}
                        </>
                      ) : recommendation.priority ? (
                        copy.report.priority
                      ) : (
                        copy.report.suggested
                      )}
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
                  {isCompleted ? copy.report.review : copy.report.study}
                </Link>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

"use client";

import { CheckCircle2, Circle, ListChecks, Rocket, Trophy } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { LessonCard } from "@/frontend/components/learning/lesson-card";
import { buttonVariants } from "@/frontend/components/ui/button";
import { Sidebar } from "@/frontend/layout/sidebar";
import { Ariadne } from "@/frontend/pages/lesson/ariadne";
import { Yoro } from "@/frontend/pages/lesson/yoro";
import { cn } from "@/frontend/shared/lib/utils";
import {
  startFromZero,
  useLearning,
} from "@/frontend/shared/stores/learning-store";
import {
  DEFAULT_PREFERENCES,
  usePreferences,
} from "@/frontend/shared/stores/preferences";
import { progression, unitTitles } from "@/shared/content/progression";
import { learningMap, learningRoute } from "@/shared/domain/learning";

const accentButton = "bg-accent text-ink-950 font-semibold hover:bg-gold-400";
const cardClass = "rounded-2xl border border-ink-800 bg-ink-900 p-5 sm:p-6";

function ModuleIcon({ children }: { children: ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent"
    >
      {children}
    </span>
  );
}

export function HomeDashboard() {
  const data = useLearning();
  const preferences = usePreferences();
  const router = useRouter();
  const { locale } = preferences;
  const states = learningMap(progression, data);
  const next = learningRoute(progression, data)[0];
  const unitLessons = next
    ? progression.filter((l) => l.unit === next.unit)
    : [];
  const indexInUnit = next
    ? unitLessons.findIndex((l) => l.id === next.id) + 1
    : 1;
  const currentUnit = next?.unit ?? data.baseline?.unit ?? 4;
  const hasRealName = Boolean(data.name && data.name !== "Invitado");
  const exploredSettings =
    preferences.theme !== DEFAULT_PREFERENCES.theme ||
    preferences.readingMode !== DEFAULT_PREFERENCES.readingMode ||
    preferences.plainLanguage !== DEFAULT_PREFERENCES.plainLanguage ||
    preferences.voice !== DEFAULT_PREFERENCES.voice ||
    preferences.locale !== DEFAULT_PREFERENCES.locale;
  const setupItems = [
    { label: "Ponte un nombre", complete: hasRealName },
    { label: "Sube una foto de perfil", complete: Boolean(data.photo) },
    {
      label: "Explora temas y configuraciones de accesibilidad",
      complete: exploredSettings,
    },
  ];
  const setupDone = setupItems.every((item) => item.complete);
  const subtitle = !data.started
    ? hasRealName
      ? "Elige cómo empezar: desde cero o con un diagnóstico a tu medida."
      : "Explora a tu ritmo: empieza desde cero o descubre tu nivel con el diagnóstico."
    : hasRealName
      ? "Tu ruta ya está definida. Sigamos con la siguiente lección."
      : "Tu ruta ya está definida. Sigamos con la siguiente lección.";

  return (
    <Sidebar>
      <main className="grid min-h-dvh grid-cols-[minmax(0,1fr)_360px] gap-10 px-12 pb-8 pt-16">
        <section className="max-w-3xl">
          <h1 className="font-display text-5xl font-semibold tracking-tight text-txt-primary">
            {hasRealName ? `Bienvenido, ${data.name}` : "Bienvenido"}
          </h1>
          <p className="mt-3 max-w-xl font-body text-body-md leading-7 text-txt-secondary">
            {subtitle}
          </p>

          {!data.started ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <section className={`${cardClass} flex flex-col gap-4`}>
                <div className="flex items-center gap-3">
                  <ModuleIcon>
                    <Rocket className="size-5" />
                  </ModuleIcon>
                  <h2 className="font-label text-title-lg font-semibold text-txt-primary">
                    Comienza tu aprendizaje
                  </h2>
                </div>
                <p className="font-body text-body-md leading-7 text-txt-secondary">
                  Tu ruta en orden, desde la primera lección.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    if (startFromZero()) router.push("/mapa");
                  }}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    accentButton,
                    "mt-auto w-full",
                  )}
                >
                  Comenzar Aprendizaje desde 0
                </button>
              </section>

              <section className={`${cardClass} flex flex-col gap-4`}>
                <div className="flex items-center gap-3">
                  <ModuleIcon>
                    <ListChecks className="size-5" />
                  </ModuleIcon>
                  <h2 className="font-label text-title-lg font-semibold text-txt-primary">
                    Ajusta la ruta a lo que necesita
                  </h2>
                </div>
                <p className="font-body text-body-md leading-7 text-txt-secondary">
                  Mide tu nivel y arma tu mapa a tu medida.
                </p>
                <Link
                  href="/diagnostico"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    accentButton,
                    "mt-auto w-full",
                  )}
                >
                  Realizar diagnóstico
                </Link>
              </section>
            </div>
          ) : (
            <>
              {!setupDone && (
                <section className="mt-8">
                  <div className={cardClass}>
                    <h2 className="font-label text-title-lg font-semibold text-txt-primary">
                      Personaliza tu cuenta
                    </h2>
                    <p className="mt-1 font-body text-body-md text-txt-secondary">
                      Termina de configurar tu cuenta.
                    </p>
                    <div className="mt-4 space-y-4">
                      {setupItems.map((item) => (
                        <div
                          key={item.label}
                          className="flex items-center gap-4"
                        >
                          {item.complete ? (
                            <CheckCircle2
                              className="size-6 shrink-0 text-green-500"
                              aria-hidden="true"
                            />
                          ) : (
                            <Circle
                              className="size-6 shrink-0 text-blue-400"
                              aria-hidden="true"
                            />
                          )}
                          <span className="font-body text-body-md text-txt-secondary">
                            {item.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              )}

              <section className="mt-8">
                <h2 className="font-label text-title-lg font-semibold text-txt-primary">
                  Próxima Lección
                </h2>
                <p className="mt-1 mb-4 font-body text-body-md text-txt-secondary">
                  Listo para seguir aprendiendo?
                </p>
                {next ? (
                  <LessonCard
                    lessonId={next.id}
                    title={next.title[locale]}
                    indexInUnit={indexInUnit}
                    totalInUnit={unitLessons.length}
                    status={states[next.id] ?? "available"}
                    ready={next.ready}
                    startHref={`/lecciones/${next.id}`}
                  />
                ) : (
                  <div className="rounded-2xl bg-ink-900 p-5 text-sm text-txt-secondary">
                    ¡Has completado todas las lecciones disponibles!
                  </div>
                )}
              </section>

              <section className={`${cardClass} mt-8 flex flex-col gap-4`}>
                <div className="flex items-center gap-3">
                  <ModuleIcon>
                    <Trophy className="size-5" />
                  </ModuleIcon>
                  <h2 className="font-label text-title-lg font-semibold text-txt-primary">
                    Demuestra que vas progresando
                  </h2>
                </div>
                <p className="font-body text-body-md text-txt-secondary">
                  Realizar Prueba de {unitTitles[locale][currentUnit - 1]}
                </p>
                <Link
                  href="/diagnostico?iniciar=1"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    accentButton,
                    "w-full sm:w-auto",
                  )}
                >
                  Prueba
                </Link>
              </section>
            </>
          )}
        </section>

        <div className="flex flex-col items-center justify-center gap-5">
          <div className="flex items-end gap-3" aria-hidden="true">
            <span className="mascot-sway inline-flex">
              <Ariadne className="size-20" />
            </span>
            <span className="mascot-bob inline-flex">
              <Yoro className="size-20" />
            </span>
          </div>
          <Image
            src="/brand/logo.svg"
            alt=""
            width={268}
            height={268}
            className="h-auto w-full max-w-[268px]"
            aria-hidden="true"
          />
        </div>
      </main>
    </Sidebar>
  );
}

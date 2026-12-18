"use client";

import { CheckCircle2, Circle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LessonCard } from "@/frontend/components/learning/lesson-card";
import { buttonVariants } from "@/frontend/components/ui/button";
import { Sidebar } from "@/frontend/layout/sidebar";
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

  return (
    <Sidebar>
      <main className="grid min-h-dvh grid-cols-[minmax(0,1fr)_360px] gap-10 px-12 pb-8 pt-16">
        <section className="max-w-3xl">
          <h1 className="font-display text-5xl font-semibold tracking-tight text-txt-primary">
            {hasRealName ? `Bienvenido, ${data.name}` : "Bienvenido"}
          </h1>
          <p className="mt-3 font-body text-body-md text-txt-secondary">
            Nos alegra tenerte de regreso!
          </p>

          {!data.started ? (
            <>
              <section className="mt-10">
                <h2 className="font-label text-title-lg font-semibold text-txt-primary">
                  Comienza tu aprendizaje
                </h2>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => {
                      if (startFromZero()) router.push("/mapa");
                    }}
                    className={cn(buttonVariants({ size: "lg" }), accentButton)}
                  >
                    Comenzar Aprendizaje desde 0
                  </button>
                </div>
              </section>

              <section className="mt-10">
                <h2 className="font-label text-title-lg font-semibold text-txt-primary">
                  Ajusta la ruta a lo que necesita
                </h2>
                <div className="mt-4">
                  <Link
                    href="/diagnostico"
                    className={cn(buttonVariants({ size: "lg" }), accentButton)}
                  >
                    Realizar diagnóstico
                  </Link>
                </div>
              </section>
            </>
          ) : (
            <>
              {!setupDone && (
                <section className="mt-6">
                  <h2 className="font-label text-title-lg font-semibold text-txt-primary">
                    Personaliza tu cuenta
                  </h2>
                  <p className="mt-1 font-body text-body-md text-txt-secondary">
                    Termina de configurar tu cuenta.
                  </p>
                  <div className="mt-4 space-y-4 rounded-2xl bg-ink-900 p-5">
                    {setupItems.map((item) => (
                      <div key={item.label} className="flex items-center gap-4">
                        {item.complete ? (
                          <CheckCircle2
                            className="size-6 text-green-500"
                            aria-hidden="true"
                          />
                        ) : (
                          <Circle
                            className="size-6 text-blue-400"
                            aria-hidden="true"
                          />
                        )}
                        <span className="font-body text-body-md text-txt-secondary">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              <section className="mt-10">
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

              {setupDone && (
                <section className="mt-10">
                  <h2 className="font-label text-title-lg font-semibold text-txt-primary">
                    Demuestra que vas progresando
                  </h2>
                  <p className="mt-1 font-body text-body-md text-txt-secondary">
                    Realizar Prueba de {unitTitles[locale][currentUnit - 1]}
                  </p>
                  <div className="mt-4">
                    <Link
                      href="/diagnostico?iniciar=1"
                      className={cn(
                        buttonVariants({ size: "lg" }),
                        accentButton,
                      )}
                    >
                      Prueba
                    </Link>
                  </div>
                </section>
              )}
            </>
          )}
        </section>

        <div className="flex items-center justify-center">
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

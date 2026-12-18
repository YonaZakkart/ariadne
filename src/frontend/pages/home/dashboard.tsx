"use client";

import { CheckCircle2, Circle } from "lucide-react";
import Image from "next/image";
import { LessonCard } from "@/frontend/components/learning/lesson-card";
import { Sidebar } from "@/frontend/layout/sidebar";
import { useLearning } from "@/frontend/shared/stores/learning-store";
import { usePreferences } from "@/frontend/shared/stores/preferences";
import { progression } from "@/shared/content/progression";
import { learningMap, learningRoute } from "@/shared/domain/learning";

const setupItems = [
  { label: "Sube una foto de perfil", complete: true },
  { label: "Cambia el tema de la aplicación", complete: true },
  { label: "Establece un fondo de pantalla para la app", complete: false },
];

export function HomeDashboard() {
  const data = useLearning();
  const { locale } = usePreferences();
  const states = learningMap(progression, data);
  const next = learningRoute(progression, data)[0];
  const unitLessons = next
    ? progression.filter((l) => l.unit === next.unit)
    : [];
  const indexInUnit = next
    ? unitLessons.findIndex((l) => l.id === next.id) + 1
    : 1;

  return (
    <Sidebar>
      <main className="grid min-h-dvh grid-cols-[minmax(0,1fr)_360px] gap-10 px-12 py-8">
        <section className="max-w-3xl">
          <h1 className="font-display text-5xl font-semibold tracking-tight text-txt-primary">
            {data.name ? `Bienvenido, ${data.name}` : "Bienvenido"}
          </h1>
          <p className="mt-3 font-body text-body-md text-txt-secondary">
            Nos alegra tenerte de regreso!
          </p>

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
              />
            ) : (
              <div className="rounded-2xl bg-ink-900 p-5 text-sm text-txt-secondary">
                ¡Has completado todas las lecciones disponibles!
              </div>
            )}
          </section>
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

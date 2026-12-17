"use client";

import { CheckCircle2, Circle, MoreHorizontal } from "lucide-react";
import Image from "next/image";
import { Sidebar } from "@/frontend/layout/sidebar";

const setupItems = [
  { label: "Sube una foto de perfil", complete: true },
  { label: "Cambia el tema de la aplicación", complete: true },
  { label: "Establece un fondo de pantalla para la app", complete: false },
];

export function HomeDashboard() {
  return (
    <Sidebar>
      <main className="grid min-h-dvh grid-cols-[minmax(0,1fr)_360px] gap-10 px-12 py-8">
        <section className="max-w-3xl">
          <h1 className="font-display text-5xl font-semibold tracking-tight text-txt-primary">
            Bienvenido, Zakkart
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
            <p className="mt-1 font-body text-body-md text-txt-secondary">
              Listo para seguir aprendiendo?
            </p>
            <article className="mt-4 rounded-2xl bg-ink-900 p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-label text-label-lg font-semibold text-txt-primary">
                    Variables, tipos básicos y asignación
                  </h3>
                  <p className="mt-2 font-body text-body-sm text-txt-secondary">
                    Lección 1 de 10
                  </p>
                </div>
                <MoreHorizontal
                  className="size-5 text-txt-tertiary"
                  aria-hidden="true"
                />
              </div>
              <button
                type="button"
                className="mt-4 font-label text-label-lg font-semibold text-blue-400"
              >
                → EMPEZAR
              </button>
            </article>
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

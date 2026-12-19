"use client";

import Link from "next/link";
import { useState } from "react";
import { LearningFrame } from "@/frontend/components/learning/frame";
import { usePreferences } from "@/frontend/shared/stores/preferences";
import { glossary } from "@/shared/content/glossary";

export function Glossary() {
  const { locale } = usePreferences();
  const [query, setQuery] = useState("");
  const es = locale === "es";
  const normalize = (value: string) =>
    value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  const entries = glossary.filter((entry) =>
    normalize(`${entry.term[locale]} ${entry.meaning[locale]}`).includes(
      normalize(query),
    ),
  );
  return (
    <LearningFrame>
      <Link
        prefetch={true}
        href="/mapa"
        className="inline-flex min-h-11 items-center text-blue-300"
      >
        ← {es ? "Volver al mapa" : "Back to map"}
      </Link>
      <h1 className="font-display text-4xl">{es ? "Glosario" : "Glossary"}</h1>
      <p className="text-txt-secondary">
        {es
          ? "Consulta estas palabras cuando lo necesites. No es una lección y no tiene prueba."
          : "Look up these words whenever you need them. This is not a lesson and has no test."}
      </p>
      <label className="grid gap-2 text-sm">
        {es ? "Buscar un concepto" : "Find a concept"}
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="min-h-11 rounded-xl border border-ink-700 bg-bg-secondary px-4"
        />
      </label>
      <dl className="grid gap-4 sm:grid-cols-2">
        {entries.map((entry) => (
          <div
            key={entry.term.en}
            className="rounded-xl border border-ink-800 bg-bg-secondary p-5"
          >
            <dt className="mb-2 font-semibold text-accent">
              {entry.term[locale]}
            </dt>
            <dd className="text-sm leading-7 text-txt-secondary">
              {entry.meaning[locale]}
            </dd>
          </div>
        ))}
      </dl>
      {!entries.length && (
        <output>
          {es ? "No hay coincidencias." : "No matching concepts."}
        </output>
      )}
    </LearningFrame>
  );
}

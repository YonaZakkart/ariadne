import { describe, expect, it } from "vitest";

import { unitSchema } from "@/backend/ai/schemas";

import { concepts } from "./concepts";
import { diagnosticBank } from "./diagnostic-bank";
import { findCachedUnit, lessonsCache } from "./lessons-cache";
import { allowedMisconceptionsFor, misconceptions } from "./misconceptions";
import type { Concept, LocalizedText } from "./types";

function expectBilingual(text: LocalizedText) {
  expect(text.es.trim().length).toBeGreaterThan(0);
  expect(text.en.trim().length).toBeGreaterThan(0);
}

function expectAcyclic(graph: Concept[]) {
  const byId = new Map(graph.map((concept) => [concept.id, concept]));
  const state = new Map<number, "visiting" | "done">();

  function visit(id: number) {
    const current = state.get(id);
    if (current === "visiting") {
      throw new Error(`Cycle detected at concept ${id}`);
    }
    if (current === "done") return;

    state.set(id, "visiting");
    const concept = byId.get(id);
    if (!concept) throw new Error(`Unknown concept ${id}`);
    for (const prerequisite of concept.prerequisites) visit(prerequisite);
    state.set(id, "done");
  }

  for (const concept of graph) visit(concept.id);
}

describe("curated concepts", () => {
  it("contains the 18 concepts with contiguous IDs and unique slugs", () => {
    expect(concepts).toHaveLength(18);
    expect(concepts.map((concept) => concept.id)).toEqual(
      Array.from({ length: 18 }, (_, index) => index + 1),
    );

    const slugs = concepts.map((concept) => concept.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("has a valid prerequisite DAG", () => {
    const ids = new Set(concepts.map((concept) => concept.id));

    for (const concept of concepts) {
      expect(concept.prerequisites).not.toContain(concept.id);
      for (const prerequisite of concept.prerequisites) {
        expect(ids.has(prerequisite)).toBe(true);
      }
    }

    expect(() => expectAcyclic(concepts)).not.toThrow();
  });

  it("is fully bilingual and every concept has goal tags", () => {
    for (const concept of concepts) {
      expectBilingual(concept.title);
      expectBilingual(concept.baseExplanation);
      expect(concept.goalTags.length).toBeGreaterThan(0);
      for (const tag of concept.goalTags) {
        expect(tag.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("references official Python 3 documentation", () => {
    for (const concept of concepts) {
      expect(concept.references.length).toBeGreaterThan(0);
      for (const reference of concept.references) {
        expectBilingual(reference.title);
        expect(reference.url.startsWith("https://docs.python.org/3/")).toBe(
          true,
        );
      }
    }
  });

  it("maps every concept to a real lesson", () => {
    const lessonSlugs = new Set([
      "tipos-primitivos",
      "mutabilidad",
      "tuplas-hashables",
      "comprensiones",
      "ambito-legb",
      "decoradores",
      "descriptores",
      "asyncio-gil",
      "tipado-protocol",
    ]);

    for (const concept of concepts) {
      expect(lessonSlugs.has(concept.lessonSlug)).toBe(true);
    }
  });
});

describe("curated diagnostic bank", () => {
  it("contains 12 items with four items per difficulty", () => {
    expect(diagnosticBank).toHaveLength(12);
    expect(diagnosticBank.map((item) => item.id)).toEqual(
      Array.from(
        { length: 12 },
        (_, index) => `q${String(index + 1).padStart(2, "0")}`,
      ),
    );

    const counts = diagnosticBank.reduce<Record<string, number>>(
      (accumulator, item) => {
        accumulator[item.difficulty] = (accumulator[item.difficulty] ?? 0) + 1;
        return accumulator;
      },
      {},
    );
    expect(counts).toEqual({ easy: 4, medium: 4, hard: 4 });
  });

  it("has a single unambiguous correct option per item", () => {
    for (const item of diagnosticBank) {
      const optionIds = item.options.map((option) => option.id);
      expect(new Set(optionIds).size).toBe(optionIds.length);
      expect(item.options.length).toBeGreaterThanOrEqual(2);

      const correct = item.options.filter(
        (option) => option.id === item.correctOptionId,
      );
      expect(correct).toHaveLength(1);
    }
  });

  it("links every item to an existing concept and misconception", () => {
    const conceptIds = new Set(concepts.map((concept) => concept.id));
    const misconceptionIds = new Set(
      misconceptions.map((misconception) => misconception.id),
    );

    for (const item of diagnosticBank) {
      expect(conceptIds.has(item.conceptId)).toBe(true);
      expect(misconceptionIds.has(item.misconceptionOnFail)).toBe(true);
    }
  });

  it("is bilingual and explains every answer", () => {
    for (const item of diagnosticBank) {
      expectBilingual(item.module);
      expectBilingual(item.title);
      expectBilingual(item.context);
      expectBilingual(item.explanation);
      expect(item.code.filename.trim().length).toBeGreaterThan(0);
      expect(item.code.source.trim().length).toBeGreaterThan(0);

      for (const option of item.options) {
        expectBilingual(option.text);
      }
    }
  });
});

describe("curated misconceptions", () => {
  it("contains 12 labels with contiguous IDs", () => {
    expect(misconceptions).toHaveLength(12);
    expect(misconceptions.map((misconception) => misconception.id)).toEqual(
      Array.from(
        { length: 12 },
        (_, index) => `m${String(index + 1).padStart(2, "0")}`,
      ),
    );
  });

  it("is bilingual and points to existing concepts", () => {
    const conceptIds = new Set(concepts.map((concept) => concept.id));

    for (const misconception of misconceptions) {
      expectBilingual(misconception.label);
      expectBilingual(misconception.description);
      expect(conceptIds.has(misconception.conceptId)).toBe(true);
      expect(misconception.prerequisiteConcepts.length).toBeGreaterThan(0);
      for (const prerequisite of misconception.prerequisiteConcepts) {
        expect(conceptIds.has(prerequisite)).toBe(true);
      }
    }
  });

  it("covers every misconception exactly once", () => {
    const used = diagnosticBank.map((item) => item.misconceptionOnFail);
    expect(new Set(used).size).toBe(used.length);
    expect(new Set(used)).toEqual(
      new Set(misconceptions.map((misconception) => misconception.id)),
    );
  });
});

describe("lesson cache", () => {
  it("holds the six demo-route concepts in both languages", () => {
    const keys = lessonsCache.entries.map(
      (entry) => `${entry.conceptId}:${entry.locale}`,
    );
    expect(new Set(keys).size).toBe(12);
    for (const conceptId of [1, 2, 3, 4, 5, 6]) {
      expect(findCachedUnit(conceptId, "es")).toBeDefined();
      expect(findCachedUnit(conceptId, "en")).toBeDefined();
    }
  });

  it.each(
    lessonsCache.entries,
  )("concept $conceptId ($locale) is a valid, reviewed unit", (entry) => {
    expect(() => unitSchema.parse(entry)).not.toThrow();
    expect(entry.exerciseA.id).toBe(`A-${entry.conceptId}`);
    expect(entry.exerciseB.id).toBe(`B-${entry.conceptId}`);
    expect(entry.explanation.split(/\s+/).length).toBeLessThanOrEqual(180);
    const allowed = allowedMisconceptionsFor(entry.conceptId);
    for (const label of entry.exerciseB.allowedMisconceptions) {
      expect(allowed).toContain(label);
    }
    expect(entry.reviewedBy).not.toBe("");
  });
});

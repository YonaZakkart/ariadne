import rawConcepts from "./concepts.json";
import type { Concept } from "./types";

export const concepts = rawConcepts as unknown as Concept[];

export const conceptById = new Map(
  concepts.map((concept) => [concept.id, concept]),
);

export const conceptBySlug = new Map(
  concepts.map((concept) => [concept.slug, concept]),
);

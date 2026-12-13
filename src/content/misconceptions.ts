import rawMisconceptions from "./misconceptions.json";
import type { Misconception } from "./types";

export const misconceptions = rawMisconceptions as unknown as Misconception[];

export const misconceptionById = new Map(
  misconceptions.map((misconception) => [misconception.id, misconception]),
);

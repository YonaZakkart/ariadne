"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "ariadne.progress.v1";
const EMPTY: readonly string[] = [];
const listeners = new Set<() => void>();

let cachedRaw: string | null | undefined;
let cachedValue: readonly string[] = EMPTY;

function parse(raw: string | null): readonly string[] {
  if (!raw) return EMPTY;

  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return EMPTY;

    const codes = value.filter(
      (entry): entry is string => typeof entry === "string",
    );
    return codes.length > 0 ? Object.freeze([...new Set(codes)]) : EMPTY;
  } catch {
    return EMPTY;
  }
}

function getSnapshot(): readonly string[] {
  if (typeof window === "undefined") return EMPTY;

  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return EMPTY;
  }

  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedValue = parse(raw);
  }

  return cachedValue;
}

function getServerSnapshot(): readonly string[] {
  return EMPTY;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) listener();
  };

  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function emit() {
  for (const listener of listeners) listener();
}

export function readCompletedLessons(): readonly string[] {
  return getSnapshot();
}

export function saveCompletedLessons(codes: readonly string[]): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([...new Set(codes)]),
    );
  } catch {
    return;
  }

  cachedRaw = undefined;
  emit();
}

export function completeLesson(code: string): void {
  const current = readCompletedLessons();
  if (current.includes(code)) return;
  saveCompletedLessons([...current, code]);
}

export function resetProgress(): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    return;
  }

  cachedRaw = undefined;
  emit();
}

export function useCompletedLessons(): readonly string[] {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

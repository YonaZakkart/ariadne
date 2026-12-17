"use client";

import { useSyncExternalStore } from "react";
import { z } from "zod";
import { SESSION_DELETE_TOKEN_HEADER } from "@/shared/contracts/own-key";

export const DELETE_QUEUE_KEY = "ariadne.pending-session-deletions";
const SESSION_KEY = "ariadne.server-session";
const idsSchema = z.array(z.uuid()).max(32);
const initial = { local: false, pending: 0 };
let status = initial;
const listeners = new Set<() => void>();
let retrying: Promise<boolean> | null = null;

export function getPendingDeletions(): string[] {
  try {
    const parsed = idsSchema.safeParse(
      JSON.parse(sessionStorage.getItem(DELETE_QUEUE_KEY) ?? "[]"),
    );
    return parsed.success ? parsed.data : [];
  } catch {
    return [];
  }
}

export function setLocalMode(local: boolean) {
  const pending = getPendingDeletions().length;
  if (status.local === local && status.pending === pending) return;
  status = { local, pending };
  for (const listener of listeners) listener();
}

function savePending(ids: string[]) {
  if (ids.length)
    sessionStorage.setItem(
      DELETE_QUEUE_KEY,
      JSON.stringify(idsSchema.parse(ids)),
    );
  else sessionStorage.removeItem(DELETE_QUEUE_KEY);
}

export function rememberServerSession(id: string) {
  try {
    sessionStorage.setItem(SESSION_KEY, z.uuid().parse(id));
  } catch {
    /* Session storage is optional. */
  }
}

export async function deleteServerSession(): Promise<void> {
  let token: string | null = null;
  try {
    token = sessionStorage.getItem(SESSION_KEY);
  } catch {
    /* Keep the cookie-based deletion available. */
  }
  try {
    const known = z.uuid().safeParse(token);
    const response = await fetch("/api/session", {
      method: "DELETE",
      headers: known.success
        ? { [SESSION_DELETE_TOKEN_HEADER]: known.data }
        : undefined,
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok || response.status === 401) {
      try {
        sessionStorage.removeItem(SESSION_KEY);
      } catch {
        /* No session cache to clear. */
      }
      return;
    }
    token = response.headers.get(SESSION_DELETE_TOKEN_HEADER) ?? token;
  } catch {
    /* Retry only a known capability, never the current cookie later. */
  }
  setLocalMode(true);
  const parsed = z.uuid().safeParse(token);
  if (!parsed.success) throw new Error("SERVER_DELETION_NOT_QUEUED");
  savePending([...new Set([...getPendingDeletions(), parsed.data])]);
  setLocalMode(true);
}

export function retryPendingDeletions(): Promise<boolean> {
  if (retrying) return retrying;
  retrying = (async () => {
    try {
      for (const token of getPendingDeletions()) {
        const response = await fetch("/api/session", {
          method: "DELETE",
          headers: { [SESSION_DELETE_TOKEN_HEADER]: token },
          signal: AbortSignal.timeout(8000),
        });
        if (!response.ok) {
          setLocalMode(true);
          return false;
        }
        savePending(getPendingDeletions().filter((id) => id !== token));
      }
      setLocalMode(false);
      return true;
    } catch {
      setLocalMode(true);
      return false;
    }
  })().finally(() => {
    retrying = null;
  });
  return retrying;
}

export async function checkConnection(): Promise<void> {
  if (process.env.NEXT_PUBLIC_USE_MOCKS === "1" || !navigator.onLine) {
    setLocalMode(true);
    return;
  }
  try {
    const response = await fetch("/api/health?probe=0", {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      setLocalMode(true);
      return;
    }
    await retryPendingDeletions();
  } catch {
    setLocalMode(true);
  }
}

export function useConnectionStatus() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    () => status,
    () => initial,
  );
}

export function isLocalMode() {
  return status.local;
}

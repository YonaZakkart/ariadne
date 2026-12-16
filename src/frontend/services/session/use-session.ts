"use client";

import { useCallback, useState } from "react";

import { createSession, deleteSession } from "@/frontend/services/api/client";

export type SessionStatus = "idle" | "loading" | "ready" | "error";

export function useSession() {
  const [status, setStatus] = useState<SessionStatus>("idle");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [error, setError] = useState<Error | null>(null);

  const startSession = useCallback(async () => {
    setStatus("loading");
    setError(null);

    try {
      const session = await createSession();
      setSessionId(session.sessionId);
      setStatus("ready");
      return session.sessionId;
    } catch {
      setError(new Error("SESSION_CREATE_FAILED"));
      setStatus("error");
      return null;
    }
  }, []);

  const endSession = useCallback(async () => {
    setStatus("loading");
    setError(null);

    try {
      await deleteSession();
      setSessionId(null);
      setStatus("idle");
      return true;
    } catch {
      setError(new Error("SESSION_DELETE_FAILED"));
      setStatus("error");
      return false;
    }
  }, []);

  return { endSession, error, sessionId, startSession, status };
}

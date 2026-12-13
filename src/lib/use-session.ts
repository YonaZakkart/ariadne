"use client";

import { useCallback, useState } from "react";

import { createSession, deleteSession } from "@/lib/api";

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
    } catch (cause) {
      const nextError =
        cause instanceof Error ? cause : new Error("Session creation failed");
      setError(nextError);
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
    } catch (cause) {
      const nextError =
        cause instanceof Error ? cause : new Error("Session deletion failed");
      setError(nextError);
      setStatus("error");
      return false;
    }
  }, []);

  return { endSession, error, sessionId, startSession, status };
}

"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { useEffect } from "react";
import { useLearning } from "@/frontend/shared/stores/learning-store";

/**
 * New visitors (no name saved locally) are sent to the landing instead of
 * seeing locked or empty states. Registered users pass straight through.
 */
export function RegistrationGate({ children }: { children: ReactNode }) {
  const router = useRouter();
  const data = useLearning();
  useEffect(() => {
    if (!data.name) router.replace("/");
  }, [data.name, router]);
  return <>{children}</>;
}

/**
 * The map exists only after a diagnostic or "start from zero". Until then,
 * map/lesson routes go home, where both choices are offered.
 */
export function MapDefinedGate({ children }: { children: ReactNode }) {
  const router = useRouter();
  const data = useLearning();
  const designPreview =
    process.env.NODE_ENV === "development" ||
    process.env.VERCEL_ENV === "preview";
  useEffect(() => {
    if (!data.started && !designPreview) router.replace("/home");
  }, [data.started, designPreview, router]);
  return <>{children}</>;
}

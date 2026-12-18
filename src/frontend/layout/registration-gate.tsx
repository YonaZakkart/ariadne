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

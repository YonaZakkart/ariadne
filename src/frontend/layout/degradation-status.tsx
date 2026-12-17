"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { Badge } from "@/frontend/components/ui/badge";
import {
  checkConnection,
  isLocalMode,
  setLocalMode,
  useConnectionStatus,
} from "@/frontend/services/degradation";

export function DegradationBoot() {
  useEffect(() => {
    const retry = () => {
      void checkConnection();
    };
    const offline = () => setLocalMode(true);
    retry();
    window.addEventListener("online", retry);
    window.addEventListener("offline", offline);
    window.addEventListener("focus", retry);
    const timer = window.setInterval(() => {
      if (isLocalMode()) retry();
    }, 30_000);
    return () => {
      window.removeEventListener("online", retry);
      window.removeEventListener("offline", offline);
      window.removeEventListener("focus", retry);
      window.clearInterval(timer);
    };
  }, []);
  return null;
}

export function ConnectionNotice() {
  const state = useConnectionStatus();
  const t = useTranslations("degradation");
  if (!state.local && !state.pending) return null;
  return (
    <output className="flex flex-wrap items-center gap-2 text-sm text-on-surface-variant">
      <Badge variant="warning">{t("local")}</Badge>
      <span>{t(state.pending ? "pending" : "localHint")}</span>
    </output>
  );
}

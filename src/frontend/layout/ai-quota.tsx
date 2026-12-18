"use client";
import { useEffect, useState } from "react";
import { hasOwnKey, OWN_KEY_CHANGED } from "@/frontend/services/own-key";
import { usePreferences } from "@/frontend/shared/stores/preferences";

interface Quota {
  remainingSession: number;
  remainingDaily: number;
  sessionLimit: number;
  dailyLimit: number;
}
export function AiQuota() {
  const { locale } = usePreferences();
  const text = (es: string, en: string) => (locale === "es" ? es : en);
  const [quota, setQuota] = useState<Quota>();
  const [ownKey, setOwnKey] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    async function refresh() {
      setOwnKey(hasOwnKey());
      try {
        const response = await fetch("/api/yoro/budget", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) {
          setQuota(undefined);
          return;
        }
        const result: Quota = await response.json();
        if (
          [
            result.remainingSession,
            result.remainingDaily,
            result.sessionLimit,
            result.dailyLimit,
          ].every((n) => Number.isFinite(n) && n >= 0)
        )
          setQuota(result);
      } catch {
        if (!controller.signal.aborted) setQuota(undefined);
      }
    }
    const refreshKey = () => setOwnKey(hasOwnKey());
    window.addEventListener(OWN_KEY_CHANGED, refreshKey);
    void refresh();
    const timer = window.setInterval(() => void refresh(), 30000);
    return () => {
      window.removeEventListener(OWN_KEY_CHANGED, refreshKey);
      controller.abort();
      window.clearInterval(timer);
    };
  }, []);
  return (
    <div className="space-y-3 text-sm text-txt-secondary">
      {quota ? (
        <>
          {[
            {
              label: text("Cuota diaria compartida", "Shared daily quota"),
              remaining: quota.remainingDaily,
              limit: quota.dailyLimit,
            },
            {
              label: text("Cuota de tu sesión", "Your session quota"),
              remaining: quota.remainingSession,
              limit: quota.sessionLimit,
            },
          ].map((item) => (
            <div key={item.label} className="space-y-2">
              <div className="flex justify-between gap-3">
                <span>{item.label}</span>
                <span>
                  {Math.round((item.remaining / Math.max(1, item.limit)) * 100)}
                  %
                </span>
              </div>
              <progress
                aria-label={item.label}
                max={item.limit}
                value={item.remaining}
                className="h-2 w-full accent-accent"
              />
              <p className="text-xs">
                {item.remaining} / {item.limit}{" "}
                {text("consultas disponibles", "calls available")}
              </p>
            </div>
          ))}
          <p className="text-xs">
            {text(
              "La cuota diaria se restablece a medianoche UTC. Se actualiza cada 30 segundos.",
              "Daily quota resets at midnight UTC. Refreshes every 30 seconds.",
            )}
          </p>
        </>
      ) : (
        <p>
          {text(
            "Cuota disponible al conectar la sesión de IA. Sin conexión no se puede consultar.",
            "Quota is available after connecting an AI session. It cannot be checked offline.",
          )}
        </p>
      )}
      <div className={ownKey ? "" : "opacity-50"}>
        <p>{text("Consumo de API personal", "Personal API usage")}</p>
        <p className="text-xs">
          {ownKey
            ? text(
                "El saldo de Groq se consulta desde tu cuenta; esta app no tiene acceso al consumo total de tu clave.",
                "Check your Groq account for usage; this app cannot access your key's total usage.",
              )
            : text("Sin API registrada", "No API key registered")}
        </p>
        {ownKey && (
          <a
            href="https://console.groq.com/dashboard/usage"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center text-blue-300"
          >
            {text("Ver consumo en Groq", "View Groq usage")} ↗
          </a>
        )}
      </div>
    </div>
  );
}

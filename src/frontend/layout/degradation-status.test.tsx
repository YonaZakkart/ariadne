import { act, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, it, vi } from "vitest";
import { checkConnection, setLocalMode } from "@/frontend/services/degradation";
import es from "@/i18n/es.json";
import { ConnectionNotice } from "./degradation-status";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  sessionStorage.clear();
});

it("shows a nonblocking local notice on database outage and clears it on recovery", async () => {
  vi.stubEnv("NEXT_PUBLIC_USE_MOCKS", "0");
  vi.stubGlobal("navigator", { onLine: true });
  const fetcher = vi
    .fn()
    .mockResolvedValueOnce(new Response(null, { status: 503 }))
    .mockResolvedValueOnce(Response.json({ db: "ok" }));
  vi.stubGlobal("fetch", fetcher);
  setLocalMode(false);
  render(
    <NextIntlClientProvider locale="es" messages={es} timeZone="UTC">
      <ConnectionNotice />
    </NextIntlClientProvider>,
  );
  await act(() => checkConnection());
  expect(screen.getByRole("status")).toHaveTextContent(es.degradation.local);
  expect(screen.queryByRole("dialog")).toBeNull();
  await act(() => checkConnection());
  expect(screen.queryByRole("status")).toBeNull();
  expect(fetcher.mock.calls[0]?.[0]).toBe("/api/health?probe=0");
});

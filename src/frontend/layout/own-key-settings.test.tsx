import { fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, it, vi } from "vitest";
import { DELETE_QUEUE_KEY } from "@/frontend/services/degradation";
import { getOwnKeyHeaders, saveOwnKey } from "@/frontend/services/own-key";
import { clearUserData } from "@/frontend/shared/stores/preferences";
import es from "@/i18n/es.json";
import { OwnKeySettings } from "./own-key-settings";

afterEach(() => {
  sessionStorage.clear();
  localStorage.clear();
  vi.unstubAllGlobals();
});

function renderSettings() {
  return render(
    <NextIntlClientProvider locale="es" messages={es} timeZone="UTC">
      <OwnKeySettings />
    </NextIntlClientProvider>,
  );
}

it("saves a masked key after a successful connection check and allows removing it", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(JSON.stringify({ ok: true }))),
  );
  renderSettings();
  const input = screen.getByLabelText(es.degradation.keyLabel);
  expect(input).toHaveAttribute("type", "password");
  fireEvent.change(input, { target: { value: "personal-key-for-test" } });
  fireEvent.click(screen.getByRole("button", { name: es.degradation.save }));
  expect(await screen.findByRole("status")).toHaveTextContent(
    es.degradation.keySaved,
  );
  expect(input).toHaveValue("");
  expect(getOwnKeyHeaders()).toEqual({
    "X-Groq-API-Key": "personal-key-for-test",
  });
  fireEvent.click(screen.getByRole("button", { name: es.degradation.remove }));
  expect(getOwnKeyHeaders()).toEqual({});
});

it("does not save a key when the connection check fails", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(JSON.stringify({ ok: false }))),
  );
  renderSettings();
  const input = screen.getByLabelText(es.degradation.keyLabel);
  fireEvent.change(input, { target: { value: "personal-key-for-test" } });
  fireEvent.click(screen.getByRole("button", { name: es.degradation.save }));
  expect(await screen.findByRole("status")).toHaveTextContent(
    es.degradation.keyInvalid,
  );
  expect(input).toHaveValue("personal-key-for-test");
  expect(getOwnKeyHeaders()).toEqual({});
});

it("clears the key and profile while retaining bound deletion intents", () => {
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  saveOwnKey("personal-key-for-test");
  localStorage.setItem("ariadne.learning.v2", "private-profile");
  const queue = JSON.stringify(["00000000-0000-4000-8000-000000000001"]);
  sessionStorage.setItem(DELETE_QUEUE_KEY, queue);
  clearUserData();
  expect(getOwnKeyHeaders()).toEqual({});
  expect(localStorage.getItem("ariadne.learning.v2")).toBeNull();
  expect(sessionStorage.getItem(DELETE_QUEUE_KEY)).toBe(queue);
});

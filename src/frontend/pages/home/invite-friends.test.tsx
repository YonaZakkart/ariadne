import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import {
  LEARNING_KEY,
  updateProfile,
} from "@/frontend/shared/stores/learning-store";
import { InviteFriends, invitation } from "./invite-friends";

vi.mock("@/frontend/shared/stores/preferences", () => ({
  usePreferences: () => ({ locale: "es" }),
}));
beforeEach(() => {
  localStorage.clear();
  updateProfile("Ana");
});
it("personalizes the invitation without changing the destination", () => {
  expect(invitation("Ana", "es", "https://example.com/")).toContain(
    "Ana te invita",
  );
  expect(invitation("Ana", "en", "https://example.com/")).toContain(
    "Ana invites you",
  );
});
it("does not count a canceled native share", async () => {
  Object.defineProperty(navigator, "share", {
    configurable: true,
    value: vi
      .fn()
      .mockRejectedValue(new DOMException("Canceled", "AbortError")),
  });
  render(<InviteFriends name="Ana" count={0} />);
  fireEvent.click(screen.getByRole("button", { name: "Invitar" }));
  await waitFor(() =>
    expect(screen.getByRole("button", { name: "Invitar" })).toBeEnabled(),
  );
  expect(
    JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}").engagement
      ?.invites ?? 0,
  ).toBe(0);
});
it("counts a completed native share and a copied fallback invitation", async () => {
  Object.defineProperty(navigator, "share", {
    configurable: true,
    value: vi.fn().mockResolvedValue(undefined),
  });
  const first = render(<InviteFriends name="Ana" count={0} />);
  fireEvent.click(screen.getByRole("button", { name: "Invitar" }));
  await waitFor(() =>
    expect(
      JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}").engagement.invites,
    ).toBe(1),
  );
  first.unmount();
  Object.defineProperty(navigator, "share", {
    configurable: true,
    value: undefined,
  });
  const copy = vi.fn().mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText: copy },
  });
  render(<InviteFriends name="Ana" count={1} />);
  fireEvent.click(screen.getByRole("button", { name: "Invitar" }));
  fireEvent.click(screen.getByRole("button", { name: "Copiar invitación" }));
  await waitFor(() =>
    expect(
      JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}").engagement.invites,
    ).toBe(2),
  );
  expect(copy).toHaveBeenCalledWith(expect.stringContaining("Ana te invita"));
  expect(
    JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}").achievements[
      "invite-two"
    ],
  ).toBeTruthy();
});

import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { announceAchievementAwards } from "@/frontend/shared/stores/achievement-events";
import {
  recordEngagement,
  updateProfile,
} from "@/frontend/shared/stores/learning-store";
import { AchievementNotifications } from "./achievement-notifications";

vi.mock("@/frontend/shared/stores/preferences", () => ({
  usePreferences: () => ({ locale: "es" }),
}));
beforeEach(() => {
  vi.useFakeTimers();
  localStorage.clear();
  updateProfile("Ana");
});
afterEach(() => vi.useRealTimers());
it("announces new awards at the top, shows them long enough and animates their exit", () => {
  render(<AchievementNotifications />);
  expect(screen.queryByRole("status")).not.toBeInTheDocument();
  act(() => {
    recordEngagement("yoro");
  });
  expect(screen.getByRole("status")).toHaveTextContent("La curiosidad cuenta");
  act(() => {
    vi.advanceTimersByTime(4400);
  });
  expect(screen.getByRole("status")).toHaveAttribute("data-leaving", "false");
  act(() => {
    vi.advanceTimersByTime(100);
  });
  expect(screen.getByRole("status")).toHaveAttribute("data-leaving", "true");
  act(() => {
    vi.advanceTimersByTime(300);
  });
  expect(screen.queryByRole("status")).not.toBeInTheDocument();
  act(() => {
    recordEngagement("yoro");
  });
  expect(screen.queryByRole("status")).not.toBeInTheDocument();
});
it("queues simultaneous awards instead of covering the screen", () => {
  render(<AchievementNotifications />);
  act(() => {
    announceAchievementAwards(["first-lesson", "first-perfect"]);
  });
  expect(screen.getAllByRole("status")).toHaveLength(1);
  expect(screen.getByRole("status")).toHaveTextContent("Un concepto a la vez");
  act(() => {
    vi.advanceTimersByTime(4800);
  });
  expect(screen.getByRole("status")).toHaveTextContent("¡Lo entendí!");
});

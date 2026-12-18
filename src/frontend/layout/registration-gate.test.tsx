import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import {
  saveLearning,
  updateProfile,
} from "@/frontend/shared/stores/learning-store";
import { EMPTY_LEARNING } from "@/shared/domain/learning";
import { RegistrationGate } from "./registration-gate";

const replaceMock = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: replaceMock, push: vi.fn() }),
}));

beforeEach(() => {
  localStorage.clear();
  replaceMock.mockClear();
});
afterEach(() => vi.restoreAllMocks());

it("redirects visitors without a saved name to the landing", () => {
  saveLearning(EMPTY_LEARNING);
  render(
    <RegistrationGate>
      <p>private</p>
    </RegistrationGate>,
  );
  expect(replaceMock).toHaveBeenCalledWith("/");
});

it("lets registered users through", () => {
  saveLearning(EMPTY_LEARNING);
  updateProfile("Ana");
  render(
    <RegistrationGate>
      <p>private</p>
    </RegistrationGate>,
  );
  expect(screen.getByText("private")).toBeInTheDocument();
  expect(replaceMock).not.toHaveBeenCalled();
});

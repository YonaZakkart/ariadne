import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import {
  saveLearning,
  updateProfile,
} from "@/frontend/shared/stores/learning-store";
import { EMPTY_LEARNING } from "@/shared/domain/learning";
import { MapDefinedGate, RegistrationGate } from "./registration-gate";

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

it("sends users without a defined map home from map routes", () => {
  saveLearning(EMPTY_LEARNING);
  updateProfile("Ana");
  render(
    <MapDefinedGate>
      <p>map</p>
    </MapDefinedGate>,
  );
  expect(replaceMock).toHaveBeenCalledWith("/home");
});

it("lets users with a defined map through", () => {
  saveLearning({ ...EMPTY_LEARNING, name: "Ana", started: true });
  render(
    <MapDefinedGate>
      <p>map</p>
    </MapDefinedGate>,
  );
  expect(screen.getByText("map")).toBeInTheDocument();
  expect(replaceMock).not.toHaveBeenCalled();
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

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import type {
  AttemptResponse,
  PublicExercise,
} from "@/shared/contracts/api-contract";

import { ExerciseCard } from "./exercise-card";

const mcqExercise: PublicExercise = {
  id: "mcq",
  conceptId: 1,
  format: "mcq",
  prompt: "Choose the tuple.",
  options: ["list", "tuple", "dict", "set"],
};

const openExercise: PublicExercise = {
  id: "explain",
  conceptId: 1,
  format: "open_explanation",
  prompt: "Explain the idea in your own words.",
};

const exercises: PublicExercise[] = [
  mcqExercise,
  {
    id: "predict",
    conceptId: 1,
    format: "predict_output",
    prompt: "What does `print(2 + 2)` print?",
  },
  {
    ...openExercise,
  },
  {
    id: "code",
    conceptId: 1,
    format: "code_write",
    prompt: "Write a Python example.",
  },
];

describe("ExerciseCard", () => {
  it.each(exercises)("renders the $format response control", (exercise) => {
    render(
      <ExerciseCard
        exercise={exercise}
        index={0}
        total={2}
        result={null}
        pending={false}
        error={null}
        onSubmit={vi.fn()}
      />,
    );

    if (exercise.format === "mcq") {
      expect(screen.getByRole("radio", { name: "tuple" })).toBeInTheDocument();
    } else if (exercise.format === "predict_output") {
      expect(screen.getByLabelText("Tu respuesta").tagName).toBe("INPUT");
    } else {
      expect(screen.getByLabelText("Tu respuesta").tagName).toBe("TEXTAREA");
    }
    expect(screen.queryByText("Respuesta correcta")).not.toBeInTheDocument();
  });

  it("requires both an answer and confidence before submitting", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(
      <ExerciseCard
        exercise={mcqExercise}
        index={0}
        total={2}
        result={null}
        pending={false}
        error={null}
        onSubmit={onSubmit}
      />,
    );

    const submit = screen.getByRole("button", { name: "Enviar respuesta" });
    expect(submit).toBeDisabled();
    await user.click(screen.getByRole("radio", { name: "tuple" }));
    expect(submit).toBeDisabled();
    await user.click(screen.getByRole("radio", { name: "Estoy seguro" }));
    expect(submit).toBeEnabled();
    await user.click(submit);

    expect(onSubmit).toHaveBeenCalledWith({
      answer: "tuple",
      confidence: "high",
    });
  });

  it("shows criterion feedback and the Mentor only after an attempt result", () => {
    const result: AttemptResponse = {
      correct: false,
      feedback: "Falta distinguir valor e identidad.",
      criterionScores: [
        { id: "c1", criterion: "Distingue valor e identidad", met: false },
      ],
      misconception: { id: "m02", label: "Confunde valor e identidad" },
      mastery: {
        conceptId: 1,
        status: "practicing",
        correctCount: 0,
        formats: ["open_explanation"],
      },
      next: {
        action: "thread",
        conceptId: 1,
        thread: [1],
        message: "Volvamos al concepto anterior.",
      },
    };

    render(
      <ExerciseCard
        exercise={openExercise}
        index={0}
        total={2}
        result={result}
        pending={false}
        error={null}
        onSubmit={vi.fn()}
      />,
    );

    expect(screen.getByText("Distingue valor e identidad")).toBeInTheDocument();
    expect(screen.getByText("Confunde valor e identidad")).toBeInTheDocument();
    expect(
      screen.getByText("Volvamos al concepto anterior."),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Enviar respuesta" }),
    ).toBeNull();
  });
});

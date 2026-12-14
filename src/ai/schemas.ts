import { z } from "zod";

export const exerciseFormatSchema = z.enum([
  "predict_output",
  "mcq",
  "open_explanation",
  "code_write",
]);

export const rubricCriterionSchema = z.object({
  id: z.string().min(1),
  criterion: z.string().min(3),
  weight: z.number().min(0).max(1),
});

export const exerciseSchema = z
  .object({
    id: z.string().min(1),
    conceptId: z.number().int().positive(),
    format: exerciseFormatSchema,
    prompt: z.string().min(10),
    options: z.array(z.string().min(1)).length(4).optional(),
    correct: z.string().min(1).optional(),
    referenceAnswer: z.string().min(1),
    rubric: z.array(rubricCriterionSchema).min(2).max(4),
    allowedMisconceptions: z.array(z.string().min(1)),
  })
  .superRefine((exercise, context) => {
    if (exercise.format === "mcq") {
      if (!exercise.options || exercise.options.length !== 4) {
        context.addIssue({
          code: "custom",
          path: ["options"],
          message: "An mcq exercise needs exactly four options.",
        });
      }
      if (!exercise.correct) {
        context.addIssue({
          code: "custom",
          path: ["correct"],
          message: "An mcq exercise needs a correct option.",
        });
      }
      if (
        exercise.correct &&
        exercise.options &&
        !exercise.options.includes(exercise.correct)
      ) {
        context.addIssue({
          code: "custom",
          path: ["correct"],
          message: "The correct option must be one of the options.",
        });
      }
    }

    if (exercise.format === "predict_output" && !exercise.correct) {
      context.addIssue({
        code: "custom",
        path: ["correct"],
        message: "A predict_output exercise needs the expected output.",
      });
    }
  });

export const unitSchema = z
  .object({
    explanation: z.string().min(80),
    exerciseA: exerciseSchema,
    exerciseB: exerciseSchema,
  })
  .superRefine((unit, context) => {
    if (unit.exerciseA.format === unit.exerciseB.format) {
      context.addIssue({
        code: "custom",
        path: ["exerciseB", "format"],
        message: "Exercise A and B must use different formats.",
      });
    }

    if (!["mcq", "predict_output"].includes(unit.exerciseA.format)) {
      context.addIssue({
        code: "custom",
        path: ["exerciseA", "format"],
        message: "Exercise A must be deterministic (mcq or predict_output).",
      });
    }

    if (!["open_explanation", "code_write"].includes(unit.exerciseB.format)) {
      context.addIssue({
        code: "custom",
        path: ["exerciseB", "format"],
        message: "Exercise B must be open (open_explanation or code_write).",
      });
    }
  });

/**
 * Wire shape for structured generation. Groq's strict mode requires every
 * property to be listed as required, so optional fields travel as `null` and
 * `unitFromWire` turns them back into the internal shape. The refinement runs
 * the full `unitSchema` checks, so an invalid unit triggers the corrected
 * retry on the same provider.
 */
const wireExerciseSchema = z.object({
  id: z.string().min(1),
  conceptId: z.number().int().positive(),
  format: exerciseFormatSchema,
  prompt: z.string().min(10),
  options: z.array(z.string().min(1)).length(4).nullable(),
  correct: z.string().min(1).nullable(),
  referenceAnswer: z.string().min(1),
  rubric: z.array(rubricCriterionSchema).min(2).max(4),
  allowedMisconceptions: z.array(z.string().min(1)),
});

type WireExercise = z.infer<typeof wireExerciseSchema>;

function exerciseFromWire(wire: WireExercise): Exercise {
  const { options, correct, ...rest } = wire;
  return {
    ...rest,
    ...(options && wire.format === "mcq" ? { options } : {}),
    ...(correct ? { correct } : {}),
  };
}

export function unitFromWire(wire: {
  explanation: string;
  exerciseA: WireExercise;
  exerciseB: WireExercise;
}): Unit {
  return {
    explanation: wire.explanation,
    exerciseA: exerciseFromWire(wire.exerciseA),
    exerciseB: exerciseFromWire(wire.exerciseB),
  };
}

export const unitWireSchema = z
  .object({
    explanation: z.string().min(80),
    exerciseA: wireExerciseSchema,
    exerciseB: wireExerciseSchema,
  })
  .superRefine((wire, context) => {
    const result = unitSchema.safeParse(unitFromWire(wire));
    if (result.success) return;
    for (const issue of result.error.issues) {
      context.addIssue({
        code: "custom",
        path: issue.path,
        message: issue.message,
      });
    }
  });

export const criticVerdictSchema = z.object({
  correct: z.boolean(),
  score: z.number().min(0).max(1),
  misconception: z.string().min(1).nullable(),
  feedback: z.string().min(1),
  criterionScores: z
    .array(z.object({ id: z.string().min(1), met: z.boolean() }))
    .min(1),
});

export const profileSchema = z.object({
  goalTag: z.enum(["data", "web", "automation", "general"]),
  summary: z.string().min(1).max(240),
});

export type Exercise = z.infer<typeof exerciseSchema>;
export type Unit = z.infer<typeof unitSchema>;
export type CriticVerdict = z.infer<typeof criticVerdictSchema>;
export type Profile = z.infer<typeof profileSchema>;

/**
 * Keeps only rubric criteria that belong to the exercise, fills missing
 * criteria as not met, derives `correct` from the high-weight criteria and
 * derives `score` from the rubric weights. A misconception outside the
 * exercise's allowed list is discarded and stored as `null`.
 */
export function validateCriticVerdict(
  verdict: CriticVerdict,
  exercise: Exercise,
): CriticVerdict {
  const allowed = new Set(exercise.allowedMisconceptions);
  const misconception =
    verdict.misconception && allowed.has(verdict.misconception)
      ? verdict.misconception
      : null;

  const criterionScores = exercise.rubric.map((criterion) => {
    const score = verdict.criterionScores.find(
      (candidate) => candidate.id === criterion.id,
    );
    return { id: criterion.id, met: score?.met === true };
  });

  const highWeight = exercise.rubric.filter(
    (criterion) => criterion.weight >= 0.5,
  );
  const deciding = highWeight.length > 0 ? highWeight : exercise.rubric;
  const correct = deciding.every((criterion) => {
    return (
      criterionScores.find((score) => score.id === criterion.id)?.met === true
    );
  });

  const totalWeight = exercise.rubric.reduce(
    (total, criterion) => total + criterion.weight,
    0,
  );
  const metWeight = exercise.rubric.reduce((total, criterion) => {
    const met =
      criterionScores.find((score) => score.id === criterion.id)?.met === true;
    return total + (met ? criterion.weight : 0);
  }, 0);
  const score = totalWeight > 0 ? metWeight / totalWeight : 0;

  return {
    ...verdict,
    // An active misconception invalidates the evidence even if the rubric
    // passed: the mastery rule treats it as unresolved.
    correct: correct && misconception === null,
    score,
    misconception,
    criterionScores,
  };
}

/**
 * Forces the concept ID, filters every exercise's allowed labels against the
 * curated taxonomy and falls back to the full allowed set when the model
 * returns none. The result still needs a `unitSchema.parse` if the caller wants
 * a fresh validation.
 */
export function sanitizeUnit(
  unit: Unit,
  options: {
    conceptId: number;
    allowedMisconceptions: readonly string[];
  },
): Unit {
  const allowed = new Set(options.allowedMisconceptions);

  const sanitizeExercise = (exercise: Exercise): Exercise => {
    const filtered = exercise.allowedMisconceptions.filter((label) =>
      allowed.has(label),
    );
    return {
      ...exercise,
      conceptId: options.conceptId,
      allowedMisconceptions:
        filtered.length > 0 ? filtered : [...options.allowedMisconceptions],
    };
  };

  return {
    ...unit,
    exerciseA: sanitizeExercise(unit.exerciseA),
    exerciseB: sanitizeExercise(unit.exerciseB),
  };
}

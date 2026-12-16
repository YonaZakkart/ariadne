import type {
  AttemptInput,
  ExerciseFormat,
  MasteryState,
  MasteryStatus,
} from "./types";

export function initialMastery(conceptId: number): MasteryState {
  return {
    conceptId,
    status: "unknown",
    correctCount: 0,
    formats: [],
    lastConfidence: null,
    lastHintsUsed: 0,
    unresolvedMisconceptions: [],
    lastEvidenceAt: null,
  };
}

function addFormat(
  formats: readonly ExerciseFormat[],
  format: ExerciseFormat,
): ExerciseFormat[] {
  return formats.includes(format) ? [...formats] : [...formats, format];
}

export function isMastered(state: MasteryState): boolean {
  return (
    state.correctCount >= 2 &&
    new Set(state.formats).size >= 2 &&
    state.lastHintsUsed === 0 &&
    state.lastConfidence === "high" &&
    state.unresolvedMisconceptions.length === 0
  );
}

function nextStatus(
  previous: MasteryState,
  next: MasteryState,
  attempt: AttemptInput,
): MasteryStatus {
  if (isMastered(next)) return "mastered";

  // A correct answer never demotes an already mastered concept; only a later
  // failure does. Mastery is accumulated evidence, not a streak.
  if (previous.status === "mastered" && attempt.correct) return "mastered";

  if (previous.status === "shaky") return "shaky";

  if (
    !attempt.correct &&
    (previous.status === "mastered" ||
      next.unresolvedMisconceptions.length >= 2)
  ) {
    return "shaky";
  }

  return "practicing";
}

export function applyAttempt(
  state: MasteryState,
  attempt: AttemptInput,
): MasteryState {
  const next: MasteryState = {
    ...state,
    correctCount: state.correctCount + (attempt.correct ? 1 : 0),
    formats: attempt.correct
      ? addFormat(state.formats, attempt.format)
      : [...state.formats],
    lastConfidence: attempt.selfConfidence,
    lastHintsUsed: attempt.hintsUsed,
    unresolvedMisconceptions: attempt.correct
      ? []
      : attempt.misconception &&
          !state.unresolvedMisconceptions.includes(attempt.misconception)
        ? [...state.unresolvedMisconceptions, attempt.misconception]
        : [...state.unresolvedMisconceptions],
    lastEvidenceAt: attempt.at ?? state.lastEvidenceAt,
  };

  return { ...next, status: nextStatus(state, next, attempt) };
}

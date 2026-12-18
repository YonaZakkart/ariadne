import {
  LEARNING_KEY,
  saveLearning,
  startFromZero,
} from "@/frontend/shared/stores/learning-store";
import { progression } from "@/shared/content/progression";

/** A learner who finished the introductory unit, without synthetic test history. */
export function startAtFundamentals() {
  startFromZero();
  const data = JSON.parse(localStorage.getItem(LEARNING_KEY) ?? "{}");
  return saveLearning({
    ...data,
    completed: progression.filter((l) => l.unit === 0).map((l) => l.id),
  });
}

import { expect, it } from "vitest";
import { progression } from "@/shared/content/progression";
import {
  achievements,
  earnedAchievementIds,
  recordAchievements,
} from "./achievements";
import { EMPTY_LEARNING, type Evaluation, unlockedTitles } from "./learning";

const date = "2026-12-18T12:00:00.000Z";
function test(score: number, index = 0): Evaluation {
  return {
    id: String(index),
    date,
    unit: 1,
    mode: "practice",
    score,
    answers: [],
  };
}
it("awards early achievements and basic titles from their specific evidence", () => {
  const diagnosed = {
    ...EMPTY_LEARNING,
    baseline: { ...test(80), mode: "diagnostic" as const },
  };
  expect(earnedAchievementIds(progression, diagnosed)).toContain(
    "introduction",
  );
  expect(earnedAchievementIds(progression, diagnosed)).not.toContain(
    "first-lesson",
  );
  expect(unlockedTitles(progression, diagnosed)).toContain("new-python");
  const data = {
    ...EMPTY_LEARNING,
    history: [test(100), test(100, 1), test(100, 2)],
    engagement: { invites: 2, yoroQuestions: 1, checklist: true },
  };
  expect(unlockedTitles(progression, data)).toEqual(
    expect.arrayContaining(["enthusiast", "companion"]),
  );
  expect(earnedAchievementIds(progression, data)).toEqual(
    expect.arrayContaining([
      "first-test",
      "first-perfect",
      "three-perfect",
      "ask-yoro",
      "invite-two",
      "checklist",
    ]),
  );
  expect(earnedAchievementIds(progression, data)).not.toContain("invite-five");
});
it("requires more than ten and thirty tests for the demanding averages", () => {
  const data = {
    ...EMPTY_LEARNING,
    history: Array.from({ length: 30 }, (_, i) => test(90, i)),
  };
  expect(
    earnedAchievementIds(progression, {
      ...data,
      history: data.history.slice(0, 10),
    }),
  ).not.toContain("steady-eighty");
  expect(earnedAchievementIds(progression, data)).toContain("steady-eighty");
  expect(earnedAchievementIds(progression, data)).not.toContain(
    "long-run-ninety",
  );
  expect(
    earnedAchievementIds(progression, {
      ...data,
      history: [...data.history, test(90, 30)],
    }),
  ).toContain("long-run-ninety");
  expect(
    earnedAchievementIds(progression, {
      ...data,
      history: Array.from({ length: 31 }, (_, i) => test(89, i)),
    }),
  ).not.toContain("long-run-ninety");
});
it("keeps the original award date after subsequent lower scores or route restarts", () => {
  const awarded = recordAchievements(
    progression,
    { ...EMPTY_LEARNING, history: [test(100)] },
    date,
  );
  const later = recordAchievements(
    progression,
    { ...awarded, history: [] },
    "2026-12-19T12:00:00.000Z",
  );
  expect(later.achievements?.["first-perfect"]).toBe(date);
  expect(later.achievements?.["three-perfect"]).toBeUndefined();
});
it("distinguishes manual completion from diagnostic recognition and enforces every achievement for VI", () => {
  const finals = [1, 2, 3, 4].map((unit) => ({
    ...test(100, unit),
    unit,
    mode: "final" as const,
  }));
  const data = {
    ...EMPTY_LEARNING,
    started: true,
    completed: progression.map((l) => l.id),
    history: finals,
  };
  expect(earnedAchievementIds(progression, data)).toContain("all-lessons");
  expect(
    earnedAchievementIds(progression, {
      ...data,
      completed: data.completed.slice(0, -1),
    }),
  ).not.toContain("all-lessons");
  expect(unlockedTitles(progression, data)).not.toContain("master");
  const all = Object.fromEntries(achievements.map((a) => [a.id, date]));
  expect(unlockedTitles(progression, { ...data, achievements: all })).toContain(
    "master",
  );
  const { "ask-yoro": _removed, ...missing } = all;
  expect(
    unlockedTitles(progression, { ...data, achievements: missing }),
  ).not.toContain("master");
  expect(
    unlockedTitles(progression, {
      ...data,
      achievements: all,
      history: [test(80)],
    }),
  ).not.toContain("master");
});
it("requires achievement milestones in addition to unit completion for ranked titles", () => {
  const unit1 = progression.filter((l) => l.unit <= 1).map((l) => l.id);
  const data = {
    ...EMPTY_LEARNING,
    started: true,
    completed: unit1,
    history: [{ ...test(80), mode: "final" as const }],
  };
  expect(unlockedTitles(progression, data)).not.toContain("unit-1");
  expect(
    earnedAchievementIds(progression, {
      ...data,
      review: { "1.1": "necessary" },
    }),
  ).not.toContain("unit-1");
  expect(
    unlockedTitles(progression, {
      ...data,
      history: [...data.history, test(100, 1)],
    }),
  ).toContain("unit-1");
});

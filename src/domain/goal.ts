import type { GoalTag, SessionLevel } from "./types";

const KEYWORDS: Record<Exclude<GoalTag, "general">, readonly string[]> = {
  data: [
    "dato",
    "datos",
    "data",
    "csv",
    "pandas",
    "analiz",
    "analis",
    "grafic",
    "estadistic",
    "excel",
    "sql",
  ],
  web: [
    "web",
    "html",
    "css",
    "flask",
    "django",
    "fastapi",
    "api",
    "pagina",
    "servidor",
    "http",
    "frontend",
    "backend",
  ],
  automation: [
    "automat",
    "script",
    "archivo",
    "fichero",
    "tarea",
    "bot",
    "cron",
    "renombr",
    "proces",
    "scraping",
  ],
};

const PRIORITY: Exclude<GoalTag, "general">[] = ["data", "web", "automation"];

export function normalizeGoalText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function classifyGoal(goalText: string): GoalTag {
  const normalized = normalizeGoalText(goalText);
  let best: Exclude<GoalTag, "general"> | null = null;
  let bestScore = 0;

  for (const tag of PRIORITY) {
    const score = KEYWORDS[tag].reduce(
      (total, keyword) => total + (normalized.includes(keyword) ? 1 : 0),
      0,
    );
    if (score > bestScore) {
      best = tag;
      bestScore = score;
    }
  }

  return best ?? "general";
}

export function sessionLevelFor(correct: number, total: number): SessionLevel {
  if (total <= 0) return "beginner";
  const ratio = correct / total;
  if (ratio >= 0.7) return "experienced";
  if (ratio >= 0.4) return "some";
  return "beginner";
}

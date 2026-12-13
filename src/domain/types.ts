export type GoalTag = "data" | "web" | "automation" | "general";

export type SessionLevel = "beginner" | "some" | "experienced";

export type LessonSlug =
  | "tipos-primitivos"
  | "mutabilidad"
  | "tuplas-hashables"
  | "comprensiones"
  | "ambito-legb"
  | "decoradores"
  | "descriptores"
  | "asyncio-gil"
  | "tipado-protocol";

export interface LocalizedText {
  es: string;
  en: string;
}

export type MasteryStatus =
  | "unknown"
  | "seen"
  | "practicing"
  | "mastered"
  | "shaky";

export type ExerciseFormat =
  | "mcq"
  | "predict_output"
  | "open_explanation"
  | "code_write";

export type SelfConfidence = "high" | "low";

export interface Concept {
  id: number;
  slug: string;
  title: LocalizedText;
  prerequisites: number[];
  goalTags: string[];
  difficulty?: number;
  lessonSlug?: LessonSlug;
}

export interface MasteryState {
  conceptId: number;
  status: MasteryStatus;
  correctCount: number;
  formats: ExerciseFormat[];
  lastConfidence: SelfConfidence | null;
  lastHintsUsed: number;
  unresolvedMisconceptions: string[];
  lastEvidenceAt: string | null;
}

export interface AttemptResult {
  correct: boolean;
  format: ExerciseFormat;
  hintsUsed: number;
  selfConfidence: SelfConfidence;
  misconception: string | null;
}

export interface AttemptInput extends AttemptResult {
  at?: string;
}

export interface PathProfile {
  goalTag: string;
  /** Concepts the diagnostic already demonstrated (mastered or seen with evidence). */
  knownConceptIds?: readonly number[];
}

export type PathItemStatus = "pending" | "active" | "done" | "skipped";

export interface PathItem {
  conceptId: number;
  position: number;
  status: PathItemStatus;
}

export type DiagnosticConfidence = "guessing" | "somewhat" | "sure";
export type DiagnosticDifficulty = "easy" | "medium" | "hard";
export type DiagnosticLevel = "Básico" | "Intermedio" | "Avanzado";

export interface DiagnosticOption {
  id: string;
  correct: boolean;
}

export interface DiagnosticQuestion {
  id: string;
  options: DiagnosticOption[];
  lessonSlug?: LessonSlug;
  difficulty?: DiagnosticDifficulty;
}

export interface DiagnosticAnswer {
  questionId: string;
  optionId: string;
  confidence: DiagnosticConfidence;
}

export interface LessonInfo {
  slug: LessonSlug;
  code: string;
  title: string;
  description: string;
  module: { code: string; title: string };
  review?: boolean;
}

export interface DiagnosticRecommendation {
  slug: LessonSlug;
  code: string;
  module: string;
  title: string;
  description: string;
  topic: string;
  priority: boolean;
}

export interface DiagnosticSummary {
  total: number;
  correct: number;
  solid: number;
  intuitive: number;
  blindSpots: number;
  other: number;
  level: DiagnosticLevel;
  recommendations: DiagnosticRecommendation[];
}

export interface MisconceptionInfo {
  id: string;
  prerequisiteConcepts: number[];
}

export interface MentorCopy {
  advance: string;
  thread: string;
  repeat: string;
  repeatNoLabel: string;
  repeatCorrect: string;
  review: string;
  pathComplete: string;
}

export type MentorAction = "advance" | "thread" | "repeat" | "review";

export interface MentorDecision {
  action: MentorAction;
  conceptId: number;
  nextConceptId: number | null;
  /** Path from the failed concept to the prerequisite, inclusive. */
  thread: number[];
  message: string;
}

export interface MentorInput {
  conceptId: number;
  attempt: AttemptResult;
  mastery: MasteryState;
  masteryByConcept?: Readonly<Record<number, MasteryStatus>>;
  concepts: readonly Concept[];
  path: readonly number[];
  misconception: MisconceptionInfo | null;
  copy: MentorCopy;
  locale: "es" | "en";
}

export interface MapNode {
  id: number;
  name: string;
  status: MasteryStatus;
  current: boolean;
}

export interface MapEdge {
  from: number;
  to: number;
  onThread: boolean;
}

export interface MapData {
  nodes: MapNode[];
  edges: MapEdge[];
  thread: number[];
}

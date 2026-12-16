import { NextResponse } from "next/server";
import {
  findSession,
  updateDiagnostic,
  updateProfile,
} from "@/backend/db/repos/sessions.repo";
import type { DiagnosticState } from "@/backend/db/schema";
import {
  apiError,
  databaseUnavailable,
  internalError,
  invalidBody,
  sessionRequired,
} from "@/backend/server/api-response";
import { buildDiagnosticProfile } from "@/backend/server/diagnostic-api";
import { parseSessionId } from "@/backend/server/session";
import { toDiagnosticItem } from "@/frontend/services/api/mappers";
import { getDiagnosticBank } from "@/shared/content/diagnostic";
import {
  API_ERROR_CODES,
  diagnosticRequestSchema,
  diagnosticResponseSchema,
} from "@/shared/contracts/api-contract";
import { nextAdaptiveQuestion } from "@/shared/domain/diagnostic";

export async function POST(request: Request) {
  const sessionId = parseSessionId(request.headers.get("cookie"));
  if (!sessionId) return sessionRequired();

  const raw = await request.json().catch(() => null);
  const parsed = diagnosticRequestSchema.safeParse(raw ?? {});
  if (!parsed.success) {
    return invalidBody(
      parsed.error.issues[0]?.message ?? "The diagnostic body is invalid.",
    );
  }

  try {
    const session = await findSession(sessionId);
    if (!session) return sessionRequired();

    const locale = session.locale === "en" ? "en" : "es";
    const bank = getDiagnosticBank(locale);
    const domainBank = bank.map((question) => ({
      id: question.id,
      options: question.options.map((option) => ({
        id: option.id,
        correct: option.correct,
      })),
      lessonSlug: question.lessonSlug,
      difficulty: question.difficulty,
    }));

    let state: DiagnosticState = session.diagnostic ?? {
      answers: [],
      startedAt: new Date().toISOString(),
    };

    if (state.completedAt && !parsed.data.answer) {
      return NextResponse.json(
        diagnosticResponseSchema.parse({
          done: true,
          profile: buildDiagnosticProfile(state.answers, locale),
        }),
      );
    }

    if (state.completedAt && parsed.data.answer) {
      state = { answers: [], startedAt: new Date().toISOString() };
    }

    let answers = state.answers;
    const answer = parsed.data.answer;

    if (answer) {
      const item = bank.find((question) => question.id === answer.itemId);
      if (!item) {
        return apiError(
          API_ERROR_CODES.ITEM_NOT_FOUND,
          "The diagnostic item does not exist.",
          404,
        );
      }
      const option = item.options.find(
        (candidate) => candidate.id === answer.value,
      );
      if (!option) {
        return apiError(
          API_ERROR_CODES.ITEM_NOT_FOUND,
          "The diagnostic option does not exist.",
          404,
        );
      }

      answers = [
        ...answers.filter((record) => record.itemId !== item.id),
        {
          itemId: item.id,
          value: option.id,
          confidence: answer.confidence,
          correct: option.correct,
        },
      ];
    }

    const next = nextAdaptiveQuestion(
      domainBank,
      answers.map((record) => ({
        questionId: record.itemId,
        optionId: record.value,
        confidence: record.confidence,
      })),
      { maxItems: 5 },
    );

    if (next === null) {
      const profile = buildDiagnosticProfile(answers, locale);
      const completed: DiagnosticState = {
        ...state,
        answers,
        completedAt: new Date().toISOString(),
      };
      await updateDiagnostic(sessionId, completed);
      if (session.profile) {
        await updateProfile(sessionId, {
          ...session.profile,
          level: profile.level,
          summary: profile.summary,
        });
      }
      return NextResponse.json(
        diagnosticResponseSchema.parse({ done: true, profile }),
      );
    }

    await updateDiagnostic(sessionId, { ...state, answers });

    const contentItem = bank.find((question) => question.id === next.id);
    if (!contentItem) return internalError();

    return NextResponse.json(
      diagnosticResponseSchema.parse({ item: toDiagnosticItem(contentItem) }),
    );
  } catch (error) {
    return databaseUnavailable(error);
  }
}

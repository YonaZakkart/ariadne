import type { PathItem } from "@/backend/db/schema";
import type { DiagnosticQuestion } from "@/shared/content/diagnostic";

import type {
  ApiPathItem,
  DiagnosticItem,
} from "@/shared/contracts/api-contract";

export function toDiagnosticItem(question: DiagnosticQuestion): DiagnosticItem {
  return {
    id: question.id,
    module: question.module,
    title: question.title,
    context: question.context,
    code: {
      filename: question.code.filename,
      ...(question.code.language ? { language: question.code.language } : {}),
      source: question.code.source,
    },
    options: question.options.map((option) => ({
      id: option.id,
      text: option.text,
    })),
    difficulty: question.difficulty ?? "medium",
  };
}

export function toApiPathItem(item: PathItem): ApiPathItem {
  return {
    id: item.id,
    conceptId: item.conceptId,
    position: item.position,
    status: item.status,
  };
}

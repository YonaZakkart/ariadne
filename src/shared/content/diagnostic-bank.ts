import rawDiagnosticBank from "./diagnostic.json";
import type { DiagnosticBankItem } from "./types";

export const diagnosticBank =
  rawDiagnosticBank as unknown as DiagnosticBankItem[];

export const diagnosticBankById = new Map(
  diagnosticBank.map((item) => [item.id, item]),
);

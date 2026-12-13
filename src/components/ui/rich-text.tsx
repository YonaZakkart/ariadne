import type { ReactNode } from "react";

const INLINE_PATTERN = /(`[^`]+`|\*\*[^*]+\*\*)/g;

export function RichText({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let cursor = 0;
  let key = 0;

  for (const match of text.matchAll(INLINE_PATTERN)) {
    const start = match.index ?? 0;
    if (start > cursor) {
      nodes.push(text.slice(cursor, start));
    }

    const token = match[0];
    if (token.startsWith("`") && token.length > 2) {
      nodes.push(
        <code
          key={key}
          className="rounded-sm border border-outline bg-surface-elevated px-1.5 py-0.5 font-mono text-mono-sm text-on-primary-container"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith("**") && token.length > 4) {
      nodes.push(
        <strong key={key} className="font-semibold text-on-surface">
          {token.slice(2, -2)}
        </strong>,
      );
    } else {
      nodes.push(token);
    }

    key += 1;
    cursor = start + token.length;
  }

  if (cursor < text.length) {
    nodes.push(text.slice(cursor));
  }

  return <>{nodes}</>;
}

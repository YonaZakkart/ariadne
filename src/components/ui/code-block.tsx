import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const TOKEN_PATTERN = new RegExp(
  [
    /#[^\n]*/.source,
    /"""[\s\S]*?"""/.source,
    /'''[\s\S]*?'''/.source,
    /"(?:\\.|[^"\\\n])*"/.source,
    /'(?:\\.|[^'\\\n])*'/.source,
    /\b(?:def|class|return|if|else|elif|for|while|in|is|not|and|or|import|from|as|with|try|except|finally|raise|yield|lambda|pass|break|continue|global|nonlocal|assert|del|async|await)\b/
      .source,
    /\b(?:True|False|None)\b/.source,
    /\b(?:print|len|range|isinstance|id|tuple|list|dict|set|hash|next|str|int|type|super)\b/
      .source,
    /\b\d+(?:\.\d+)?\b/.source,
  ].join("|"),
  "g",
);

function classify(token: string) {
  if (token.startsWith("#")) return "text-on-surface-variant";
  if (/^["']/.test(token)) return "text-on-success-container";
  if (/^(True|False|None)$/.test(token)) return "text-primary-hover";
  if (/^\d/.test(token)) return "text-primary-hover";
  if (
    /^(print|len|range|isinstance|id|tuple|list|dict|set|hash|next|str|int|type|super)$/.test(
      token,
    )
  ) {
    return "text-on-success-container";
  }
  return "text-primary";
}

export function highlightPython(source: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let cursor = 0;
  let index = 0;

  for (const match of source.matchAll(TOKEN_PATTERN)) {
    const start = match.index ?? 0;
    if (start > cursor) {
      nodes.push(source.slice(cursor, start));
    }
    nodes.push(
      <span key={index} className={classify(match[0])}>
        {match[0]}
      </span>,
    );
    cursor = start + match[0].length;
    index += 1;
  }

  if (cursor < source.length) {
    nodes.push(source.slice(cursor));
  }

  return nodes;
}

interface CodeBlockProps {
  filename: string;
  meta?: ReactNode;
  source?: string;
  children?: ReactNode;
  className?: string;
}

export function CodeBlock({
  filename,
  meta,
  source,
  children,
  className,
}: CodeBlockProps) {
  return (
    <section
      aria-label={`Código Python: ${filename}`}
      className={cn(
        "overflow-hidden rounded-lg border border-outline bg-surface-code",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-4 border-b border-outline bg-surface-card px-4 py-2.5">
        <span className="font-mono text-mono-sm text-on-surface-variant">
          {filename}
        </span>
        {meta ? (
          <span className="font-mono text-mono-sm text-on-surface-variant">
            {meta}
          </span>
        ) : null}
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-mono-md leading-relaxed text-on-surface">
        <code>{children ?? (source ? highlightPython(source) : null)}</code>
      </pre>
    </section>
  );
}

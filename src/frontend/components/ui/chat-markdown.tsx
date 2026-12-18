import Markdown from "react-markdown";

/** No raw HTML; images are omitted and links are restricted to reviewed destinations. */
export function ChatMarkdown({ children }: { children: string }) {
  return (
    <Markdown
      skipHtml
      urlTransform={(url) => {
        if (/^\/(?!\/)[\w/?.=#%-]*$/.test(url)) return url;
        if (
          url === "https://yonazakkart.github.io/yoro/" ||
          url === "https://github.com/YonaZakkart/yoro"
        )
          return url;
        return "";
      }}
      components={{
        p: ({ children }) => (
          <p className="mb-3 whitespace-pre-wrap last:mb-0">{children}</p>
        ),
        strong: ({ children }) => (
          <strong className="font-semibold text-txt-primary">{children}</strong>
        ),
        pre: ({ children }) => (
          <pre className="my-3 overflow-x-auto rounded-lg border border-ink-700 bg-ink-950 p-3 font-mono text-xs leading-6">
            {children}
          </pre>
        ),
        code: ({ children }) => (
          <code className="rounded bg-ink-800 px-1 font-mono text-[0.9em]">
            {children}
          </code>
        ),
        ul: ({ children }) => (
          <ul className="mb-3 list-disc space-y-1 pl-5">{children}</ul>
        ),
        ol: ({ children }) => (
          <ol className="mb-3 list-decimal space-y-1 pl-5">{children}</ol>
        ),
        a: ({ href, children }) =>
          href ? (
            <a
              className="text-blue-300 underline"
              href={href}
              target={href.startsWith("https:") ? "_blank" : undefined}
              rel="noopener noreferrer"
            >
              {children}
            </a>
          ) : (
            <span>{children}</span>
          ),
        img: () => null,
        h1: ({ children }) => <p className="mb-2 font-semibold">{children}</p>,
        h2: ({ children }) => <p className="mb-2 font-semibold">{children}</p>,
        h3: ({ children }) => <p className="mb-2 font-semibold">{children}</p>,
      }}
    >
      {children}
    </Markdown>
  );
}

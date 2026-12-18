import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { ChatMarkdown } from "./chat-markdown";

it("renders readable Markdown without executing HTML or arbitrary links and images", () => {
  const { container } = render(
    <ChatMarkdown>
      {
        "Una **variable**.\n\n```python\nprint(5)\n```\n\n- Un paso\n\n[Yoro](https://yonazakkart.github.io/yoro/)\n\n[Unsafe](javascript:alert(1))\n\n![Tracking](https://example.com/x.png)\n\n<script>alert(1)</script>"
      }
    </ChatMarkdown>,
  );
  expect(container.querySelector("strong")).toHaveTextContent("variable");
  expect(container.querySelector("pre code")).toHaveTextContent("print(5)");
  expect(screen.getByRole("listitem")).toHaveTextContent("Un paso");
  expect(screen.getByRole("link", { name: "Yoro" })).toHaveAttribute(
    "href",
    "https://yonazakkart.github.io/yoro/",
  );
  expect(
    screen.queryByRole("link", { name: "Unsafe" }),
  ).not.toBeInTheDocument();
  expect(container.querySelector("script, img")).toBeNull();
});

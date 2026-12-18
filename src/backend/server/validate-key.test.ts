import { afterEach, expect, it, vi } from "vitest";
import { POST } from "@/app/api/yoro/validate-key/route";

function req(headers: Record<string, string> = {}) {
  return new Request("http://localhost/api/yoro/validate-key", {
    method: "POST",
    headers,
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

it("reports ok only when Groq accepts the candidate key", async () => {
  const groq = vi.fn(async () => new Response("{}", { status: 200 }));
  vi.stubGlobal("fetch", groq);
  const response = await POST(
    req({ "X-Groq-API-Key": "personal-key-for-test" }),
  );
  expect(response.status).toBe(200);
  await expect(response.json()).resolves.toEqual({ ok: true });
  expect(groq).toHaveBeenCalledWith(
    "https://api.groq.com/openai/v1/models",
    expect.objectContaining({
      headers: { Authorization: "Bearer personal-key-for-test" },
    }),
  );
});

it("reports not-ok when Groq rejects the key, without calling it for bad formats", async () => {
  const groq = vi.fn(async () => new Response("{}", { status: 401 }));
  vi.stubGlobal("fetch", groq);
  const rejected = await POST(
    req({ "X-Groq-API-Key": "personal-key-for-test" }),
  );
  await expect(rejected.json()).resolves.toEqual({ ok: false });
  const badFormat = await POST(req({ "X-Groq-API-Key": "short" }));
  expect(badFormat.status).toBe(400);
  expect(groq).toHaveBeenCalledTimes(1);
});

it("rejects cross-origin checks", async () => {
  const groq = vi.fn(async () => new Response("{}", { status: 200 }));
  vi.stubGlobal("fetch", groq);
  const response = await POST(
    req({
      "X-Groq-API-Key": "personal-key-for-test",
      origin: "https://attacker.test",
    }),
  );
  expect(response.status).toBe(403);
  expect(groq).not.toHaveBeenCalled();
});

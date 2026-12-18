import { beforeEach, expect, it, vi } from "vitest";
import { GET } from "@/app/api/yoro/budget/route";
import { readAiBudget } from "@/backend/db/repos/ai-budget.repo";

vi.mock("@/backend/db/repos/ai-budget.repo", () => ({ readAiBudget: vi.fn() }));
const sid = "550e8400-e29b-41d4-a716-446655440000";
beforeEach(() => vi.resetAllMocks());
it("requires an anonymous session before reading any usage", async () => {
  const response = await GET(new Request("http://localhost/api/yoro/budget"));
  expect(response.status).toBe(401);
  expect(readAiBudget).not.toHaveBeenCalled();
});
it("returns a private, uncached quota snapshot without reserving a call", async () => {
  const quota = {
    remainingSession: 23,
    remainingDaily: 300,
    sessionLimit: 40,
    dailyLimit: 400,
  };
  vi.mocked(readAiBudget).mockResolvedValue(quota);
  const response = await GET(
    new Request("http://localhost/api/yoro/budget", {
      headers: { cookie: `sid=${sid}` },
    }),
  );
  expect(readAiBudget).toHaveBeenCalledExactlyOnceWith(sid);
  expect(await response.json()).toEqual(quota);
  expect(response.headers.get("Cache-Control")).toBe("no-store");
});
it("does not fabricate usage when the session or database is unavailable", async () => {
  const request = () =>
    new Request("http://localhost/api/yoro/budget", {
      headers: { cookie: `sid=${sid}` },
    });
  vi.mocked(readAiBudget).mockResolvedValue(null);
  expect((await GET(request())).status).toBe(401);
  vi.mocked(readAiBudget).mockRejectedValue(new Error("offline"));
  expect((await GET(request())).status).toBe(503);
});

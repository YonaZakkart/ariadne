import { afterEach, expect, it, vi } from "vitest";

const repos = vi.hoisted(() => ({ find: vi.fn(), remove: vi.fn() }));
vi.mock("@/backend/db/repos/sessions.repo", () => ({
  findSession: repos.find,
  deleteSession: repos.remove,
  createSession: vi.fn(),
  isSessionId: (id: string) => /^[0-9a-f-]{36}$/.test(id),
}));

import { DELETE } from "@/app/api/session/route";

const old = "00000000-0000-4000-8000-000000000001";
const current = "00000000-0000-4000-8000-000000000002";
afterEach(() => vi.resetAllMocks());

it("returns the original session capability for deferred deletion on database failure", async () => {
  repos.find.mockRejectedValue(new Error("database unavailable"));
  repos.remove.mockRejectedValue(new Error("database unavailable"));
  const res = await DELETE(
    new Request("http://localhost/api/session", {
      method: "DELETE",
      headers: { cookie: `sid=${old}` },
    }),
  );
  expect(res.status).toBe(503);
  expect(res.headers.get("X-Session-Delete-Token")).toBe(old);
});

it("retries the original deletion without deleting or clearing a later session", async () => {
  repos.remove.mockResolvedValue(undefined);
  const res = await DELETE(
    new Request("http://localhost/api/session", {
      method: "DELETE",
      headers: { cookie: `sid=${current}`, "X-Session-Delete-Token": old },
    }),
  );
  expect(res.status).toBe(204);
  expect(repos.remove).toHaveBeenCalledWith(old);
  expect(res.headers.get("set-cookie")).toBeNull();
});

it("rejects malformed deletion capabilities", async () => {
  const res = await DELETE(
    new Request("http://localhost/api/session", {
      method: "DELETE",
      headers: { "X-Session-Delete-Token": "invalid" },
    }),
  );
  expect(res.status).toBe(400);
  expect(repos.remove).not.toHaveBeenCalled();
});

it("can finish an original deletion when its cookie no longer exists", async () => {
  repos.remove.mockResolvedValue(undefined);
  const res = await DELETE(
    new Request("http://localhost/api/session", {
      method: "DELETE",
      headers: { "X-Session-Delete-Token": old },
    }),
  );
  expect(res.status).toBe(204);
  expect(repos.remove).toHaveBeenCalledWith(old);
  expect(res.headers.get("set-cookie")).toBeNull();
});

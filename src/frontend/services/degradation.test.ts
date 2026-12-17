import { afterEach, expect, it, vi } from "vitest";
import {
  DELETE_QUEUE_KEY,
  deleteServerSession,
  getPendingDeletions,
  rememberServerSession,
  retryPendingDeletions,
} from "./degradation";

const id = "00000000-0000-4000-8000-000000000001";
afterEach(() => {
  vi.unstubAllGlobals();
  sessionStorage.clear();
});

it("binds the first deletion to this tab even if another tab replaced the shared cookie", async () => {
  rememberServerSession(id);
  const fetcher = vi
    .fn()
    .mockResolvedValue(new Response(null, { status: 204 }));
  vi.stubGlobal("fetch", fetcher);
  await deleteServerSession();
  expect(fetcher.mock.calls[0]?.[1].headers).toEqual({
    "X-Session-Delete-Token": id,
  });
});

it("queues only the original deletion capability and retries it without replaying answers", async () => {
  const fetcher = vi
    .fn()
    .mockResolvedValueOnce(
      new Response("{}", {
        status: 503,
        headers: { "X-Session-Delete-Token": id },
      }),
    )
    .mockResolvedValueOnce(new Response(null, { status: 204 }));
  vi.stubGlobal("fetch", fetcher);
  await deleteServerSession();
  expect(getPendingDeletions()).toEqual([id]);
  expect(await retryPendingDeletions()).toBe(true);
  expect(fetcher.mock.calls[1]?.[1]).toMatchObject({
    method: "DELETE",
    headers: { "X-Session-Delete-Token": id },
  });
  expect(getPendingDeletions()).toEqual([]);
});

it("keeps a pending deletion when retry fails and rejects corrupt queue values", async () => {
  sessionStorage.setItem(DELETE_QUEUE_KEY, JSON.stringify([id]));
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
  expect(await retryPendingDeletions()).toBe(false);
  expect(getPendingDeletions()).toEqual([id]);
  sessionStorage.setItem(DELETE_QUEUE_KEY, JSON.stringify(["not-a-session"]));
  expect(getPendingDeletions()).toEqual([]);
});

it("does not guess which session to delete when offline without a capability", async () => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
  await expect(deleteServerSession()).rejects.toThrow();
  expect(getPendingDeletions()).toEqual([]);
});

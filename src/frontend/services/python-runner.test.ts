import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { runPython } from "./python-runner";

class MockWorker {
  static current: MockWorker;
  onmessage?: (event: { data: Record<string, unknown> }) => void;
  onerror?: (event: { preventDefault: () => void }) => void;
  postMessage = vi.fn();
  terminate = vi.fn();
  constructor() {
    MockWorker.current = this;
  }
  send(data: Record<string, unknown>) {
    this.onmessage?.({ data });
  }
}
beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal("Worker", MockWorker);
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});
it("waits for Python then returns actual output and terminates the worker", async () => {
  const pending = runPython(
    "print(4)",
    "print(5)",
    new AbortController().signal,
  );
  const worker = MockWorker.current;
  expect(worker.postMessage).not.toHaveBeenCalled();
  worker.send({ type: "ready" });
  expect(worker.postMessage).toHaveBeenCalledWith({
    source: "print(4)",
    reference: "print(5)",
  });
  worker.send({
    type: "result",
    stdout: "4\n",
    stderr: "",
    expected: "5\n",
    failed: false,
  });
  expect(await pending).toMatchObject({ stdout: "4\n", expected: "5\n" });
  expect(worker.terminate).toHaveBeenCalledOnce();
});
it("stops a stalled runtime load without recording an answer", async () => {
  const pending = runPython("", "", new AbortController().signal);
  const assertion = expect(pending).rejects.toThrow("loadTimeout");
  vi.advanceTimersByTime(60000);
  await assertion;
  expect(MockWorker.current.terminate).toHaveBeenCalledOnce();
});
it("terminates long-running code after the load has finished", async () => {
  const pending = runPython(
    "while True: pass",
    "print(5)",
    new AbortController().signal,
  );
  const assertion = expect(pending).rejects.toThrow("executionTimeout");
  MockWorker.current.send({ type: "ready" });
  vi.advanceTimersByTime(5000);
  await assertion;
  expect(MockWorker.current.terminate).toHaveBeenCalledOnce();
});
it("cancels navigation in flight and releases the worker", async () => {
  const controller = new AbortController();
  const pending = runPython("", "", controller.signal);
  const assertion = expect(pending).rejects.toThrow("cancelled");
  controller.abort();
  await assertion;
  expect(MockWorker.current.terminate).toHaveBeenCalledOnce();
  expect(vi.getTimerCount()).toBe(0);
});
it("reports a CDN/worker error as unavailable", async () => {
  const pending = runPython("", "", new AbortController().signal);
  const assertion = expect(pending).rejects.toThrow("unavailable");
  MockWorker.current.onerror?.({ preventDefault: vi.fn() });
  await assertion;
  expect(MockWorker.current.terminate).toHaveBeenCalledOnce();
});

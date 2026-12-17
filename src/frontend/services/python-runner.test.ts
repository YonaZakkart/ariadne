import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { runPython } from "./python-runner";

class Port {
  onmessage?: (event: { data: unknown }) => void;
  postMessage = vi.fn();
  close = vi.fn();
}
class Channel {
  static current: Channel;
  port1 = new Port();
  port2 = new Port();
  constructor() {
    Channel.current = this;
  }
}
beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal("MessageChannel", Channel);
  vi.stubGlobal(
    "fetch",
    vi
      .fn()
      .mockResolvedValue({ ok: true, text: async () => "// static worker" }),
  );
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  document.querySelectorAll("iframe").forEach((f) => {
    f.remove();
  });
});
function send(data: unknown) {
  Channel.current.port1.onmessage?.({ data });
}
it("isolates code in an opaque-origin frame and sends it only over a private port", async () => {
  const pending = runPython(
    "print(4)",
    "print(5)",
    new AbortController().signal,
  );
  await vi.advanceTimersByTimeAsync(0);
  const frame = document.querySelector("iframe");
  expect(frame?.getAttribute("sandbox")).toBe("allow-scripts");
  expect(frame?.srcdoc).toContain("default-src 'none'");
  expect(frame?.srcdoc).not.toContain("print(4)");
  send({ type: "ready" });
  expect(Channel.current.port1.postMessage).toHaveBeenCalledWith({
    source: "print(4)",
    reference: "print(5)",
  });
  send({
    type: "result",
    stdout: "4\n",
    stderr: "",
    expected: "5\n",
    failed: false,
    meetsTask: false,
  });
  expect(await pending).toMatchObject({ stdout: "4\n", meetsTask: false });
  expect(document.querySelector("iframe")).toBeNull();
  expect(Channel.current.port1.close).toHaveBeenCalledOnce();
});
it.each([
  [false, "loadTimeout", 60000],
  [true, "executionTimeout", 5000],
] as const)("bounds loading/execution (%s)", async (ready, error, time) => {
  const pending = runPython("", "", new AbortController().signal);
  const assertion = expect(pending).rejects.toThrow(error);
  if (ready) send({ type: "ready" });
  await vi.advanceTimersByTimeAsync(time);
  await assertion;
  expect(document.querySelector("iframe")).toBeNull();
});
it("cancels in flight and removes the frame and ports", async () => {
  const controller = new AbortController();
  const pending = runPython("", "", controller.signal);
  const assertion = expect(pending).rejects.toThrow("cancelled");
  controller.abort();
  await assertion;
  expect(vi.getTimerCount()).toBe(0);
  expect(Channel.current.port1.close).toHaveBeenCalledOnce();
});
it.each([
  { type: "restricted" },
  { type: "result", stdout: "forged" },
])("rejects restricted code and malformed worker output", async (data) => {
  const pending = runPython("", "", new AbortController().signal);
  const assertion = expect(pending).rejects.toThrow(
    data.type === "restricted" ? "restricted" : "unavailable",
  );
  send(data);
  await assertion;
});

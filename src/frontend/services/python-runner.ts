import { z } from "zod";
import { PYTHON_SANDBOX } from "./python-sandbox";

const resultSchema = z.object({
  type: z.literal("result"),
  stdout: z.string().max(8192),
  stderr: z.string().max(8192),
  expected: z.string().max(8192),
  failed: z.boolean(),
  meetsTask: z.boolean().optional(),
});
export interface PythonResult {
  stdout: string;
  stderr: string;
  expected: string;
  failed: boolean;
  meetsTask?: boolean;
}
export function runPython(
  source: string,
  reference: string,
  signal: AbortSignal,
): Promise<PythonResult> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new Error("cancelled"));
      return;
    }
    if (source.length > 10000 || reference.length > 10000) {
      reject(new Error("restricted"));
      return;
    }
    const frame = document.createElement("iframe");
    frame.setAttribute("sandbox", "allow-scripts");
    frame.hidden = true;
    frame.title = "Python sandbox";
    const channel = new MessageChannel();
    const loading = new AbortController();
    let finished = false;
    let timer: ReturnType<typeof setTimeout>;
    function finish(result?: PythonResult, error = "unavailable") {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      loading.abort();
      signal.removeEventListener("abort", cancel);
      channel.port1.close();
      channel.port2.close();
      // Removing the owning frame destroys its dedicated worker too.
      frame.remove();
      if (result) resolve(result);
      else reject(new Error(error));
    }
    function cancel() {
      finish(undefined, "cancelled");
    }
    signal.addEventListener("abort", cancel, { once: true });
    timer = setTimeout(() => finish(undefined, "loadTimeout"), 60000);
    channel.port1.onmessage = ({ data }) => {
      if (finished) return;
      if (data?.type === "ready") {
        clearTimeout(timer);
        timer = setTimeout(() => finish(undefined, "executionTimeout"), 5000);
        channel.port1.postMessage({ source, reference });
      } else if (data?.type === "restricted") finish(undefined, "restricted");
      else {
        const result = resultSchema.safeParse(data);
        if (result.success) finish(result.data);
        else finish();
      }
    };
    frame.onerror = () => finish();
    // Load only our static worker code, never a URL supplied by the learner.
    void fetch("/python-worker.mjs", { signal: loading.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("unavailable");
        const workerSource = await response.text();
        if (finished) return;
        frame.onload = () => {
          frame.contentWindow?.postMessage({ workerSource }, "*", [
            channel.port2,
          ]);
        };
        frame.srcdoc = PYTHON_SANDBOX;
        document.body.append(frame);
      })
      .catch(() => finish());
  });
}

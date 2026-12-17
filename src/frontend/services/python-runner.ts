export interface PythonResult {
  stdout: string;
  stderr: string;
  expected: string;
  failed: boolean;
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
    const worker = new Worker("/python-worker.mjs", { type: "module" });
    let timer: ReturnType<typeof setTimeout>;
    function finish(result?: PythonResult, error?: string) {
      clearTimeout(timer);
      signal.removeEventListener("abort", cancel);
      worker.terminate();
      if (result) resolve(result);
      else reject(new Error(error ?? "unavailable"));
    }
    function cancel() {
      finish(undefined, "cancelled");
    }
    signal.addEventListener("abort", cancel, { once: true });
    timer = setTimeout(() => finish(undefined, "loadTimeout"), 60000);
    worker.onerror = (event) => {
      event.preventDefault();
      finish(undefined, "unavailable");
    };
    worker.onmessage = ({ data }) => {
      if (data.type === "ready") {
        clearTimeout(timer);
        timer = setTimeout(() => finish(undefined, "executionTimeout"), 5000);
        worker.postMessage({ source, reference });
      } else if (data.type === "result") finish(data);
      else finish(undefined, "unavailable");
    };
  });
}

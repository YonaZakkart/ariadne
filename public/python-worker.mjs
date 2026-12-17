// Pinned runtime; only loaded when the learner chooses Run Code.
import { loadPyodide } from "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pyodide.mjs";

const python = await loadPyodide();
python.setStdin({ error: true });
self.postMessage({ type: "ready" });
self.onmessage = async ({ data }) => {
  let output = "";
  let stderr = "";
  let outputLimit = false;
  const capture = (text) => {
    if (output.length + text.length + 1 > 8192) {
      outputLimit = true;
      throw new Error("Output limit exceeded (8192 characters)");
    }
    output += `${text}\n`;
  };
  python.setStdout({ batched: capture });
  python.setStderr({
    batched: (text) => {
      stderr = `${stderr}${text}\n`.slice(-8192);
    },
  });
  async function execute(source) {
    const globals = python.toPy({ __name__: "__main__" });
    try {
      const result = await python.runPythonAsync(source, {
        globals,
        filename: "main.py",
      });
      result?.destroy?.();
    } finally {
      try {
        python.runPython("import sys; sys.stdout.flush(); sys.stderr.flush()");
      } finally {
        globals.destroy();
      }
    }
  }
  try {
    await execute(data.reference);
    const expected = output;
    output = "";
    stderr = "";
    outputLimit = false;
    try {
      await execute(data.source);
      self.postMessage({
        type: "result",
        stdout: output,
        stderr,
        expected,
        failed: false,
      });
    } catch (error) {
      const message = String(error.message);
      const location = message.indexOf('  File "main.py"');
      const detail =
        location >= 0
          ? `Traceback (most recent call last):\n${message.slice(location)}`
          : message;
      self.postMessage({
        type: "result",
        stdout: output,
        stderr: outputLimit
          ? "Output limit exceeded (8192 characters)"
          : `${stderr}${detail}`.slice(-8192),
        expected,
        failed: true,
      });
    }
  } catch {
    self.postMessage({ type: "unavailable" });
  }
};

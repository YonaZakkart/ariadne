/** Static bootstrap only; learner text is sent as data over a private port.
 * Omit allow-same-origin so neither the frame nor its worker can access Ariadne.
 * CDN access is only for the pinned Python runtime; no app/network capabilities
 * are exposed by the closed AST language in python-worker.mjs.
 */
export const PYTHON_SANDBOX = `<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval' blob: https://cdn.jsdelivr.net; worker-src blob:; connect-src https://cdn.jsdelivr.net; base-uri 'none'; form-action 'none';">
<script>
addEventListener('message', function initialize(event) {
  if (event.source !== parent || !event.ports[0]) return;
  removeEventListener('message', initialize);
  const port = event.ports[0];
  const url = URL.createObjectURL(new Blob([event.data.workerSource], { type: 'text/javascript' }));
  const worker = new Worker(url);
  worker.onmessage = event => port.postMessage(event.data);
  worker.onerror = () => port.postMessage({ type: 'unavailable' });
  port.onmessage = event => worker.postMessage(event.data);
  port.start();
  URL.revokeObjectURL(url);
});
</script>`;

let pyodide = null;
let loadingPromise = null;
const RESULT_MARKER = "__CODEK_RESULTS__";

function postStatus(status) {
  self.postMessage({ type: "status", status });
}

async function ensurePyodide() {
  if (pyodide) return pyodide;
  if (!loadingPromise) {
    postStatus("loading");
    const basePath = self.location.pathname.replace(/\/pyodide-worker\.js$/, "");
    const indexURL = `${basePath}/pyodide/`;

    loadingPromise = new Promise((resolve, reject) => {
      try {
        importScripts(`${indexURL}pyodide.js`);
        resolve();
      } catch (error) {
        reject(error);
      }
    })
      .then(() => self.loadPyodide({ indexURL }))
      .then((instance) => {
        pyodide = instance;
        postStatus("ready");
        return instance;
      })
      .catch((error) => {
        loadingPromise = null;
        throw error;
      });
  }
  return loadingPromise;
}

self.onmessage = async (event) => {
  const message = event.data;
  if (!message || message.type !== "run") return;

  const { runId, code, testCode } = message;

  try {
    const runtime = await ensurePyodide();
    const stdout = [];
    const stderr = [];
    let executionError = null;

    runtime.setStdout({ batched: (line) => stdout.push(line) });
    runtime.setStderr({ batched: (line) => stderr.push(line) });

    const globals = runtime.toPy({});
    try {
      await runtime.runPythonAsync(code, { globals });
      if (testCode) {
        await runtime.runPythonAsync(testCode, { globals });
      }
    } catch (error) {
      executionError = error instanceof Error ? error.message : String(error);
    } finally {
      globals.destroy();
    }

    const outputLines = stdout.join("\n").split("\n");
    const markerIndex = outputLines.findIndex((line) => line.startsWith(RESULT_MARKER));
    let results = null;

    if (markerIndex >= 0) {
      const payload = outputLines[markerIndex].slice(RESULT_MARKER.length);
      try {
        results = JSON.parse(payload);
      } catch {
        results = null;
      }
      outputLines.splice(markerIndex, 1);
    }

    self.postMessage({
      type: "result",
      runId,
      output: outputLines.join("\n").trim(),
      stderr: stderr.join("\n").trim(),
      error: executionError,
      results,
    });
  } catch (error) {
    self.postMessage({
      type: "result",
      runId,
      output: "",
      stderr: "",
      error: error instanceof Error ? error.message : String(error),
      results: null,
    });
  }
};
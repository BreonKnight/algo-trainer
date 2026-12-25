import { loadPyodide, type PyodideInterface } from "pyodide";

import { buildPythonHarness, parsePythonRun } from "@/components/features/interview/grader/python";
import type { Language, RunOutcome } from "@/components/features/interview/grader/types";
import { runTypeScript } from "@/components/features/interview/grader/typescript";

export interface GradeRequest {
  id: number;
  language: Language;
  code: string;
  functionName: string;
  tests: { args: unknown[] }[];
}

export type GraderMessage =
  | { id: number; type: "started" }
  | { id: number; type: "done"; outcome: RunOutcome };

const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/";
let pyodide: Promise<PyodideInterface> | undefined;
const python = () => (pyodide ??= loadPyodide({ indexURL: PYODIDE_URL }));

const post = (message: GraderMessage) => self.postMessage(message);

self.onmessage = async (event: MessageEvent<GradeRequest | { type: "warmUp" }>) => {
  const request = event.data;
  if ("type" in request) {
    void python();
    return;
  }

  try {
    if (request.language === "python") {
      const runtime = await python();
      post({ id: request.id, type: "started" });
      await runtime.runPythonAsync(
        buildPythonHarness(request.code, request.functionName, request.tests)
      );
      post({
        id: request.id,
        type: "done",
        outcome: parsePythonRun(runtime.globals.get("__algo_result")),
      });
    } else {
      post({ id: request.id, type: "started" });
      post({
        id: request.id,
        type: "done",
        outcome: runTypeScript(request.code, request.functionName, request.tests),
      });
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    post({ id: request.id, type: "done", outcome: { cases: [], logs: [], error: message } });
  }
};

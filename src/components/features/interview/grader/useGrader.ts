import { useCallback, useEffect, useRef } from "react";

import type {
  GraderMessage,
  GradeRequest,
} from "@/components/features/interview/grader/grader.worker";
import type { Language, RunOutcome } from "@/components/features/interview/grader/types";

const TIME_LIMIT_MS = 5000;

const createWorker = () =>
  new Worker(new URL("./grader.worker.ts", import.meta.url), { type: "module" });

export const useGrader = () => {
  const workerRef = useRef<Worker | null>(null);
  const nextId = useRef(0);

  const worker = useCallback(() => (workerRef.current ??= createWorker()), []);

  useEffect(
    () => () => {
      workerRef.current?.terminate();
      workerRef.current = null;
    },
    []
  );

  const warmUp = useCallback(() => worker().postMessage({ type: "warmUp" }), [worker]);

  const run = useCallback(
    (language: Language, code: string, functionName: string, tests: { args: unknown[] }[]) =>
      new Promise<RunOutcome>((resolve) => {
        const current = worker();
        const id = ++nextId.current;
        let timer: ReturnType<typeof setTimeout> | undefined;

        const finish = (outcome: RunOutcome) => {
          clearTimeout(timer);
          current.removeEventListener("message", listen);
          current.removeEventListener("error", crash);
          resolve(outcome);
        };

        const crash = (event: ErrorEvent) => {
          current.terminate();
          workerRef.current = null;
          finish({
            cases: [],
            logs: [],
            error: event.message || "The code runner stopped unexpectedly.",
          });
        };

        const listen = (event: MessageEvent<GraderMessage>) => {
          if (event.data.id !== id) return;
          if (event.data.type === "started") {
            timer = setTimeout(() => {
              current.terminate();
              workerRef.current = null;
              finish({
                cases: [],
                logs: [],
                error: `Stopped after ${TIME_LIMIT_MS / 1000} seconds. Check for an infinite loop.`,
              });
            }, TIME_LIMIT_MS);
          } else {
            finish(event.data.outcome);
          }
        };

        current.addEventListener("message", listen);
        current.addEventListener("error", crash);
        const request: GradeRequest = { id, language, code, functionName, tests };
        current.postMessage(request);
      }),
    [worker]
  );

  return { run, warmUp };
};

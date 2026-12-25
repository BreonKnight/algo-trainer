import { transform } from "sucrase";

import type { RunOutcome } from "@/components/features/interview/grader/types";

const describeError = (error: unknown) =>
  error instanceof Error ? `${error.name}: ${error.message}` : String(error);

const format = (value: unknown) => (typeof value === "string" ? value : JSON.stringify(value));

export const runTypeScript = (
  code: string,
  functionName: string,
  tests: { args: unknown[] }[]
): RunOutcome => {
  const logs: string[] = [];
  const capture = (...parts: unknown[]) => logs.push(parts.map(format).join(" "));
  const sandboxConsole = { log: capture, info: capture, warn: capture, error: capture };

  let solution: unknown;
  try {
    const { code: js } = transform(code, { transforms: ["typescript", "imports"] });
    const load = new Function(
      "console",
      "module",
      "exports",
      `${js}\n;return typeof ${functionName} === "function" ? ${functionName} : exports.${functionName};`
    );
    const module = { exports: {} as Record<string, unknown> };
    solution = load(sandboxConsole, module, module.exports);
  } catch (error) {
    return { cases: [], logs, error: describeError(error) };
  }

  if (typeof solution !== "function") {
    return { cases: [], logs, error: `Define a function named ${functionName}.` };
  }

  const cases = tests.map((test) => {
    const started = performance.now();
    try {
      const value = solution(...structuredClone(test.args));
      const normalized = value === undefined ? undefined : JSON.parse(JSON.stringify(value));
      return { status: "ok" as const, value: normalized, ms: performance.now() - started };
    } catch (error) {
      return {
        status: "error" as const,
        error: describeError(error),
        ms: performance.now() - started,
      };
    }
  });

  return { cases, logs };
};

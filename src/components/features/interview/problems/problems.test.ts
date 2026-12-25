import { execFileSync } from "node:child_process";

import { describe, expect, it } from "vitest";

import { patterns } from "@/components/features/algorithm-trainer/patterns";
import { matches } from "@/components/features/interview/grader/compare";
import { buildPythonHarness, parsePythonRun } from "@/components/features/interview/grader/python";
import { runTypeScript } from "@/components/features/interview/grader/typescript";
import { findProblem, problems } from "@/components/features/interview/problems";

const hasPython = (() => {
  try {
    execFileSync("python3", ["--version"]);
    return true;
  } catch {
    return false;
  }
})();

describe("problems", () => {
  it("have unique ids", () => {
    const ids = problems.map((problem) => problem.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(problems.map((problem) => [problem.id, problem] as const))(
    "%s has visible and hidden cases and links to a known pattern",
    (_, problem) => {
      expect(problem.tests.filter((test) => !test.hidden).length).toBeGreaterThanOrEqual(2);
      expect(problem.tests.filter((test) => test.hidden).length).toBeGreaterThanOrEqual(2);
      expect(Object.keys(patterns)).toContain(problem.pattern);
    }
  );

  it.each(problems.map((problem) => [problem.id, problem] as const))(
    "%s TypeScript starter defines the function and the solution passes every case",
    (_, problem) => {
      const starter = runTypeScript(
        problem.starter.typescript,
        problem.functionName.typescript,
        []
      );
      expect(starter.error).toBeUndefined();

      const run = runTypeScript(
        problem.solution.typescript,
        problem.functionName.typescript,
        problem.tests
      );
      expect(run.error).toBeUndefined();
      run.cases.forEach((outcome, index) => {
        const test = problem.tests[index];
        expect(outcome.error, `case ${index}`).toBeUndefined();
        expect(
          matches(outcome.value, test.expected, problem.comparison ?? "exact"),
          `case ${index}: got ${JSON.stringify(outcome.value)}`
        ).toBe(true);
      });
    }
  );

  it.skipIf(!hasPython).each(problems.map((problem) => [problem.id, problem] as const))(
    "%s Python starter defines the function and the solution passes every case",
    (_, problem) => {
      const runPython = (code: string, tests: typeof problem.tests) => {
        const source = `${buildPythonHarness(code, problem.functionName.python, tests)}\nprint(__algo_result)`;
        const output = execFileSync("python3", ["-c", source], { encoding: "utf8" });
        return parsePythonRun(output.trim().split("\n").pop()!);
      };

      expect(runPython(problem.starter.python, []).error).toBeUndefined();

      const run = runPython(problem.solution.python, problem.tests);
      expect(run.error).toBeUndefined();
      run.cases.forEach((outcome, index) => {
        const test = problem.tests[index];
        expect(outcome.error, `case ${index}`).toBeUndefined();
        expect(
          matches(outcome.value, test.expected, problem.comparison ?? "exact"),
          `case ${index}: got ${JSON.stringify(outcome.value)}`
        ).toBe(true);
      });
    }
  );

  it("give a hint that names a technique, not the problem itself", () => {
    for (const problem of problems) {
      expect(problem.pattern.toLowerCase(), problem.id).not.toBe(problem.title.toLowerCase());
      const hint = patterns[problem.pattern as keyof typeof patterns]?.description ?? "";
      expect(hint.toLowerCase(), problem.id).not.toContain("brute force");
    }
  });

  it("never point the coin problem's hint back at the problem's own name", () => {
    expect(findProblem("coin-change")?.pattern).toBe("Dynamic Programming");
  });

  it("only test an empty string in word break if the prompt allows zero words", () => {
    const wordBreak = findProblem("word-break")!;
    const testsEmpty = wordBreak.tests.some((test) => test.args[0] === "");
    expect(testsEmpty && wordBreak.prompt.includes("one or more")).toBe(false);
  });

  it("state every rule the visible examples rely on", () => {
    expect(findProblem("prefix-count")?.prompt).toContain("An empty prefix matches every word.");
    expect(findProblem("valid-brackets")?.prompt).toContain("An empty string is balanced.");
  });
});

import { matches } from "@/components/features/interview/grader/compare";
import type { Comparison, RunOutcome } from "@/components/features/interview/grader/types";
import type { TestCase } from "@/components/features/interview/problems";

export interface GradedCase {
  index: number;
  hidden: boolean;
  args: unknown[];
  expected: unknown;
  actual?: unknown;
  error?: string;
  passed: boolean;
  ms: number;
}

export interface GradedRun {
  kind: "examples" | "submit";
  cases: GradedCase[];
  logs: string[];
  error?: string;
  allPassed: boolean;
}

export const grade = (
  kind: GradedRun["kind"],
  tests: TestCase[],
  comparison: Comparison,
  outcome: RunOutcome
): GradedRun => {
  const cases = outcome.cases.map((result, index) => {
    const test = tests[index];
    return {
      index,
      hidden: Boolean(test.hidden),
      args: test.args,
      expected: test.expected,
      actual: result.value,
      error: result.error,
      passed: result.status === "ok" && matches(result.value, test.expected, comparison),
      ms: result.ms,
    };
  });

  return {
    kind,
    cases,
    logs: outcome.logs,
    error: outcome.error,
    allPassed: !outcome.error && cases.length === tests.length && cases.every((c) => c.passed),
  };
};

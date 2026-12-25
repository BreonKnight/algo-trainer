import { execFileSync } from "node:child_process";

import { describe, expect, it } from "vitest";

import { buildPythonHarness, parsePythonRun } from "@/components/features/interview/grader/python";

const python = (() => {
  try {
    execFileSync("python3", ["--version"]);
    return "python3";
  } catch {
    return null;
  }
})();

const runLocally = (code: string, functionName: string, tests: { args: unknown[] }[]) => {
  const source = `${buildPythonHarness(code, functionName, tests)}\nprint(__algo_result)`;
  const output = execFileSync(python!, ["-c", source], { encoding: "utf8" });
  return parsePythonRun(output.trim().split("\n").pop()!);
};

const tests = [{ args: [[2, 7, 11, 15], 9] }, { args: [[3, 3], 6] }];

describe.skipIf(!python)("buildPythonHarness", () => {
  it("runs the function against each case", () => {
    const code = `
def pair_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        if target - n in seen:
            return [seen[target - n], i]
        seen[n] = i
`;
    const run = runLocally(code, "pair_sum", tests);

    expect(run.error).toBeUndefined();
    expect(run.cases.map((c) => c.value)).toEqual([
      [0, 1],
      [0, 1],
    ]);
  });

  it("turns tuples into lists and None into null", () => {
    const run = runLocally("def f(*a):\n    return (1, None)", "f", tests.slice(0, 1));

    expect(run.cases[0].value).toEqual([1, null]);
  });

  it("copies arguments for each case", () => {
    const run = runLocally("def f(nums, t):\n    nums.append(1)\n    return len(nums)", "f", tests);

    expect(run.cases.map((c) => c.value)).toEqual([5, 3]);
  });

  it("reports an error thrown by one case and keeps going", () => {
    const code =
      "def f(nums, t):\n    if len(nums) == 4:\n        raise ValueError('boom')\n    return 1";
    const run = runLocally(code, "f", tests);

    expect(run.cases[0]).toMatchObject({ status: "error", error: "ValueError: boom" });
    expect(run.cases[1]).toMatchObject({ status: "ok", value: 1 });
  });

  it("reports a syntax error once for the whole run", () => {
    const run = runLocally("def f(:\n    pass", "f", tests);

    expect(run.error).toMatch(/SyntaxError/);
    expect(run.cases).toEqual([]);
  });

  it("explains when the expected function is missing", () => {
    const run = runLocally("def other():\n    pass", "pair_sum", tests);

    expect(run.error).toBe("Define a function named pair_sum.");
  });

  it("captures printed output and keeps quotes and backslashes in the code intact", () => {
    const run = runLocally(
      'def f(*a):\n    print("a\\\\b \\"q\\"")\n    return 0',
      "f",
      tests.slice(0, 1)
    );

    expect(run.logs).toEqual(['a\\b "q"']);
  });
});

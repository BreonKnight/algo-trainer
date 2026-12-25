import { describe, expect, it } from "vitest";

import { runTypeScript } from "@/components/features/interview/grader/typescript";

const tests = [
  { args: [[2, 7, 11, 15], 9], expected: [0, 1] },
  { args: [[3, 3], 6], expected: [0, 1] },
];

describe("runTypeScript", () => {
  it("runs a typed function against each case", () => {
    const code = `
      function pairSum(nums: number[], target: number): number[] {
        const seen = new Map<number, number>();
        for (let i = 0; i < nums.length; i++) {
          const j = seen.get(target - nums[i]);
          if (j !== undefined) return [j, i];
          seen.set(nums[i], i);
        }
        return [];
      }
    `;
    const run = runTypeScript(code, "pairSum", tests);

    expect(run.error).toBeUndefined();
    expect(run.cases.map((c) => c.status)).toEqual(["ok", "ok"]);
    expect(run.cases.map((c) => c.value)).toEqual([
      [0, 1],
      [0, 1],
    ]);
  });

  it("accepts arrow functions and exported functions", () => {
    const arrow = runTypeScript(
      "const pairSum = (a: number[], t: number) => [0, 1];",
      "pairSum",
      tests
    );
    const exported = runTypeScript(
      "export function pairSum() { return [0, 1]; }",
      "pairSum",
      tests
    );

    expect(arrow.cases[0].value).toEqual([0, 1]);
    expect(exported.cases[0].value).toEqual([0, 1]);
  });

  it("does not let one case change the arguments of the next", () => {
    const code = "function pairSum(nums: number[]) { nums.push(99); return nums.length; }";
    const run = runTypeScript(code, "pairSum", tests);

    expect(run.cases.map((c) => c.value)).toEqual([5, 3]);
  });

  it("reports an error thrown by one case and keeps going", () => {
    const code = `function pairSum(nums: number[]) {
      if (nums.length === 4) throw new Error("boom");
      return [0, 1];
    }`;
    const run = runTypeScript(code, "pairSum", tests);

    expect(run.cases[0]).toMatchObject({ status: "error", error: "Error: boom" });
    expect(run.cases[1]).toMatchObject({ status: "ok", value: [0, 1] });
  });

  it("reports a syntax error once for the whole run", () => {
    const run = runTypeScript("function pairSum( {", "pairSum", tests);

    expect(run.error).toMatch(/./);
    expect(run.cases).toEqual([]);
  });

  it("explains when the expected function is missing", () => {
    const run = runTypeScript("function other() {}", "pairSum", tests);

    expect(run.error).toBe("Define a function named pairSum.");
  });

  it("captures console output", () => {
    const run = runTypeScript(
      "function pairSum() { console.log('hi', [1]); return 1; }",
      "pairSum",
      tests.slice(0, 1)
    );

    expect(run.logs).toEqual(["hi [1]"]);
  });
});

describe("runTypeScript top level errors", () => {
  it("reports a reference error in top level code", () => {
    const run = runTypeScript("const x = missing; function pairSum() {}", "pairSum", tests);

    expect(run.error).toMatch(/ReferenceError/);
  });
});

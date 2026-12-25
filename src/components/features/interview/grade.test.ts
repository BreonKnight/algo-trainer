import { describe, expect, it } from "vitest";

import { grade } from "@/components/features/interview/grade";

const tests = [
  { args: [1], expected: 2 },
  { args: [2], expected: 4, hidden: true },
];

describe("grade", () => {
  it("pairs each outcome with its test and marks it passed or failed", () => {
    const run = grade("submit", tests, "exact", {
      cases: [
        { status: "ok", value: 2, ms: 1 },
        { status: "ok", value: 5, ms: 1 },
      ],
      logs: [],
    });

    expect(run.allPassed).toBe(false);
    expect(run.cases.map((c) => [c.passed, c.hidden, c.actual])).toEqual([
      [true, false, 2],
      [false, true, 5],
    ]);
  });

  it("fails a case that threw", () => {
    const run = grade("examples", tests.slice(0, 1), "exact", {
      cases: [{ status: "error", error: "Boom", ms: 1 }],
      logs: [],
    });

    expect(run.cases[0]).toMatchObject({ passed: false, error: "Boom" });
    expect(run.allPassed).toBe(false);
  });

  it("fails the whole run when the code did not load", () => {
    const run = grade("submit", tests, "exact", { cases: [], logs: [], error: "SyntaxError" });

    expect(run.allPassed).toBe(false);
    expect(run.error).toBe("SyntaxError");
  });
});

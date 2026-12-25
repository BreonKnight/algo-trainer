import { describe, expect, it } from "vitest";

import { formatArgs, formatClock, parameterNames } from "@/components/features/interview/format";

describe("formatClock", () => {
  it("shows minutes and seconds", () => {
    expect(formatClock(0)).toBe("0:00");
    expect(formatClock(65)).toBe("1:05");
    expect(formatClock(25 * 60)).toBe("25:00");
  });

  it("shows time over the limit with a plus sign", () => {
    expect(formatClock(-90)).toBe("+1:30");
  });
});

describe("formatArgs", () => {
  it("names each argument after the function's parameters", () => {
    expect(formatArgs([[2, 7], 9], ["nums", "target"])).toBe("nums = [2,7]\ntarget = 9");
  });

  it("falls back to numbered names when there are more values than names", () => {
    expect(formatArgs(["a", "b"], ["s"])).toBe('s = "a"\narg2 = "b"');
  });
});

describe("parameterNames", () => {
  it("reads parameter names from TypeScript and Python starters", () => {
    expect(parameterNames("function pairSum(nums: number[], target: number): number[] {")).toEqual([
      "nums",
      "target",
    ]);
    expect(parameterNames("def pair_sum(nums: list[int], target: int) -> list[int]:")).toEqual([
      "nums",
      "target",
    ]);
  });
});

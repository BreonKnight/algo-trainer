import { describe, expect, it } from "vitest";

import { matches } from "@/components/features/interview/grader/compare";

describe("matches", () => {
  it("compares values exactly by default", () => {
    expect(matches([0, 1], [0, 1], "exact")).toBe(true);
    expect(matches([1, 0], [0, 1], "exact")).toBe(false);
    expect(matches({ a: [1, { b: null }] }, { a: [1, { b: null }] }, "exact")).toBe(true);
    expect(matches(1, "1", "exact")).toBe(false);
  });

  it("ignores the order of the outer list when asked", () => {
    expect(matches([3, 1, 2], [1, 2, 3], "unordered")).toBe(true);
    expect(matches([1, 1, 2], [1, 2, 2], "unordered")).toBe(false);
    expect(matches([[2, 1]], [[1, 2]], "unordered")).toBe(false);
  });

  it("ignores order at every level of nested lists when asked", () => {
    expect(matches([["tan", "nat"], ["bat"]], [["bat"], ["nat", "tan"]], "unorderedNested")).toBe(
      true
    );
    expect(matches([[1, 2], [3]], [[1, 2, 3]], "unorderedNested")).toBe(false);
  });

  it("treats a missing value as not matching", () => {
    expect(matches(undefined, null, "exact")).toBe(false);
  });
});

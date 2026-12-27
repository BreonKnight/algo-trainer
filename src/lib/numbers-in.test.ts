import { describe, expect, it } from "vitest";

import { numbersIn, uncheckedNumbers } from "@/lib/numbers-in";

describe("numbersIn", () => {
  it("finds whole and decimal numbers once each", () => {
    expect(numbersIn("Pop A at 0, set B = 4 and C = 1.5, then B = 4 again")).toEqual([
      "0",
      "4",
      "1.5",
    ]);
  });

  it("ignores digits inside names like x2 or O(n2)", () => {
    expect(numbersIn("zone x2 and step2 cost 3")).toEqual(["3"]);
  });

  it("reports numbers the checks never mention", () => {
    expect(uncheckedNumbers("costs 3, then 8", "f(1) -> 3")).toEqual(["8"]);
  });
});

import { describe, expect, it } from "vitest";

import {
  EXAMPLE_RUNNER,
  python,
  runPython,
} from "@/components/features/algorithm-trainer/patterns/runners";
import { conceptChecks } from "@/components/features/CSMath/conceptChecks";
import { allConcepts } from "@/components/features/CSMath/concepts";
import { uncheckedNumbers } from "@/lib/numbers-in";

const MATH =
  "import math\nfrom fractions import Fraction\nfrom itertools import combinations, permutations, product\n";
const prose = (c: (typeof allConcepts)[number]) =>
  [c.example, c.monsterHunter.example, c.check.answer].join("\n");

describe("CS Math examples", () => {
  it("has checks for every concept and none for concepts that do not exist", () => {
    expect(allConcepts.map((c) => c.slug).filter((slug) => !conceptChecks[slug])).toEqual([]);
    const slugs = new Set(allConcepts.map((c) => c.slug));
    expect(Object.keys(conceptChecks).filter((slug) => !slugs.has(slug))).toEqual([]);
  });

  it("checks every number in the example, the Monster Hunter example and the answer", () => {
    const unchecked = allConcepts.flatMap((c) => {
      const missing = uncheckedNumbers(prose(c), conceptChecks[c.slug] ?? "");
      return missing.length ? [`${c.slug}: ${missing.join(", ")}`] : [];
    });
    expect(unchecked).toEqual([]);
  });

  it.skipIf(!python)(
    "states numbers that really work out",
    () => {
      const entries = allConcepts.map((c) => ({
        key: c.slug,
        implementation: MATH,
        example: conceptChecks[c.slug] ?? "",
      }));
      const { stderr, report } = runPython(EXAMPLE_RUNNER, entries);
      expect(stderr).toBe("");
      expect(report.fails).toEqual([]);
      expect(report.unchecked).toEqual([]);
    },
    150_000
  );
});

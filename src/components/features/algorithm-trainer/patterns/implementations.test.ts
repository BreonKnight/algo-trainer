import { describe, expect, it } from "vitest";

import { patterns } from "@/components/features/algorithm-trainer/patterns";
import CHECKS from "@/components/features/algorithm-trainer/patterns/pattern_checks.py?raw";
import {
  CHECK_RUNNER,
  python,
  runPython,
} from "@/components/features/algorithm-trainer/patterns/runners";

const entries = Object.entries(patterns as Record<string, { implementation: string }>).map(
  ([key, p]) => ({ key, implementation: p.implementation })
);

describe("trainer pattern answers", () => {
  it.skipIf(!python)(
    "run and give correct results",
    () => {
      const { stderr, report: raw } = runPython(CHECK_RUNNER, [CHECKS, entries]);
      expect(stderr).toBe("");
      const report = raw as {
        fails: string[];
        unchecked: string[];
        stale: string[];
      };
      expect(report.fails).toEqual([]);
      expect(report.unchecked).toEqual([]);
      expect(report.stale).toEqual([]);
    },
    150_000
  );
});

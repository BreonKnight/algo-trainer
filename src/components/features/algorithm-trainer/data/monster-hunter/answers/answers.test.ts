import { describe, expect, it } from "vitest";

import { monsterHunterAnswers } from "@/components/features/algorithm-trainer/data/monster-hunter/answers";
import { patterns } from "@/components/features/algorithm-trainer/patterns";
import reviews from "@/components/features/algorithm-trainer/patterns/pattern-reviews.json";
import CHECKS from "@/components/features/algorithm-trainer/patterns/pattern_checks.py?raw";
import {
  CHECK_RUNNER,
  EXAMPLE_RUNNER,
  python,
  runPython,
  themedStamp,
} from "@/components/features/algorithm-trainer/patterns/runners";

const real = patterns as Record<string, { implementation: string }>;
const themed = Object.entries(monsterHunterAnswers);

describe("Monster Hunter answers", () => {
  it("has a themed answer for every trainer page and none for pages that do not exist", () => {
    expect(Object.keys(real).filter((name) => !(name in monsterHunterAnswers))).toEqual([]);
    expect(themed.map(([name]) => name).filter((name) => !(name in real))).toEqual([]);
  });

  it("renames the page's functions instead of copying the answer", () => {
    const copies = themed.filter(
      ([name, answer]) =>
        answer?.implementation === real[name].implementation ||
        Object.entries(answer?.aliases ?? {}).every(([from, to]) => from === to)
    );
    expect(copies.map(([name]) => name)).toEqual([]);
  });

  it("writes code and examples without dashes", () => {
    const dashed = themed.filter(([, answer]) =>
      /[–—]/.test(`${answer?.implementation}${answer?.example}`)
    );
    expect(dashed.map(([name]) => name)).toEqual([]);
  });

  it("was reviewed against the page's current answer", () => {
    const stale = themed
      .filter(
        ([name, answer]) =>
          (reviews as Record<string, string>)[`${name} (Monster Hunter)`] !==
          themedStamp(real[name].implementation, answer?.implementation ?? "")
      )
      .map(([name]) => name);
    expect(
      stale,
      "Check these themed answers against the page's current code, then run: npm run patterns:approve -- <name>"
    ).toEqual([]);
  });

  it.skipIf(!python)(
    "passes the same checks as the page's own answer",
    () => {
      const entries = themed.map(([key, answer]) => ({
        key,
        implementation: answer?.implementation,
        aliases: answer?.aliases,
      }));
      const { stderr, report } = runPython(CHECK_RUNNER, [CHECKS, entries]);
      expect(stderr).toBe("");
      expect(report.fails).toEqual([]);
      expect(report.unchecked).toEqual([]);
    },
    150_000
  );

  it.skipIf(!python)(
    "states example results that the themed code really gives",
    () => {
      const entries = themed.map(([key, answer]) => ({
        key,
        implementation: answer?.implementation,
        example: answer?.example,
      }));
      const { stderr, report } = runPython(EXAMPLE_RUNNER, entries);
      expect(stderr).toBe("");
      expect(report.fails).toEqual([]);
      expect(report.unchecked).toEqual([]);
    },
    150_000
  );
});

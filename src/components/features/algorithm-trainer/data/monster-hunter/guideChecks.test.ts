import { describe, expect, it } from "vitest";

import { monsterHunterAnswers } from "@/components/features/algorithm-trainer/data/monster-hunter/answers";
import { guideChecks } from "@/components/features/algorithm-trainer/data/monster-hunter/guideChecks";
import { monsterHunterExplanations } from "@/components/features/algorithm-trainer/data/monster-hunter/monsterHunterExplanations";
import {
  EXAMPLE_RUNNER,
  python,
  runPython,
} from "@/components/features/algorithm-trainer/patterns/runners";
import { uncheckedNumbers } from "@/lib/numbers-in";

const guides = Object.entries(monsterHunterExplanations);

describe("Monster Hunter guide examples", () => {
  it("has checks for every guide and none for guides that do not exist", () => {
    expect(guides.map(([name]) => name).filter((name) => !guideChecks[name])).toEqual([]);
    expect(Object.keys(guideChecks).filter((name) => !(name in monsterHunterExplanations))).toEqual(
      []
    );
  });

  it("checks every number the walkthrough states", () => {
    const unchecked = guides.flatMap(([name, guide]) => {
      const missing = uncheckedNumbers(guide?.example ?? "", guideChecks[name] ?? "");
      return missing.length ? [`${name}: ${missing.join(", ")}`] : [];
    });
    expect(unchecked).toEqual([]);
  });

  it.skipIf(!python)(
    "states numbers that the themed answer really gives",
    () => {
      const entries = guides.map(([name]) => ({
        key: name,
        implementation:
          monsterHunterAnswers[name as keyof typeof monsterHunterAnswers]?.implementation,
        example: guideChecks[name] ?? "",
      }));
      const { stderr, report } = runPython(EXAMPLE_RUNNER, entries);
      expect(stderr).toBe("");
      expect(report.fails).toEqual([]);
      expect(report.unchecked).toEqual([]);
    },
    150_000
  );
});

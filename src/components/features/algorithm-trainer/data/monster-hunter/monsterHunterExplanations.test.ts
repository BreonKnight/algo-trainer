import { describe, expect, it } from "vitest";

import { monsterHunterExplanations } from "@/components/features/algorithm-trainer/data/monster-hunter/monsterHunterExplanations";
import { patterns } from "@/components/features/algorithm-trainer/patterns";

const patternNames = Object.keys(patterns);

describe("Monster Hunter guides", () => {
  it("has a guide for every trainer page", () => {
    const missing = patternNames.filter(
      (name) => !monsterHunterExplanations[name as keyof typeof monsterHunterExplanations]
    );
    expect(missing).toEqual([]);
  });

  it("has no guide for a page that does not exist", () => {
    const orphans = Object.keys(monsterHunterExplanations).filter(
      (name) => !patternNames.includes(name)
    );
    expect(orphans).toEqual([]);
  });

  it("gives every guide a title, description, example and at least three tips", () => {
    for (const [name, guide] of Object.entries(monsterHunterExplanations)) {
      expect(guide?.title.trim(), name).toBeTruthy();
      expect(guide?.description.trim(), name).toBeTruthy();
      expect(guide?.example.trim(), name).toBeTruthy();
      expect(guide?.tips.length, name).toBeGreaterThanOrEqual(3);
    }
  });
});

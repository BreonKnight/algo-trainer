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

  it("uses no dashes as punctuation", () => {
    const dashed = Object.entries(monsterHunterExplanations).filter(([, guide]) =>
      [guide?.title, guide?.description, guide?.example, ...(guide?.tips ?? [])].some((text) =>
        /[\u2013\u2014]| - /.test(text ?? "")
      )
    );
    expect(dashed.map(([name]) => name)).toEqual([]);
  });

  it("gives each page its own tips instead of shared filler", () => {
    const seen = new Map<string, string>();
    const repeated: string[] = [];
    for (const [name, guide] of Object.entries(monsterHunterExplanations)) {
      for (const tip of guide?.tips ?? []) {
        const key = tip.toLowerCase().trim();
        if (seen.has(key)) repeated.push(`${seen.get(key)} and ${name}: ${tip}`);
        else seen.set(key, name);
      }
    }
    expect(repeated).toEqual([]);
  });
});

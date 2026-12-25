import { describe, expect, it } from "vitest";

import { monsterHunterPatternsByCategory } from "@/components/features/algorithm-trainer/data/monster-hunter/monsterHunterPatternsCombined";
import { patterns } from "@/components/features/algorithm-trainer/patterns";

describe("trainer patterns", () => {
  it("gives every pattern in the trainer a plain description", () => {
    const missing = (Object.values(monsterHunterPatternsByCategory).flat() as string[]).filter(
      (name) => !(patterns as Record<string, { description?: string }>)[name]?.description?.trim()
    );
    expect(missing).toEqual([]);
  });
});

import { describe, expect, it } from "vitest";

import { monsterHunterPatternsByCategory } from "@/components/features/algorithm-trainer/data/monster-hunter/monsterHunterPatternsCombined";
import { patterns } from "@/components/features/algorithm-trainer/patterns";
import {
  RETIRED_PATTERNS,
  currentPatternName,
  currentPatternNames,
} from "@/components/features/algorithm-trainer/retired-patterns";

const picker = Object.values(monsterHunterPatternsByCategory).flat() as string[];

describe("retired trainer patterns", () => {
  it("sends each exact duplicate to the page it duplicated", () => {
    expect(RETIRED_PATTERNS).toEqual({
      "DFS Graph": "DFS",
      "Dynamic Programming Pattern": "Dynamic Programming",
      "Trie Operations": "Trie",
      "Binary Indexed Tree": "Fenwick Tree",
    });
    expect(currentPatternName("Trie Operations")).toBe("Trie");
    expect(currentPatternName("Sliding Window")).toBe("Sliding Window");
  });

  it("updates a saved list such as favorites, without repeats or removed names", () => {
    expect(currentPatternNames(["Trie Operations", "Trie", "Null Pattern", "BFS"])).toEqual([
      "Trie",
      "BFS",
    ]);
    expect(currentPatternNames("not a list")).toEqual([]);
  });

  it("keeps retired names and non algorithms out of the trainer", () => {
    for (const name of [...Object.keys(RETIRED_PATTERNS), "Null Pattern", "Test Data"]) {
      expect(picker, name).not.toContain(name);
      expect(Object.keys(patterns), name).not.toContain(name);
    }
  });

  it("only sends retired names to patterns the picker shows", () => {
    for (const replacement of Object.values(RETIRED_PATTERNS)) {
      expect(picker).toContain(replacement);
    }
  });

  it("lists each pattern once in the picker", () => {
    expect(new Set(picker).size).toBe(picker.length);
  });
});

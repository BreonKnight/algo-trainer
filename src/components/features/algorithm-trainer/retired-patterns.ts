import { monsterHunterPatternsByCategory } from "@/components/features/algorithm-trainer/data/monster-hunter/monsterHunterPatternsCombined";
import type { PatternKey } from "@/components/features/algorithm-trainer/types/types";

export const RETIRED_PATTERNS: Record<string, PatternKey> = {
  "DFS Graph": "DFS",
  "Dynamic Programming Pattern": "Dynamic Programming",
  "Trie Operations": "Trie",
  "Binary Indexed Tree": "Fenwick Tree",
};

export const currentPatternName = (name: string): string => RETIRED_PATTERNS[name] ?? name;

export function currentPatternNames(saved: unknown): PatternKey[] {
  if (!Array.isArray(saved)) return [];
  const shown = new Set<string>(Object.values(monsterHunterPatternsByCategory).flat());
  const names = saved
    .filter((name): name is string => typeof name === "string")
    .map(currentPatternName)
    .filter((name) => shown.has(name));
  return [...new Set(names)] as PatternKey[];
}

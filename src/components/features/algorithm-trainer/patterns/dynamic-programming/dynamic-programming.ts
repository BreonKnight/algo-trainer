import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const dynamicProgrammingPattern: AlgorithmPattern = {
  title: "Dynamic Programming",
  description:
    "Dynamic programming solves a problem by combining answers to smaller versions of the same problem, and stores each answer so it is computed only once. It applies when the smaller problems overlap and the best answer is built from best answers to the smaller problems. The steps are the same every time: define the state, write the choice at each step as a recurrence, set the base cases, then compute either top down with memoization or bottom up with a table. This page uses House Robber: take the most money from a row of houses without robbing two neighbors.",
  timeComplexity: "O(n) for House Robber: n states, two choices each",
  spaceComplexity: "O(n) top down for the cache; O(1) bottom up with two variables",
  category: "Dynamic Programming",
  pseudocode: `// House robber: take the most money from a row of houses without robbing two neighbors

// Top down: BEST(i) = most money from houses[i..n-1]
ROB-TOP-DOWN(houses)
    return BEST(0)

BEST(i)                                 // memoized on i
    if i ≥ length(houses)
        return 0
    return max(BEST(i + 1),             // skip house i
               houses[i] + BEST(i + 2)) // rob house i, so skip its neighbor

// Bottom up: the same choice, filled forward from the base case
ROB(houses)
    take ← 0                            // best total with the last house robbed
    skip ← 0                            // best total with the last house not robbed
    for each money in houses
        (take, skip) ← (skip + money, max(take, skip))
    return max(take, skip)
`,
  keySteps: [
    "Define the subproblem: the most money from the houses starting at index i",
    "At each house choose the larger of skipping it or robbing it and jumping two ahead",
    "Top down: recurse from house 0 and memoize each answer so it is computed once",
    "Bottom up: walk the houses keeping two totals, take (this house robbed) and skip (not robbed)",
    "Both return the same answer; the bottom up version uses O(1) space",
  ],
  procedures: {
    "ROB-TOP-DOWN": "rob_top_down",
    BEST: "best",
    ROB: "rob",
  },
  example: `houses = [2, 7, 9, 3, 1]

rob(houses) -> 12
  Bottom up (take = best total if this house is robbed, skip = if not):
    2: take 2,  skip 0
    7: take 7,  skip 2
    9: take 11, skip 7
    3: take 10, skip 11
    1: take 12, skip 11
  max(12, 11) = 12, robbing the houses with 2, 9 and 1

rob_top_down(houses) -> 12
  best(i) for i = 0..5: 12, 10, 10, 3, 1, 0
  best(0) = max(best(1), 2 + best(2)) = max(10, 2 + 10) = 12

rob([]) -> 0
`,
  implementation: `from functools import lru_cache


def rob_top_down(houses):
    """Top down: ask the question recursively and remember each answer."""

    @lru_cache(maxsize=None)
    def best(i):
        # best(i) = most money from houses[i:] without robbing two neighbors
        if i >= len(houses):
            return 0
        return max(best(i + 1), houses[i] + best(i + 2))

    return best(0)


def rob(houses):
    """Bottom up: fill the same table from the base case forward."""
    take, skip = 0, 0  # Best totals ending with the last house robbed or not robbed
    for money in houses:
        take, skip = skip + money, max(take, skip)
    return max(take, skip)


houses = [2, 7, 9, 3, 1]
print(rob_top_down(houses), rob(houses))  # 12 12 (rob 2, 9 and 1)`,
};

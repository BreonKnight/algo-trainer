import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const dynamicProgrammingPattern: AlgorithmPattern = {
  title: "Dynamic Programming",
  description:
    "Dynamic programming solves a problem by combining answers to smaller versions of the same problem, and stores each answer so it is computed only once. It applies when the smaller problems overlap and the best answer is built from best answers to the smaller problems. The steps are the same every time: define the state, write the choice at each step as a recurrence, set the base cases, then compute either top down with memoization or bottom up with a table. This page uses House Robber: take the most money from a row of houses without robbing two neighbours.",
  timeComplexity: "O(n) for House Robber: n states, two choices each",
  spaceComplexity: "O(n) top down for the cache; O(1) bottom up with two variables",
  category: "Dynamic Programming",
  pseudocode: `State:      best(i) = most money from houses i .. n - 1
Choice:     skip house i, or rob it and skip house i + 1
Recurrence: best(i) = max(best(i + 1), houses[i] + best(i + 2))
Base case:  best(i) = 0 when i >= n
Answer:     best(0)

Bottom up, keeping only the last two results:
take = skip = 0
for money in houses:
    take, skip = skip + money, max(take, skip)
return max(take, skip)`,
  example: `houses = [2, 7, 9, 3, 1]

Bottom up (take = best total if this house is robbed, skip = if not):
2: take 2,  skip 0
7: take 7,  skip 2
9: take 11, skip 7
3: take 10, skip 11
1: take 12, skip 11

Answer: 12 (rob houses with 2, 9 and 1)
rob_top_down(houses) and rob(houses) both return 12`,
  implementation: `from functools import lru_cache


def rob_top_down(houses):
    """Top down: ask the question recursively and remember each answer."""

    @lru_cache(maxsize=None)
    def best(i):
        # best(i) = most money from houses[i:] without robbing two neighbours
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

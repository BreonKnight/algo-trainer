import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const dynamicProgrammingIterativePattern: AlgorithmPattern = {
  title: "Dynamic Programming Iterative",
  description:
    "Bottom up dynamic programming fills a table from the smallest cases toward the answer, so every value it needs is already computed. This page counts the ways to climb n stairs taking 1 or 2 steps at a time: ways(i) = ways(i - 1) + ways(i - 2). climb_stairs keeps the whole table; climb_stairs_optimized keeps only the last two values.",
  timeComplexity: "O(n)",
  spaceComplexity: "O(n) for climb_stairs's table; O(1) for climb_stairs_optimized",
  pseudocode: `// dp[i] = number of ways to climb i steps taking 1 or 2 steps at a time
CLIMB-STAIRS(n)
    if n ≤ 1
        return 1
    dp[0] ← 1
    dp[1] ← 1
    for i ← 2 to n
        dp[i] ← dp[i - 1] + dp[i - 2]
    return dp[n]

// Same recurrence, keeping only the last two values
CLIMB-STAIRS-OPTIMIZED(n)
    if n ≤ 1
        return 1
    prev ← 1
    curr ← 1
    repeat n - 1 times
        (prev, curr) ← (curr, prev + curr)
    return curr
`,
  example: `climb_stairs(5) -> 8
  dp[i] = ways to reach step i, with dp[0] = 1 and dp[1] = 1
    i:  0  1  2  3  4  5
    dp: 1  1  2  3  5  8
  dp[5] = dp[4] + dp[3] = 5 + 3 = 8

climb_stairs_optimized(5) -> 8
  (prev, curr) moves through (1, 2), (2, 3), (3, 5), (5, 8)

climb_stairs(1) -> 1
`,
  implementation: `def climb_stairs(n):
    if n <= 1:
        return 1
    dp = [0] * (n + 1)
    dp[0] = dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i-1] + dp[i-2]
    return dp[n]

# Version that uses less space
def climb_stairs_optimized(n):
    if n <= 1:
        return 1
    prev, curr = 1, 1
    for _ in range(2, n + 1):
        prev, curr = curr, prev + curr
    return curr`,
  category: "Dynamic Programming",
  keySteps: [
    "Return 1 right away when n is 0 or 1",
    "Set the base cases dp[0] = 1 and dp[1] = 1",
    "Fill dp[i] = dp[i - 1] + dp[i - 2] from i = 2 up to n, since the last move is one step or two",
    "Return dp[n]",
    "The optimized version keeps only the last two values, so it uses O(1) space",
  ],
  procedures: {
    "CLIMB-STAIRS": "climb_stairs",
    "CLIMB-STAIRS-OPTIMIZED": "climb_stairs_optimized",
  },
};

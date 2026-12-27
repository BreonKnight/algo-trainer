import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const stateCompressionDPPattern: AlgorithmPattern = {
  title: "State Compression DP (Bitmask Assignment)",
  description:
    "State compression DP stores a set of choices as the bits of one integer, so a subset can be used directly as an index into the DP table. This page assigns n workers to n jobs at the lowest total cost: the mask records which jobs are taken, and because workers are placed in order, the number of bits set in the mask says which worker is next. The table has 2^n entries, so this only works for small n (about 20 at most). The Bitwise DP page uses the same idea for the travelling salesman problem.",
  timeComplexity: "O(n * 2^n)",
  spaceComplexity: "O(2^n)",
  category: "Dynamic Programming",
  pseudocode: `// Give each of n workers a different job at the lowest total cost.
// A bitmask records which jobs are taken; its number of set bits says which worker is next.
// dp[mask] = cheapest cost of filling exactly the jobs in mask
MIN-COST-ASSIGNMENT(cost)
    n ← number of rows in cost
    for mask ← 0 to 2^n - 1
        dp[mask] ← ∞
    dp[0] ← 0
    for mask ← 0 to 2^n - 1                 // in increasing order, so smaller sets come first
        if dp[mask] = ∞
            continue                        // this set of jobs cannot be reached
        worker ← number of 1 bits in mask   // workers 0 .. worker - 1 are placed
        if worker = n
            continue
        for job ← 0 to n - 1
            if bit job of mask is 0
                new_mask ← mask OR (1 << job)
                dp[new_mask] ← min(dp[new_mask], dp[mask] + cost[worker][job])
    return dp[2^n - 1]                      // every job taken
`,
  example: `cost = [[9, 2, 7, 8], [6, 4, 3, 7], [5, 8, 1, 8], [7, 6, 9, 4]]
min_cost_assignment(cost) -> 13
  Masks are written with job 3 on the left and job 0 on the right.
  Worker 0 (mask 0000) can take any job: dp[0001] = 9, dp[0010] = 2, dp[0100] = 7, dp[1000] = 8
  The cheapest full assignment is built along this chain:
    mask 0000 (cost 0): worker 0 takes job 1 -> mask 0010, cost 0 + 2 = 2
    mask 0010 (cost 2): worker 1 takes job 0 -> mask 0011, cost 2 + 6 = 8
    mask 0011 (cost 8): worker 2 takes job 2 -> mask 0111, cost 8 + 1 = 9
    mask 0111 (cost 9): worker 3 takes job 3 -> mask 1111, cost 9 + 4 = 13
  Assignment: worker 0 -> job 1, 1 -> 0, 2 -> 2, 3 -> 3

min_cost_assignment([[1, 2], [3, 1]]) -> 2
  Worker 0 takes job 0 (1) and worker 1 takes job 1 (1).
`,
  implementation: `def min_cost_assignment(cost):
    """Give each of n workers a different job at the lowest total cost.

    cost[w][j] is what worker w charges for job j. The set of jobs already
    taken is a bitmask, and the number of bits set says which worker is next,
    so the whole state fits in one integer.
    """
    n = len(cost)
    INF = float("inf")
    dp = [INF] * (1 << n)  # dp[mask] = cheapest way to fill the jobs in mask
    dp[0] = 0

    for mask in range(1 << n):
        if dp[mask] == INF:
            continue
        worker = bin(mask).count("1")  # Workers 0 .. worker - 1 are placed
        if worker == n:
            continue
        for job in range(n):
            if not mask & (1 << job):
                new_mask = mask | (1 << job)
                dp[new_mask] = min(dp[new_mask], dp[mask] + cost[worker][job])

    return dp[(1 << n) - 1]


cost = [
    [9, 2, 7, 8],
    [6, 4, 3, 7],
    [5, 8, 1, 8],
    [7, 6, 9, 4],
]
print(min_cost_assignment(cost))  # 13`,
  keySteps: [
    "Store the set of jobs already taken as an n bit mask, with dp[mask] the cheapest cost for that set",
    "Start with dp[0] = 0 and every other mask at infinity",
    "Visit masks in increasing order; the number of set bits in the mask is the worker to place next",
    "For every free job, update dp[mask with that job] using dp[mask] + cost[worker][job]",
    "Return dp of the full mask, where every job is taken",
  ],
  procedures: {
    "MIN-COST-ASSIGNMENT": "min_cost_assignment",
  },
};

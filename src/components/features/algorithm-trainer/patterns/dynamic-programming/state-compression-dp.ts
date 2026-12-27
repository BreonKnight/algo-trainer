import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const stateCompressionDPPattern: AlgorithmPattern = {
  title: "State Compression DP (Bitmask Assignment)",
  description:
    "State compression DP stores a set of choices as the bits of one integer, so a subset can be used directly as an index into the DP table. This page assigns n workers to n jobs at the lowest total cost: the mask records which jobs are taken, and because workers are placed in order, the number of bits set in the mask says which worker is next. The table has 2^n entries, so this only works for small n (about 20 at most). The Bitwise DP page uses the same idea for the travelling salesman problem.",
  timeComplexity: "O(n * 2^n)",
  spaceComplexity: "O(2^n)",
  category: "Dynamic Programming",
  pseudocode: `dp[0] = 0, every other dp[mask] = infinity
for mask from 0 to 2^n - 1:
    worker = number of bits set in mask
    for each job not in mask:
        dp[mask | job bit] = min(dp[mask | job bit], dp[mask] + cost[worker][job])
return dp[all bits set]`,
  example: `cost = [
    [9, 2, 7, 8],
    [6, 4, 3, 7],
    [5, 8, 1, 8],
    [7, 6, 9, 4],
]

mask 0000 (no jobs taken): worker 0 can take any job
mask 0010 (job 1 taken, cost 2): worker 1 takes job 0 -> mask 0011, cost 2 + 6 = 8
mask 0011 (cost 8): worker 2 takes job 2 -> mask 0111, cost 8 + 1 = 9
mask 0111 (cost 9): worker 3 takes job 3 -> mask 1111, cost 9 + 4 = 13

min_cost_assignment(cost) -> 13 (worker 0 -> job 1, 1 -> 0, 2 -> 2, 3 -> 3)`,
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
    "Encode the set of taken jobs as a bitmask",
    "Read the next worker from the number of bits set",
    "Try every free job and keep the cheapest total for each new mask",
    "The answer is the entry for the mask with every bit set",
  ],
};

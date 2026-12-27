import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const probabilityDPPattern: AlgorithmPattern = {
  title: "Probability DP",
  description:
    "A dynamic programming technique for solving probability problems by breaking them down into smaller subproblems and combining their probabilities.",
  timeComplexity: "O(n^2), where n is the number of flips",
  spaceComplexity: "O(n^2), where n is the number of flips",
  pseudocode: `// dp[i][j] = probability of exactly j heads in i fair coin flips
PROBABILITY-AT-LEAST-K-HEADS(n, k)
    dp[0..n][0..n] ← 0
    dp[0][0] ← 1                        // no flips, no heads
    for i ← 1 to n
        for j ← 0 to i
            if j > 0
                dp[i][j] ← dp[i][j] + 0.5 · dp[i - 1][j - 1]    // flip i is heads
            dp[i][j] ← dp[i][j] + 0.5 · dp[i - 1][j]            // flip i is tails
    k ← max(k, 0)                       // at least 0 heads always happens
    return dp[n][k] + dp[n][k + 1] + ... + dp[n][n]
`,
  example: `probability_at_least_k_heads(3, 2) -> 0.5
  dp rows (i flips; columns j = 0..3 heads):
    i=0: [1,     0,     0,     0]
    i=1: [0.5,   0.5,   0,     0]
    i=2: [0.25,  0.5,   0.25,  0]
    i=3: [0.125, 0.375, 0.375, 0.125]
  P(at least 2 heads) = dp[3][2] + dp[3][3] = 0.375 + 0.125 = 0.5

probability_at_least_k_heads(4, 0) -> 1.0
  Every outcome has at least 0 heads.
probability_at_least_k_heads(10, 8) -> 0.0546875
  (45 + 10 + 1) / 1024 = 56 / 1024
`,
  implementation: `def probability_at_least_k_heads(n, k):
    # dp[i][j] = probability of getting j heads in i flips
    dp = [[0] * (n + 1) for _ in range(n + 1)]
    dp[0][0] = 1  # Base case: 0 flips, 0 heads
    
    for i in range(1, n + 1):
        for j in range(i + 1):
            # Probability of getting heads
            if j > 0:
                dp[i][j] += dp[i-1][j-1] * 0.5
            # Probability of getting tails
            dp[i][j] += dp[i-1][j] * 0.5
    
    # Sum probabilities for k or more heads
    # Any k of 0 or less is always met; clamp it so a negative k never wraps to dp[n][-1]
    return sum(dp[n][j] for j in range(max(k, 0), n + 1))`,
  category: "Dynamic Programming",
  keySteps: [
    "Let dp[i][j] be the probability of exactly j heads after i flips, with dp[0][0] = 1",
    "Each flip is heads or tails with probability 0.5",
    "dp[i][j] gets half of dp[i - 1][j - 1] (heads) plus half of dp[i - 1][j] (tails)",
    "Fill row by row for i from 1 to n",
    "Sum the last row from j = k to n for the probability of at least k heads, treating a negative k as 0",
  ],
  procedures: {
    "PROBABILITY-AT-LEAST-K-HEADS": "probability_at_least_k_heads",
  },
};

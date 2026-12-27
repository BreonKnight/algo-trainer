import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const dynamicProgrammingCoinChangePattern: AlgorithmPattern = {
  title: "Coin Change",
  description:
    "A dynamic programming solution to the coin change problem that finds the minimum number of coins needed to make up a given amount.",
  timeComplexity: "O(n * m) where n is amount and m is number of coin types",
  spaceComplexity: "O(n)",
  pseudocode: `// dp[i] = fewest coins that make amount i, or ∞ if i cannot be made
COIN-CHANGE(coins, amount)
    for i ← 0 to amount
        dp[i] ← ∞
    dp[0] ← 0                           // zero coins make amount 0
    for each coin in coins
        for i ← coin to amount
            dp[i] ← min(dp[i], dp[i - coin] + 1)
    if dp[amount] = ∞
        return -1
    return dp[amount]
`,
  example: `coin_change([1, 2, 5], 11) -> 3
  dp after each coin (index = amount 0..11):
    coin 1: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
    coin 2: [0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6]
    coin 5: [0, 1, 1, 2, 2, 1, 2, 2, 3, 3, 2, 3]
  dp[11] = 3 coins (5 + 5 + 1)

coin_change([2], 3) -> -1
  An odd amount cannot be made from 2s, so dp[3] stays ∞.
coin_change([1], 0) -> 0
`,
  implementation: `def coin_change(coins, amount):
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0
    
    for coin in coins:
        for i in range(coin, amount + 1):
            dp[i] = min(dp[i], dp[i - coin] + 1)
    
    return dp[amount] if dp[amount] != float('inf') else -1`,
  category: "Dynamic Programming",
  keySteps: [
    "Make a table dp[0..amount] filled with infinity, and set dp[0] to 0",
    "Take the coins one at a time in the outer loop",
    "For each amount i from the coin value up, set dp[i] to the smaller of dp[i] and dp[i - coin] + 1",
    "Return dp[amount], or -1 if it is still infinity",
  ],
  procedures: {
    "COIN-CHANGE": "coin_change",
  },
};

import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const fibonacciDpPattern: AlgorithmPattern = {
  title: "Dynamic Programming Fibonacci",
  description:
    "A classic example of dynamic programming that calculates Fibonacci numbers efficiently by storing previously computed values.",
  timeComplexity: "O(n)",
  spaceComplexity: "O(n)",
  pseudocode: `// Bottom up: dp[i] holds the ith Fibonacci number
FIBONACCI-DP(n)
    if n < 0
        error "n must be non negative"
    if n ≤ 1
        return n
    dp[0..n] ← 0
    dp[1] ← 1
    for i ← 2 to n
        dp[i] ← dp[i - 1] + dp[i - 2]
    return dp[n]
`,
  keySteps: [
    "Raise an error for a negative n, and return n directly when n is 0 or 1",
    "Make a table dp[0..n] with dp[0] = 0 and dp[1] = 1",
    "Fill dp[i] = dp[i - 1] + dp[i - 2] for i from 2 to n",
    "Return dp[n]",
  ],
  procedures: {
    "FIBONACCI-DP": "fibonacci_dp",
  },
  example: `fibonacci_dp(5) -> 5
  dp = [0, 1, 0, 0, 0, 0]
  i=2: dp[2] = 1 + 0 = 1
  i=3: dp[3] = 1 + 1 = 2
  i=4: dp[4] = 2 + 1 = 3
  i=5: dp[5] = 3 + 2 = 5

fibonacci_dp(10) -> 55
fibonacci_dp(1) -> 1
fibonacci_dp(0) -> 0
`,
  implementation: `def fibonacci_dp(n):
    if n < 0:
        raise ValueError("n must be non negative")
    if n <= 1:
        return n
    
    dp = [0] * (n + 1)
    dp[1] = 1
    
    for i in range(2, n + 1):
        dp[i] = dp[i-1] + dp[i-2]
    
    return dp[n]`,
  category: "Dynamic Programming",
};

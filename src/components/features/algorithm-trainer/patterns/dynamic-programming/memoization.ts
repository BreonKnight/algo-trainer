import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const memoizationPattern: AlgorithmPattern = {
  title: "Memoization",
  description:
    "A dynamic programming technique that works from the top down. It stores the results of expensive function calls and returns the cached result when the same inputs occur again.",
  timeComplexity: "O(n)",
  spaceComplexity: "O(n)",
  pseudocode: `// memo starts empty on each top level call and is passed down the recursion
FIBONACCI(n, memo)
    if n is a key of memo
        return memo[n]                  // already computed
    if n ≤ 1
        return n
    memo[n] ← FIBONACCI(n - 1, memo) + FIBONACCI(n - 2, memo)
    return memo[n]
`,
  example: `fibonacci(5, {}) -> 5
  Calls in order (indented by depth):
    fib(5)
      fib(4)
        fib(3)
          fib(2)
            fib(1) base 1
            fib(0) base 0
          fib(2) stored 1
          fib(1) base 1
        fib(3) stored 2
        fib(2) memo hit 1
      fib(4) stored 3
      fib(3) memo hit 2
    fib(5) stored 5
  The memo ends as {2: 1, 3: 2, 4: 3, 5: 5}. Without it, fib(5) would make 15 calls instead of 9.

fibonacci(50) -> 12586269025
  Fast because each n from 2 to 50 is computed only once.
fibonacci(0) -> 0
`,
  implementation: `def fibonacci(n, memo=None):
    # A default of {} would be one dict shared by every call; make a new one per top level call
    if memo is None:
        memo = {}
    if n in memo:
        return memo[n]
    if n <= 1:
        return n
    memo[n] = fibonacci(n-1, memo) + fibonacci(n-2, memo)
    return memo[n]`,
  category: "Dynamic Programming",
  keySteps: [
    "Look n up in the memo table first and return the stored value if it is there",
    "Return n itself for the base cases 0 and 1",
    "Otherwise compute FIBONACCI(n - 1) + FIBONACCI(n - 2), store it in memo[n], and return it",
    "Each value is computed once, so the work drops from exponential to O(n)",
    "In the Python code memo defaults to None and a new table is made per call; a default of {} would be shared by every call",
  ],
  procedures: {
    FIBONACCI: "fibonacci",
  },
};

import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const recursionPattern: AlgorithmPattern = {
  title: "Recursion",
  description:
    "A recursive function calls itself on a smaller input until it reaches a base case it can answer directly. This page computes n! as n * (n - 1)!. The base case returns 1 for n of 0 or 1, and a negative n raises ValueError because n! is not defined for it.",
  timeComplexity: "O(n): one call for each value from n down to 1",
  spaceComplexity: "O(n) for the recursion call stack, where n is the depth of recursion",
  pseudocode: `// n! = n · (n - 1)!, with 0! = 1! = 1
FACTORIAL(n)
    if n < 0
        error "not defined for negative n"
    if n ≤ 1
        return 1                        // base case
    return n · FACTORIAL(n - 1)         // recursive case
`,
  keySteps: [
    "Reject a negative n, then define the base case: n <= 1 returns 1",
    "Otherwise call the function on the smaller input n - 1",
    "Multiply that result by n on the way back up",
    "The calls stack up n deep before the first one returns, so the space is O(n)",
  ],
  procedures: {
    FACTORIAL: "factorial",
  },
  example: `  Going down, each call waits on a smaller one:
  factorial(5) = 5 * factorial(4)
  factorial(4) = 4 * factorial(3)
  factorial(3) = 3 * factorial(2)
  factorial(2) = 2 * factorial(1)
  factorial(1) = 1                (base case: n <= 1)

  Coming back up, each call finishes with the answer below it:
  factorial(2) = 2 * 1  = 2
  factorial(3) = 3 * 2  = 6
  factorial(4) = 4 * 6  = 24
  factorial(5) = 5 * 24 = 120
factorial(5) -> 120
factorial(0) -> 1
  Five calls are on the stack at the deepest point, so the space is O(n).
`,
  implementation: `def factorial(n):\n    if n < 0:\n        raise ValueError(\"factorial is not defined for negative numbers\")\n    # Base case: factorial of 0 or 1 is 1\n    if n <= 1:\n        return 1\n    \n    # Recursive case: n! = n * (n-1)!\n    return n * factorial(n - 1)\n\n# Example usage\nn = 5\nresult = factorial(n)\nprint(f"{n}! = {result}")`,
  category: "Recursion",
};

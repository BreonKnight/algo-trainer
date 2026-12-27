import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const recursionPattern: AlgorithmPattern = {
  title: "Recursion",
  description:
    "A problem-solving approach where a function calls itself to solve a smaller instance of the same problem. Recursion is based on the principle of mathematical induction and is particularly useful for problems that can be broken down into similar subproblems.",
  timeComplexity:
    "Varies by algorithm, depends on the number of recursive calls and work done in each call",
  spaceComplexity: "O(n) for the recursion call stack, where n is the depth of recursion",
  pseudocode: `// n! = n · (n - 1)!, with 0! = 1! = 1
FACTORIAL(n)
    if n ≤ 1
        return 1                        // base case
    return n · FACTORIAL(n - 1)         // recursive case
`,
  keySteps: [
    "Define the base case first: n <= 1 returns 1",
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
  implementation: `def factorial(n):\n    # Base case: factorial of 0 or 1 is 1\n    if n <= 1:\n        return 1\n    \n    # Recursive case: n! = n * (n-1)!\n    return n * factorial(n - 1)\n\n# Example usage\nn = 5\nresult = factorial(n)\nprint(f"{n}! = {result}")`,
  category: "Recursion",
};

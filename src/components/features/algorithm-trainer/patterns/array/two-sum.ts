import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const twoSumPattern: AlgorithmPattern = {
  title: "Two Sum Algorithm (Brute Force)",
  description:
    "A problem-solving pattern that finds two numbers in an array that sum to a target value using a brute force approach.",
  timeComplexity: "O(n²)",
  spaceComplexity: "O(1)",
  pseudocode: `// Brute force: try every pair i < j
TWO-SUM(A, target)
    n ← length(A)
    for i ← 0 to n - 1
        for j ← i + 1 to n - 1
            if A[i] + A[j] = target
                return [i, j]
    return []                           // no pair adds to target
`,
  keySteps: [
    "Loop i over every index",
    "Loop j over every index after i",
    "Return [i, j] as soon as A[i] + A[j] equals the target",
    "Return an empty list if no pair matches",
  ],
  procedures: {
    "TWO-SUM": "two_sum",
  },
  example: `arr = [2, 7, 11, 15]
  target = 9
  i = 0, j = 1: 2 + 7 = 9, found on the first pair
two_sum(arr, 9) -> [0, 1]
  target = 26: pairs (0,1)=9, (0,2)=13, (0,3)=17, (1,2)=18, (1,3)=22, then (2,3)=26
two_sum(arr, 26) -> [2, 3]
two_sum(arr, 100) -> []
`,
  implementation: `def two_sum(arr, target):
    n = len(arr)
    for i in range(n):
        for j in range(i + 1, n):
            if arr[i] + arr[j] == target:
                return [i, j]
    return []`,
  category: "Array",
};

import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const linearSearchPattern: AlgorithmPattern = {
  title: "Linear Search",
  description: "Simple search algorithm for unsorted arrays",
  timeComplexity: "O(n)",
  spaceComplexity: "O(1)",
  pseudocode: `// Check each element in order; return the first index holding x, or -1
LINEAR-SEARCH(A, x)
    for i ← 0 to length(A) - 1
        if A[i] = x
            return i
    return -1
`,
  keySteps: [
    "Walk the array from index 0 to the end",
    "Compare each element with the target",
    "Return the index of the first match",
    "Return -1 if the loop finishes without a match",
  ],
  procedures: {
    "LINEAR-SEARCH": "linear_search",
  },
  example: `arr = [10, 20, 30, 40, 50]
  target = 30
  i = 0: arr[0] = 10 ≠ 30
  i = 1: arr[1] = 20 ≠ 30
  i = 2: arr[2] = 30, found
linear_search(arr, 30) -> 2
linear_search(arr, 35) -> -1  (all five elements are compared first)
`,
  implementation: `def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1`,
  category: "Searching",
};

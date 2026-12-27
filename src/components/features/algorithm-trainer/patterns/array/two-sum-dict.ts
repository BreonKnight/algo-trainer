import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const twoSumDictPattern: AlgorithmPattern = {
  title: "Two Sum Dictionary",
  description:
    "A problem-solving pattern that finds two numbers in an array that sum to a target value using a dictionary/hash map for optimal time complexity.",
  timeComplexity: "O(n)",
  spaceComplexity: "O(n)",
  category: "Array",
  pseudocode: `// One pass: remember each value's index, look up the complement before storing
TWO-SUM-DICT(A, target)
    D ← empty dictionary                // value → index
    for i ← 0 to length(A) - 1
        complement ← target - A[i]
        if complement ∈ D
            return [D[complement], i]
        D[A[i]] ← i
    return []                           // no pair adds to target
`,
  keySteps: [
    "Keep a dictionary from each value seen so far to its index",
    "For each element compute complement = target - value",
    "If the complement is already in the dictionary, return its index and the current index",
    "Otherwise store the current value and index, then move on",
    "Return an empty list if no pair is found",
  ],
  procedures: {
    "TWO-SUM-DICT": "two_sum_dict",
  },
  example: `arr = [2, 7, 11, 15]
  target = 9
  i = 0: num = 2, complement = 7 not in dict, store it: dict = {2: 0}
  i = 1: num = 7, complement = 2 is in dict at index 0
two_sum_dict(arr, 9) -> [0, 1]
two_sum_dict(arr, 100) -> []
`,
  implementation: `def two_sum_dict(arr, target):
    num_dict = {}
    for i, num in enumerate(arr):
        complement = target - num
        if complement in num_dict:
            return [num_dict[complement], i]
        num_dict[num] = i
    return []`,
};

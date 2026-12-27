import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const twoSumTwoPointersPattern: AlgorithmPattern = {
  title: "Two Sum Algorithm (Two Pointers)",
  description:
    "A solution to the Two Sum problem using two pointers technique, which requires the array to be sorted.",
  timeComplexity: "O(n log n) due to sorting",
  spaceComplexity: "O(1) if modifying input array, O(n) if creating new array",
  category: "Array",
  pseudocode: `// Return the original indices [i, j] (i < j) of two values that add to target
TWO-SUM-TWO-POINTERS(A, target)
    P ← the pairs (A[i], i) for every index i, sorted by value
    left ← 0
    right ← length(P) - 1
    while left < right
        sum ← P[left].value + P[right].value
        if sum = target
            i ← P[left].index
            j ← P[right].index
            return [min(i, j), max(i, j)]
        else if sum < target
            left ← left + 1
        else
            right ← right - 1
    return []                           // no pair adds to target
`,
  keySteps: [
    "Pair each value with its original index and sort the pairs by value",
    "Put left on the smallest value and right on the largest",
    "If the two values add to the target, return their original indices, smaller first",
    "If the sum is too small move left right; if too large move right left",
    "Return an empty list when the pointers meet",
  ],
  procedures: {
    "TWO-SUM-TWO-POINTERS": "two_sum_two_pointers",
  },
  example: `arr = [15, 2, 11, 7]
  target = 9
  Sort (value, original index) pairs so the answer can report original positions:
  pairs = [(2, 1), (7, 3), (11, 2), (15, 0)]
  left = 0, right = 3: 2 + 15 = 17 > 9, right moves left
  left = 0, right = 2: 2 + 11 = 13 > 9, right moves left
  left = 0, right = 1: 2 + 7 = 9, found original indices 1 and 3
two_sum_two_pointers(arr, 9) -> [1, 3]  (arr[1] + arr[3] = 2 + 7)
two_sum_two_pointers(arr, 100) -> []
`,
  implementation: `def two_sum_two_pointers(arr, target):
    # Sort (value, index) pairs so the original indices survive the sort
    pairs = sorted((value, i) for i, value in enumerate(arr))
    left, right = 0, len(pairs) - 1

    while left < right:
        curr_sum = pairs[left][0] + pairs[right][0]
        if curr_sum == target:
            i, j = pairs[left][1], pairs[right][1]
            return [min(i, j), max(i, j)]
        elif curr_sum < target:
            left += 1
        else:
            right -= 1
    return []`,
};

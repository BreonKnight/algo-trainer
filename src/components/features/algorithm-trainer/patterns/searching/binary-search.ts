import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const binarySearchPattern: AlgorithmPattern = {
  title: "Binary Search",
  description: "Efficient search algorithm for sorted arrays",
  timeComplexity: "O(log n)",
  spaceComplexity: "O(1)",
  pseudocode: `// A is sorted in ascending order; return an index of x, or -1
BINARY-SEARCH(A, x)
    left ← 0
    right ← length(A) - 1
    while left ≤ right
        mid ← ⌊(left + right) / 2⌋
        if A[mid] = x
            return mid
        else if A[mid] < x
            left ← mid + 1              // x can only be in the right half
        else
            right ← mid - 1             // x can only be in the left half
    return -1
`,
  keySteps: [
    "Search the range [left, right], starting with the whole sorted array",
    "Look at the middle element mid = (left + right) // 2",
    "Return mid if it equals the target",
    "If the middle value is smaller, discard the left half; if larger, discard the right half",
    "Return -1 once left passes right",
  ],
  procedures: {
    "BINARY-SEARCH": "binary_search",
  },
  example: `arr = [1, 3, 5, 7, 9, 11, 13, 15]

  target = 7
  left = 0, right = 7: mid = 3, arr[3] = 7, found
binary_search(arr, 7) -> 3

  target = 10
  left = 0, right = 7: mid = 3, arr[3] = 7 < 10, so left = 4
  left = 4, right = 7: mid = 5, arr[5] = 11 > 10, so right = 4
  left = 4, right = 4: mid = 4, arr[4] = 9 < 10, so left = 5
  left = 5 > right = 4, stop
binary_search(arr, 10) -> -1
`,
  implementation: `def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    
    return -1`,
  category: "Searching",
};

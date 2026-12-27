import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const interpolationSearchPattern: AlgorithmPattern = {
  title: "Interpolation Search",
  description:
    "An improved variant of binary search that uses the value of the target to estimate its position in the array. It works best on uniformly distributed data.",
  timeComplexity: "O(log log n) average case, O(n) worst case",
  spaceComplexity: "O(1)",
  pseudocode: `// A is sorted; guess the position of x from its value, assuming evenly spread values
INTERPOLATION-SEARCH(A, x)
    left ← 0
    right ← length(A) - 1
    while left ≤ right and A[left] ≤ x ≤ A[right]
        if left = right
            if A[left] = x
                return left
            return -1
        if A[left] = A[right]           // all equal: the formula would divide by zero
            if A[left] = x
                return left
            return -1
        pos ← left + ⌊(right - left) · (x - A[left]) / (A[right] - A[left])⌋
        if A[pos] = x
            return pos
        if A[pos] < x
            left ← pos + 1
        else
            right ← pos - 1
    return -1                           // x is outside A[left‥right]
`,
  keySteps: [
    "Keep searching only while the target lies between A[left] and A[right]",
    "Handle a one element range, and a range of equal values, directly",
    "Estimate pos = left + (right - left) * (x - A[left]) / (A[right] - A[left]), rounded down",
    "Return pos on a match; otherwise move left past pos or right before it",
    "Return -1 when the range is empty or no longer contains the target's value",
  ],
  procedures: {
    "INTERPOLATION-SEARCH": "interpolation_search",
  },
  example: `  Interpolation search guesses where the target should be from its value:
  pos = left + (right - left) * (target - arr[left]) // (arr[right] - arr[left])

  Evenly spaced values (the good case)
arr = [1, 2, 3, 4, 5, 6, 7, 8, 9]
  target = 5: pos = 0 + 8 * (5 - 1) // (9 - 1) = 4, and arr[4] = 5, found in 1 probe
interpolation_search(arr, 5) -> 4

  Values that grow quickly (the weak case)
skewed = [1, 2, 4, 8, 16, 32, 64, 128, 256, 512]
  target = 256: probe 4 (16), then 6 (64), then 7 (128), then 8 (256), found in 4 probes
interpolation_search(skewed, 256) -> 8
  Binary search needs only 3 probes here. On skewed data the guesses creep
  forward, and the worst case is O(n).

  A value that is not present
  [10, 20, 30, 40, 50], target = 35: probe 2 (30) < 35, left = 3; now 35 < arr[3] = 40, stop
interpolation_search([10, 20, 30, 40, 50], 35) -> -1
`,
  implementation: `from typing import List

def interpolation_search(arr: List[int], target: int) -> int:
    """
    Interpolation search implementation.
    
    Args:
        arr: Sorted array of integers
        target: Value to search for
    
    Returns:
        Index of target if found, -1 otherwise
    """
    left = 0
    right = len(arr) - 1
    
    while left <= right and target >= arr[left] and target <= arr[right]:
        # If target is at the boundaries
        if left == right:
            if arr[left] == target:
                return left
            return -1
        
        # All values in the range are equal, so the formula would divide by zero
        if arr[left] == arr[right]:
            return left if arr[left] == target else -1

        # Probing the position with keeping uniform distribution in mind
        pos = left + int((right - left) * (target - arr[left]) / (arr[right] - arr[left]))
        
        # Target found
        if arr[pos] == target:
            return pos
        
        # If target is larger, target is in upper part
        if arr[pos] < target:
            left = pos + 1
        # If target is smaller, target is in lower part
        else:
            right = pos - 1
    
    return -1  # Target not found`,
  category: "Searching",
};

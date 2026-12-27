import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const ternarySearchPattern: AlgorithmPattern = {
  title: "Ternary Search",
  description:
    "Splits the search range into three parts with two midpoints and drops the part that cannot hold the answer. ternary_search finds a target in a sorted array, but it makes more comparisons than binary search there; the real use is find_maximum, which finds the peak of a strictly unimodal function on an interval to a given precision.",
  timeComplexity: "O(log3 n)",
  spaceComplexity: "O(1)",
  pseudocode: `// Search a sorted array by splitting the range into three parts
TERNARY-SEARCH(A, x)
    left ← 0
    right ← length(A) - 1
    while left ≤ right
        mid1 ← left + ⌊(right - left) / 3⌋
        mid2 ← right - ⌊(right - left) / 3⌋
        if A[mid1] = x
            return mid1
        if A[mid2] = x
            return mid2
        if x < A[mid1]
            right ← mid1 - 1            // left third
        else if x > A[mid2]
            left ← mid2 + 1             // right third
        else
            left ← mid1 + 1             // middle third
            right ← mid2 - 1
    return -1

// Peak of a unimodal function f on [left, right], to within precision
FIND-MAXIMUM(f, left, right, precision)
    while right - left > precision
        mid1 ← left + (right - left) / 3
        mid2 ← right - (right - left) / 3
        if f(mid1) < f(mid2)
            left ← mid1                 // the peak is not in [left, mid1)
        else
            right ← mid2                // the peak is not in (mid2, right]
    return (left + right) / 2
`,
  keySteps: [
    "Split the current range with two midpoints, mid1 and mid2, a third of the way in from each end",
    "On a sorted array, return a midpoint that holds the target",
    "Otherwise keep only the third that can hold the target: left, right, or middle",
    "For the peak of a unimodal function, compare f(mid1) and f(mid2) and drop the outer third on the smaller side",
    "Stop when the range is smaller than the precision and return its midpoint",
  ],
  procedures: {
    "TERNARY-SEARCH": "ternary_search",
    "FIND-MAXIMUM": "find_maximum",
  },
  example: `  Searching a sorted list
arr = [1, 2, 3, 4, 5, 6, 7, 8, 9]
  target = 5
  left = 0, right = 8: mid1 = 2 (value 3), mid2 = 6 (value 7)
    5 is between 3 and 7, so search the middle third: left = 3, right = 5
  left = 3, right = 5: mid1 = 3 (value 4), mid2 = 5 (value 6)
    5 is between 4 and 6: left = 4, right = 4
  left = 4, right = 4: mid1 = mid2 = 4 (value 5), found
ternary_search(arr, 5) -> 4
ternary_search(arr, 10) -> -1

  Finding the peak of a unimodal function
f = lambda x: -(x - 2) ** 2 + 3
  Each step compares f at the two thirds and drops the third that cannot hold the peak.
  The raw result is 1.99999993..., within 1e-6 of the true peak at x = 2.
round(find_maximum(f, 0, 5), 4) -> 2.0
`,
  implementation: `def ternary_search(arr, target):
    left = 0
    right = len(arr) - 1
    
    while left <= right:
        # Calculate two midpoints
        mid1 = left + (right - left) // 3
        mid2 = right - (right - left) // 3
        
        # Check if target is at either midpoint
        if arr[mid1] == target:
            return mid1
        if arr[mid2] == target:
            return mid2
        
        # Determine which third to search
        if target < arr[mid1]:
            right = mid1 - 1
        elif target > arr[mid2]:
            left = mid2 + 1
        else:
            left = mid1 + 1
            right = mid2 - 1
    
    return -1  # Target not found

# Finding maximum of a unimodal function
def find_maximum(func, left, right, precision=1e-6):
    while right - left > precision:
        mid1 = left + (right - left) / 3
        mid2 = right - (right - left) / 3
        
        if func(mid1) < func(mid2):
            left = mid1
        else:
            right = mid2
    
    return (left + right) / 2`,
  category: "Searching",
};

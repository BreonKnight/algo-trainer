import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const exponentialSearchPattern: AlgorithmPattern = {
  title: "Exponential Search",
  description:
    "A search algorithm for unbounded or infinite sorted arrays. It first finds a range where the target might be present, then performs a binary search within that range.",
  timeComplexity: "O(log n)",
  spaceComplexity: "O(1)",
  pseudocode: `// A is sorted; double a bound until it passes x, then binary search that range
EXPONENTIAL-SEARCH(A, x)
    if A[0] = x
        return 0
    i ← 1
    n ← length(A)
    while i < n and A[i] ≤ x
        i ← i * 2
    return BINARY-SEARCH(A, x, ⌊i / 2⌋, min(i, n - 1))

BINARY-SEARCH(A, x, left, right)
    while left ≤ right
        mid ← ⌊(left + right) / 2⌋
        if A[mid] = x
            return mid
        else if A[mid] < x
            left ← mid + 1
        else
            right ← mid - 1
    return -1

// The doubling loop here only walks forward; its bound is not passed on,
// and the call searches the whole array again
FIND-IN-UNBOUNDED-ARRAY(A, x)
    i ← 1
    while A[i] < x
        i ← i * 2
    return EXPONENTIAL-SEARCH(A, x)
`,
  keySteps: [
    "Return 0 right away if the first element is the target",
    "Start the bound at i = 1 and double it while A[i] is at most the target",
    "The target, if present, now lies between i // 2 and min(i, n - 1)",
    "Run an ordinary binary search on that range and return its result",
  ],
  procedures: {
    "EXPONENTIAL-SEARCH": "exponential_search",
    "BINARY-SEARCH": "binary_search",
    "FIND-IN-UNBOUNDED-ARRAY": "find_in_unbounded_array",
  },
  example: `arr = [1, 2, 3, 4, 5, 6, 7, 8, 9]
  target = 5; arr[0] = 1 is not the target
  arr[1] = 2 <= 5, i = 2
  arr[2] = 3 <= 5, i = 4
  arr[4] = 5 <= 5, i = 8
  arr[8] = 9 > 5, so binary search the range [4, 8]
  left = 4, right = 8: mid = 6, arr[6] = 7 > 5, right = 5
  left = 4, right = 5: mid = 4, arr[4] = 5, found
exponential_search(arr, 5) -> 4
exponential_search(arr, 20) -> -1  (i grows to 16, the range is [8, 8], and arr[8] = 9)
binary_search(arr, 7, 0, 8) -> 6
find_in_unbounded_array(arr, 5) -> 4
`,
  implementation: `from typing import List

def binary_search(arr: List[int], target: int, left: int, right: int) -> int:
    """
    Binary search implementation for a given range.
    
    Args:
        arr: Sorted array of integers
        target: Value to search for
        left: Left boundary of search range
        right: Right boundary of search range
    
    Returns:
        Index of target if found, -1 otherwise
    """
    while left <= right:
        mid = (left + right) // 2
        
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    
    return -1  # Target not found

def exponential_search(arr: List[int], target: int) -> int:
    """
    Exponential search implementation.
    
    Args:
        arr: Sorted array of integers
        target: Value to search for
    
    Returns:
        Index of target if found, -1 otherwise
    """
    # If target is at first position
    if arr[0] == target:
        return 0
    
    # Find range for binary search
    i = 1
    n = len(arr)
    
    while i < n and arr[i] <= target:
        i = i * 2
    
    # Call binary search for the found range
    return binary_search(arr, target, i // 2, min(i, n - 1))

def find_in_unbounded_array(arr: List[int], target: int) -> int:
    """
    Find target in an unbounded array.
    
    Args:
        arr: Sorted array of integers
        target: Value to search for
    
    Returns:
        Index of target if found, -1 otherwise
    """
    # Start with a small range
    i = 1
    while arr[i] < target:
        i = i * 2
    
    # Now we have a range where target might be present
    return exponential_search(arr, target)`,
  category: "Searching",
};

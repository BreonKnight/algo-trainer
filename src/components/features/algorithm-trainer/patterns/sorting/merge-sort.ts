import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const mergeSortPattern: AlgorithmPattern = {
  title: "Merge Sort Algorithm",
  description:
    "Merge sort splits the array in half, sorts each half recursively, and merges the two sorted halves into one. This version sorts the list in place and returns it, but merge copies each pair of halves into temporary lists, so it uses O(n) extra space. It is stable, because the merge takes from the left half when two values are equal.",
  timeComplexity: "O(n log n)",
  spaceComplexity: "O(n)",
  pseudocode: `// Sorts A[left..right] in place; MERGE-SORT-WRAPPER(A) calls MERGE-SORT(A, 0, length(A) - 1)
MERGE-SORT(A, left, right)
    if left < right
        mid ← left + ⌊(right - left) / 2⌋
        MERGE-SORT(A, left, mid)
        MERGE-SORT(A, mid + 1, right)
        MERGE(A, left, mid, right)
    return A

// Merges the sorted runs A[left..mid] and A[mid+1..right]
MERGE(A, left, mid, right)
    L ← copy of A[left..mid]
    R ← copy of A[mid+1..right]
    i ← 0
    j ← 0
    k ← left
    while i < length(L) and j < length(R)
        if L[i] ≤ R[j]                  // ≤ keeps equal values in order (stable)
            A[k] ← L[i]
            i ← i + 1
        else
            A[k] ← R[j]
            j ← j + 1
        k ← k + 1
    copy the rest of L, then the rest of R, into A[k..right]
`,
  keySteps: [
    "Stop when the range has fewer than two elements",
    "Split the range at its midpoint",
    "Recursively sort the left half and the right half",
    "Merge the two sorted halves by repeatedly taking the smaller front value",
    "Copy whatever is left in either half to the end",
  ],
  procedures: {
    "MERGE-SORT": "merge_sort",
    MERGE: "merge",
  },
  example: `merge_sort_wrapper([38, 27, 43, 3, 9, 82, 10]) -> [3, 9, 10, 27, 38, 43, 82]
  Split at mid = 3: [38, 27, 43, 3] | [9, 82, 10], and keep splitting down to single values.
  The merges run in this order:
    [38] + [27]                   -> [27, 38]
    [43] + [3]                    -> [3, 43]
    [27, 38] + [3, 43]            -> [3, 27, 38, 43]
    [9] + [82]                    -> [9, 82]
    [9, 82] + [10]                -> [9, 10, 82]
    [3, 27, 38, 43] + [9, 10, 82] -> [3, 9, 10, 27, 38, 43, 82]

arr = [5, 7, 2, 6]
merge(arr, 0, 1, 3)
list(arr) -> [2, 5, 6, 7]
  The runs [5, 7] and [2, 6] merge by always taking the smaller front value.
`,
  implementation: `def merge(arr, left, mid, right):
    # Create temporary arrays
    n1 = mid - left + 1
    n2 = right - mid
    L = [0] * n1
    R = [0] * n2
    
    # Copy data to temporary arrays
    for i in range(n1):
        L[i] = arr[left + i]
    for j in range(n2):
        R[j] = arr[mid + 1 + j]
    
    # Merge the temporary arrays back
    i = 0  # Initial index of first subarray
    j = 0  # Initial index of second subarray
    k = left  # Initial index of merged subarray
    
    while i < n1 and j < n2:
        if L[i] <= R[j]:
            arr[k] = L[i]
            i += 1
        else:
            arr[k] = R[j]
            j += 1
        k += 1
    
    # Copy remaining elements of L[] if any
    while i < n1:
        arr[k] = L[i]
        i += 1
        k += 1
    
    # Copy remaining elements of R[] if any
    while j < n2:
        arr[k] = R[j]
        j += 1
        k += 1

def merge_sort(arr, left, right):
    if left < right:
        # Same as (left + right) // 2, but avoids overflow
        mid = left + (right - left) // 2
        
        # Sort first and second halves
        merge_sort(arr, left, mid)
        merge_sort(arr, mid + 1, right)
        
        # Merge the sorted halves
        merge(arr, left, mid, right)
    
    return arr

# Wrapper function
def merge_sort_wrapper(arr):
    return merge_sort(arr, 0, len(arr) - 1)`,
  category: "Sorting",
  keyPoints: [
    "Stable sorting algorithm",
    "Guaranteed O(n log n) time complexity",
    "Requires extra space for merging",
    "Good for external sorting",
  ],
  commonUseCases: [
    "Sorting linked lists",
    "External sorting",
    "Parallel processing",
    "Database operations",
  ],
  relatedPatterns: ["Quick Sort", "Heap Sort", "Divide and Conquer"],
  tips: [
    "Use for stable sorting requirements",
    "Consider memory constraints due to O(n) space complexity",
    "Good choice for linked lists due to no random access requirement",
    "Can be parallelized for better performance",
  ],
};

import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const quickSortPattern: AlgorithmPattern = {
  title: "Quick Sort Algorithm",
  description:
    "A highly efficient divide and conquer sorting algorithm that compares elements. It works by selecting a 'pivot' element from the array and partitioning the other elements into two subarrays according to whether they are less than or greater than the pivot.",
  timeComplexity: "O(n log n) average case, O(n²) worst case",
  spaceComplexity:
    "O(log n) average, O(n) worst case for the recursion stack (for example on sorted input or many equal values)",
  pseudocode: `// Sorts A[low..high] in place; QUICK-SORT-WRAPPER(A) calls QUICK-SORT(A, 0, length(A) - 1)
QUICK-SORT(A, low, high)
    if low < high
        p ← PARTITION(A, low, high)
        QUICK-SORT(A, low, p - 1)
        QUICK-SORT(A, p + 1, high)
    return A

// Lomuto partition: the last element is the pivot
PARTITION(A, low, high)
    pivot ← A[high]
    i ← low - 1                         // A[low..i] holds values ≤ pivot
    for j ← low to high - 1
        if A[j] ≤ pivot
            i ← i + 1
            exchange A[i] with A[j]
    exchange A[i + 1] with A[high]      // pivot lands after the smaller values
    return i + 1
`,
  keySteps: [
    "Take the last element of the range as the pivot",
    "Scan the range once, swapping each value that is less than or equal to the pivot into the left part",
    "Swap the pivot into the slot just after the left part; that is its final position",
    "Recursively sort the parts left and right of the pivot",
    "Stop when a range has fewer than two elements",
  ],
  procedures: {
    "QUICK-SORT": "quick_sort",
    PARTITION: "partition",
  },
  example: `quick_sort_wrapper([3, 6, 8, 10, 1, 2, 1]) -> [1, 1, 2, 3, 6, 8, 10]
  The pivot is the last element of the range. PARTITION moves everything <= pivot
  to the front, then drops the pivot right after them.

  range 0..6, pivot 1: only 1 <= 1
      [1, 1, 8, 10, 3, 2, 6]   pivot lands at index 1
      left part 0..0 is one element; sort 2..6
  range 2..6, pivot 6: 3 and 2 are <= 6
      [1, 1, 3, 2, 6, 10, 8]   pivot lands at index 4
  range 2..3, pivot 2: nothing smaller
      [1, 1, 2, 3, 6, 10, 8]   pivot lands at index 2
  range 5..6, pivot 8: nothing smaller
      [1, 1, 2, 3, 6, 8, 10]   pivot lands at index 5

  The first pivot, 1, was the smallest value, so that split was lopsided.
  Always lopsided splits (for example on sorted input) give the O(n^2) worst case.

arr = [5, 4, 3]
partition(arr, 0, 2) -> 0
list(arr) -> [3, 4, 5]
`,
  implementation: `def partition(arr, low, high):
    # Choose the rightmost element as pivot
    pivot = arr[high]
    
    # Index of smaller element
    i = low - 1
    
    for j in range(low, high):
        # If current element is smaller than or equal to pivot
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    
    # Place pivot at its correct position
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1

def quick_sort(arr, low, high):
    if low < high:
        # pi is partitioning index
        pi = partition(arr, low, high)
        
        # Sort elements before and after partition
        quick_sort(arr, low, pi - 1)
        quick_sort(arr, pi + 1, high)
    
    return arr

# Wrapper function
def quick_sort_wrapper(arr):
    return quick_sort(arr, 0, len(arr) - 1)`,
  category: "Sorting",
  difficulty: "Medium",
  keyPoints: [
    "Sorts in place",
    "Not stable (may change relative order of equal elements)",
    "Efficient for large datasets",
    "Performance depends on pivot selection",
  ],
  commonUseCases: [
    "Everyday sorting",
    "Large datasets",
    "Sorting data held in memory",
    "Applications with tight time limits",
  ],
  relatedPatterns: ["Merge Sort", "Heap Sort", "Insertion Sort"],
  tips: [
    "Choose a good pivot strategy (e.g., the median of three)",
    "Use insertion sort for small subarrays",
    "Consider using a random pivot to avoid the worst case",
    "Be careful with duplicate elements",
  ],
};

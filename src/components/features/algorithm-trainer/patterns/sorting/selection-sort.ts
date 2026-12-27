import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const selectionSortPattern: AlgorithmPattern = {
  title: "Selection Sort Algorithm",
  description:
    "Selection sort repeatedly finds the smallest element in the unsorted part of the array and swaps it to the front of that part, so the sorted prefix grows by one element per pass. It always makes n(n - 1)/2 comparisons, even on sorted input, and one swap per pass; this code swaps even when the minimum is already in place. The long distance swap makes it unstable.",
  timeComplexity: "O(n²)",
  spaceComplexity: "O(1)",
  pseudocode: `// Grow a sorted prefix by swapping in the minimum of the rest
SELECTION-SORT(A)
    n ← length(A)
    for i ← 0 to n - 1
        min_idx ← i
        for j ← i + 1 to n - 1
            if A[j] < A[min_idx]
                min_idx ← j
        exchange A[i] with A[min_idx]
    return A
`,
  keySteps: [
    "For each position i, scan A[i..n-1] for the index of the smallest value",
    "Swap that smallest value into position i",
    "A[0..i] is now sorted and never changes again",
    "The swap happens every round, even when the minimum is already at i",
  ],
  procedures: {
    "SELECTION-SORT": "selection_sort",
  },
  example: `selection_sort([64, 25, 12, 22, 11]) -> [11, 12, 22, 25, 64]

  i = 0: minimum of [64, 25, 12, 22, 11] is 11 at index 4, swap -> [11, 25, 12, 22, 64]
  i = 1: minimum of [25, 12, 22, 64] is 12 at index 2, swap     -> [11, 12, 25, 22, 64]
  i = 2: minimum of [25, 22, 64] is 22 at index 3, swap         -> [11, 12, 22, 25, 64]
  i = 3: minimum of [25, 64] is 25, already in place
  i = 4: one value left, already in place
`,
  implementation: `def selection_sort(arr):
    n = len(arr)
    
    # Traverse through all array elements
    for i in range(n):
        # Find the minimum element in remaining unsorted array
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        
        # Swap the found minimum element with the first element
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    
    return arr`,
  category: "Sorting",
  keyPoints: [
    "Simple and intuitive algorithm",
    "In-place sorting algorithm",
    "Not stable (may change relative order of equal elements)",
    "Makes minimum number of swaps",
  ],
  commonUseCases: [
    "Small data sets",
    "When minimizing swaps is important",
    "When memory writes are expensive",
    "Educational purposes",
  ],
  relatedPatterns: ["Bubble Sort", "Insertion Sort", "Heap Sort"],
  tips: [
    "It does at most one swap per pass, so it can suit small arrays where writes are expensive.",
    "Sorted input gives no speedup, because the comparison count is always n(n - 1)/2; insertion sort is faster on nearly sorted data.",
    "It is not stable: [2a, 2b, 1] becomes [1, 2b, 2a] after the first swap.",
    "Add `if min_idx != i` before the swap to skip swapping an element with itself.",
    "Finding the minimum with a heap instead of a linear scan turns this into heapsort, which runs in O(n log n).",
  ],
};

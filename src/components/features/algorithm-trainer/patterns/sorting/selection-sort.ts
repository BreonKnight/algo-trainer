import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const selectionSortPattern: AlgorithmPattern = {
  title: "Selection Sort Algorithm",
  description:
    "A simple sorting algorithm that divides the input into a sorted and an unsorted region, and iteratively shrinks the unsorted region by extracting the smallest element and moving it to the sorted region. It has the advantage of making the minimum number of swaps of any sorting algorithm.",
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
    "Use for small arrays (n < 50)",
    "Good choice when minimizing swaps is important",
    "Consider using a min-heap for better performance",
    "Can be used as a building block in more complex algorithms",
  ],
};

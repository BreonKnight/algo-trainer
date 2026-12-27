import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const insertionSortPattern: AlgorithmPattern = {
  title: "Insertion Sort Algorithm",
  description:
    "A simple sorting algorithm that builds the final sorted array one item at a time. It is much less efficient on large lists than more advanced algorithms such as quicksort, heapsort, or merge sort. However, insertion sort provides several advantages: it is simple to implement, efficient for small data sets, stable, in-place, and online.",
  timeComplexity: "O(n²) worst and average case, O(n) best case",
  spaceComplexity: "O(1)",
  pseudocode: `// A[0..i-1] is always sorted; insert A[i] into it
INSERTION-SORT(A)
    for i ← 1 to length(A) - 1
        key ← A[i]
        j ← i - 1
        while j ≥ 0 and A[j] > key
            A[j + 1] ← A[j]             // shift the larger value right
            j ← j - 1
        A[j + 1] ← key
    return A
`,
  keySteps: [
    "Treat A[0..i-1] as the sorted part, starting with i = 1",
    "Save A[i] as key",
    "Shift every value in the sorted part that is greater than key one slot right",
    "Write key into the gap left behind",
    "Repeat for each i up to the end",
  ],
  procedures: {
    "INSERTION-SORT": "insertion_sort",
  },
  example: `insertion_sort([12, 11, 13, 5, 6]) -> [5, 6, 11, 12, 13]

  i = 1, key = 11: shift 12 right       -> [11, 12, 13, 5, 6]
  i = 2, key = 13: 12 < 13, no shift    -> [11, 12, 13, 5, 6]
  i = 3, key = 5:  shift 13, 12, 11     -> [5, 11, 12, 13, 6]
  i = 4, key = 6:  shift 13, 12, 11     -> [5, 6, 11, 12, 13]

insertion_sort([1, 2, 3]) -> [1, 2, 3]
  Already sorted input never enters the while loop, so it runs in O(n).
`,
  implementation: `def insertion_sort(arr):
    # Traverse through 1 to len(arr)
    for i in range(1, len(arr)):
        key = arr[i]  # Current element to be inserted
        
        # Move elements of arr[0..i-1] that are greater than key
        # to one position ahead of their current position
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    
    return arr`,
  category: "Sorting",
  keyPoints: [
    "Simple and intuitive algorithm",
    "Stable sorting algorithm",
    "In-place sorting algorithm",
    "Efficient for small data sets",
  ],
  commonUseCases: [
    "Small data sets",
    "Nearly sorted data",
    "Online sorting",
    "Hybrid sorting algorithms",
  ],
  relatedPatterns: ["Selection Sort", "Bubble Sort", "Shell Sort"],
  tips: [
    "Use for small arrays (n < 50)",
    "Good choice when data is nearly sorted",
    "Consider using binary search for finding insertion point",
    "Can be used as a building block in more complex algorithms",
  ],
};

import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const bubbleSortPattern: AlgorithmPattern = {
  title: "Bubble Sort Algorithm",
  description:
    "A simple sorting algorithm that repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order. The pass through the list is repeated until the list is sorted. The algorithm gets its name from the way smaller elements 'bubble' to the top of the list.",
  timeComplexity: "O(n²) average and worst case, O(n) on already sorted input",
  spaceComplexity: "O(1)",
  pseudocode: `// Each pass bubbles the largest remaining value to the end
BUBBLE-SORT(A)
    n ← length(A)
    for i ← 0 to n - 1
        swapped ← false
        for j ← 0 to n - i - 2          // the last i values are already in place
            if A[j] > A[j + 1]
                exchange A[j] with A[j + 1]
                swapped ← true
        if not swapped
            break                       // no swaps means the array is sorted
    return A
`,
  keySteps: [
    "Walk the unsorted part comparing each pair of neighbors",
    "Swap a pair when the left value is greater than the right one",
    "After pass i, the last i + 1 values are in their final places, so the next pass stops one earlier",
    "Stop as soon as a pass makes no swaps",
  ],
  procedures: {
    "BUBBLE-SORT": "bubble_sort",
  },
  example: `bubble_sort([5, 1, 4, 2, 8]) -> [1, 2, 4, 5, 8]

  Pass i = 0 (compare j = 0..3):
    [5, 1, 4, 2, 8] -> [1, 5, 4, 2, 8]  (5 > 1, swap)
    [1, 5, 4, 2, 8] -> [1, 4, 5, 2, 8]  (5 > 4, swap)
    [1, 4, 5, 2, 8] -> [1, 4, 2, 5, 8]  (5 > 2, swap)
    [1, 4, 2, 5, 8] -> [1, 4, 2, 5, 8]  (5 < 8, no swap)

  Pass i = 1 (compare j = 0..2; 8 is already in place):
    [1, 4, 2, 5, 8] -> [1, 4, 2, 5, 8]  (1 < 4, no swap)
    [1, 4, 2, 5, 8] -> [1, 2, 4, 5, 8]  (4 > 2, swap)
    [1, 2, 4, 5, 8] -> [1, 2, 4, 5, 8]  (4 < 5, no swap)

  Pass i = 2 (compare j = 0..1):
    no swaps, so swapped stays false and the loop stops early
`,
  implementation: `def bubble_sort(arr):
    n = len(arr)
    
    # Traverse through all array elements
    for i in range(n):
        # Flag to optimize if no swaps occur
        swapped = False
        
        # Last i elements are already in place
        for j in range(0, n - i - 1):
            # Traverse the array from 0 to n-i-1
            # Swap if the element found is greater than the next element
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        
        # If no swapping occurred in this pass, array is sorted
        if not swapped:
            break
    
    return arr`,
  category: "Sorting",
  keyPoints: [
    "Simple and intuitive algorithm",
    "Stable sorting algorithm",
    "In-place sorting algorithm",
    "Can be optimized to detect if array is already sorted",
  ],
  commonUseCases: [
    "Educational purposes",
    "Small data sets",
    "Nearly sorted data",
    "When simplicity is more important than performance",
  ],
  relatedPatterns: ["Selection Sort", "Insertion Sort", "Cocktail Sort"],
  tips: [
    "The swapped flag ends the sort after the first pass with no swaps, so already sorted input takes a single pass.",
    "After pass i the largest i + 1 elements are in their final places, which is why the inner loop stops at n - i - 1.",
    "Swapping only when arr[j] > arr[j + 1] keeps equal elements in their original order, so the sort is stable.",
    "It sorts the list in place and also returns it, so the caller's list is changed.",
    "For small or nearly sorted lists insertion sort usually does fewer operations.",
  ],
};

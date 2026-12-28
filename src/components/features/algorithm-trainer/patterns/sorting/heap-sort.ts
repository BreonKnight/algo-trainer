import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const heapSortPattern: AlgorithmPattern = {
  title: "Heap Sort Algorithm",
  description:
    "A sorting algorithm that compares elements and uses a binary heap data structure. It divides the input into a sorted and an unsorted region, and iteratively shrinks the unsorted region by extracting the largest element and moving it to the sorted region.",
  timeComplexity: "O(n log n)",
  spaceComplexity: "O(log n) for the recursion in heapify",
  pseudocode: `HEAP-SORT(A)
    n ← length(A)
    for i ← ⌊n / 2⌋ - 1 downto 0          // build a max heap from the last parent up
        HEAPIFY(A, n, i)
    for i ← n - 1 downto 1
        exchange A[0] with A[i]           // move the current maximum to the end
        HEAPIFY(A, i, 0)                  // restore the heap on A[0..i-1]
    return A

// Sift A[i] down within the heap A[0..n-1]
HEAPIFY(A, n, i)
    largest ← i
    left ← 2i + 1
    right ← 2i + 2
    if left < n and A[left] > A[largest]
        largest ← left
    if right < n and A[right] > A[largest]
        largest ← right
    if largest ≠ i
        exchange A[i] with A[largest]
        HEAPIFY(A, n, largest)
`,
  keySteps: [
    "Build a max heap by calling HEAPIFY on every parent from index n // 2 - 1 down to 0",
    "HEAPIFY swaps a node with its larger child and continues down until the node is larger than both children",
    "Swap the root (the maximum) with the last element of the heap",
    "Shrink the heap by one and HEAPIFY the new root",
    "Repeat until the heap has one element",
  ],
  procedures: {
    "HEAP-SORT": "heap_sort",
    HEAPIFY: "heapify",
  },
  example: `heap_sort([4, 10, 3, 5, 1]) -> [1, 3, 4, 5, 10]

  Build the max heap (n = 5, parents are i = 1 and i = 0):
    HEAPIFY i = 1: 10 is already larger than 5 and 1   [4, 10, 3, 5, 1]
    HEAPIFY i = 0: swap 4 and 10, then 4 and 5         [10, 5, 3, 4, 1]

  Extract:
    i = 4: swap 10 to the end, sift 1 down    [5, 4, 3, 1, 10]
    i = 3: swap 5 to the end, sift 1 down     [4, 1, 3, 5, 10]
    i = 2: swap 4 to the end, 3 stays on top  [3, 1, 4, 5, 10]
    i = 1: swap 3 to the end                  [1, 3, 4, 5, 10]

arr = [1, 5, 3, 4, 10]
heapify(arr, 4, 0)
list(arr) -> [5, 4, 3, 1, 10]
  Only A[0..3] is the heap, so 10 at index 4 is left alone.
`,
  implementation: `def heapify(arr, n, i):
    largest = i  # Initialize largest as root
    left = 2 * i + 1  # left = 2*i + 1
    right = 2 * i + 2  # right = 2*i + 2
    
    # See if left child of root exists and is greater than root
    if left < n and arr[left] > arr[largest]:
        largest = left
    
    # See if right child of root exists and is greater than root
    if right < n and arr[right] > arr[largest]:
        largest = right
    
    # Change root if needed
    if largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]  # swap
        heapify(arr, n, largest)  # Heapify the root

def heap_sort(arr):
    n = len(arr)
    
    # Build a maxheap
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)
    
    # Extract elements one by one
    for i in range(n - 1, 0, -1):
        arr[i], arr[0] = arr[0], arr[i]  # swap
        heapify(arr, i, 0)
    
    return arr`,
  category: "Sorting",
  keyPoints: [
    "Sorts in place",
    "Not stable (may change relative order of equal elements)",
    "Guaranteed O(n log n) time complexity",
    "Uses binary heap data structure",
  ],
  commonUseCases: [
    "Priority queue implementation",
    "External sorting",
    "Systems with hard time limits",
    "Embedded systems",
  ],
  relatedPatterns: ["Binary Heap", "Priority Queue", "Selection Sort"],
  tips: [
    "A max heap gives ascending order: each step swaps the largest element to the end and shrinks the heap by one.",
    "Building the heap from index n // 2 - 1 down to 0 takes O(n), not O(n log n).",
    "This heapify is recursive and uses O(log n) stack; a while loop that follows the larger child makes the extra space O(1).",
    "Heap sort is O(n log n) even in the worst case but not stable, which is why introsort falls back to it when quicksort recurses too deep.",
  ],
};

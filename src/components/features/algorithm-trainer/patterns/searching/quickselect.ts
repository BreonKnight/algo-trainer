import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const quickselectPattern: AlgorithmPattern = {
  title: "Quickselect",
  description: "Efficient algorithm to find the k-th smallest element in an unsorted array",
  timeComplexity: "O(n) average, O(n²) worst case",
  spaceComplexity: "O(log n) average, O(n) worst case for the recursion stack",
  pseudocode: `// The kth smallest element (k counts from 1); A is reordered in place
QUICKSELECT(A, k)
    return SELECT(A, 0, length(A) - 1, k - 1)

// Find the element that belongs at index target once A[left‥right] is sorted
SELECT(A, left, right, target)
    if left = right
        return A[left]
    p ← a random index in [left, right]
    p ← PARTITION(A, left, right, p)    // the pivot is now at its sorted index p
    if target = p
        return A[p]
    else if target < p
        return SELECT(A, left, p - 1, target)
    else
        return SELECT(A, p + 1, right, target)

// Lomuto partition: values smaller than the pivot go to the left
PARTITION(A, left, right, p)
    pivot ← A[p]
    exchange A[p] with A[right]         // park the pivot at the end
    store ← left
    for i ← left to right - 1
        if A[i] < pivot
            exchange A[store] with A[i]
            store ← store + 1
    exchange A[right] with A[store]     // pivot moves to its final place
    return store
`,
  keySteps: [
    "Turn k into the index k - 1 that the answer has in sorted order",
    "Pick a random pivot in the current range and partition: smaller values go to its left",
    "If the pivot lands on the target index, return it",
    "Otherwise recurse only into the side that contains the target index",
    "A range of one element is the answer",
  ],
  procedures: {
    QUICKSELECT: "quickselect",
    SELECT: "select",
    PARTITION: "partition",
  },
  example: `  The pivot is random; seeding the generator makes this run repeatable.
random.seed(2)
arr = [3, 2, 1, 5, 4]
  k = 2, so the target index is 1 (the 2nd smallest once sorted)
  range [0, 4], pivot 3: smaller values go left -> [2, 1, 3, 5, 4], pivot lands at 2
    1 < 2, keep only the left part
  range [0, 1], pivot 2 -> [1, 2, 3, 5, 4], pivot lands at 1 = target
quickselect(arr, 2) -> 2
list(arr) -> [1, 2, 3, 5, 4]  (partly reordered in place)
  Other seeds pick other pivots, but the result is always 2.
quickselect([7, 10, 4, 3, 20, 15], 3) -> 7
  Only one side is searched each time, so the expected time is O(n), unlike quicksort's O(n log n).
`,
  implementation: `import random


def quickselect(arr, k):
    def partition(left, right, pivot_idx):
        pivot_val = arr[pivot_idx]
        # Move pivot to end
        arr[pivot_idx], arr[right] = arr[right], arr[pivot_idx]
        
        # Partition around pivot
        store_idx = left
        for i in range(left, right):
            if arr[i] < pivot_val:
                arr[store_idx], arr[i] = arr[i], arr[store_idx]
                store_idx += 1
        
        # Move pivot to final position
        arr[right], arr[store_idx] = arr[store_idx], arr[right]
        return store_idx
    
    def select(left, right, k_smallest):
        if left == right:
            return arr[left]
        
        # Choose random pivot
        pivot_idx = random.randint(left, right)
        
        # Partition and get pivot position
        pivot_idx = partition(left, right, pivot_idx)
        
        # Found the k-th smallest
        if k_smallest == pivot_idx:
            return arr[k_smallest]
        # Search in left partition
        elif k_smallest < pivot_idx:
            return select(left, pivot_idx - 1, k_smallest)
        # Search in right partition
        else:
            return select(pivot_idx + 1, right, k_smallest)
    
    return select(0, len(arr) - 1, k - 1)`,
  category: "Searching",
};

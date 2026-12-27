import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/pattern-types";

export const divideAndConquerPattern: AlgorithmPattern = {
  title: "Divide and Conquer",
  description:
    "A problem-solving approach that recursively breaks down a problem into smaller, more manageable subproblems until they become simple enough to solve directly. The solutions to the subproblems are then combined to solve the original problem.",
  timeComplexity: "Varies by algorithm, typically O(n log n) for sorting and searching algorithms",
  spaceComplexity:
    "Varies by algorithm, typically O(log n) for recursive algorithms due to the call stack",
  pseudocode: `// Merge sort returns a new sorted list
MERGE-SORT(arr)
    if length(arr) ≤ 1
        return arr                      // already sorted
    mid ← ⌊length(arr) / 2⌋
    left ← MERGE-SORT(arr[0..mid-1])    // divide and conquer each half
    right ← MERGE-SORT(arr[mid..end])
    return MERGE(left, right)           // combine

MERGE(left, right)
    result ← empty list
    i ← 0
    j ← 0
    while i < length(left) and j < length(right)
        if left[i] ≤ right[j]           // ≤ keeps equal items in order, so the sort is stable
            append left[i] to result
            i ← i + 1
        else
            append right[j] to result
            j ← j + 1
    append left[i..end] to result       // at most one of these is nonempty
    append right[j..end] to result
    return result
`,
  keySteps: [
    "Base case: a list with 0 or 1 elements is returned as it is",
    "Divide: split the list at mid = length // 2",
    "Conquer: sort each half with a recursive call",
    "Combine: merge the two sorted halves by repeatedly taking the smaller front element",
    "Append whatever is left of either half once the other runs out",
  ],
  procedures: {
    "MERGE-SORT": "merge_sort",
    MERGE: "merge",
  },
  example: `merge_sort([38, 27, 43, 3, 9, 82, 10]) -> [3, 9, 10, 27, 38, 43, 82]
  Divide at mid = len // 2:
    [38, 27, 43, 3, 9, 82, 10]          mid = 3
    [38, 27, 43] | [3, 9, 82, 10]       mids 1 and 2
    [38] | [27, 43] | [3, 9] | [82, 10]
    [38] | [27] | [43] | [3] | [9] | [82] | [10]

  Merges, in the order the recursion does them:
    [27] + [43]                  -> [27, 43]
    [38] + [27, 43]              -> [27, 38, 43]
    [3] + [9]                    -> [3, 9]
    [82] + [10]                  -> [10, 82]
    [3, 9] + [10, 82]            -> [3, 9, 10, 82]
    [27, 38, 43] + [3, 9, 10, 82] -> [3, 9, 10, 27, 38, 43, 82]
  log2(7) rounds up to 3 levels, each doing O(n) merge work: O(n log n).

merge([1, 4], [2, 3, 5]) -> [1, 2, 3, 4, 5]
merge_sort([]) -> []
`,
  implementation: `def merge_sort(arr):\n    # Base case: if the array has 0 or 1 elements, it's already sorted\n    if len(arr) <= 1:\n        return arr\n    \n    # Divide: split the array into two halves\n    mid = len(arr) // 2\n    left = arr[:mid]\n    right = arr[mid:]\n    \n    # Conquer: recursively sort the two halves\n    left = merge_sort(left)\n    right = merge_sort(right)\n    \n    # Combine: merge the sorted halves\n    return merge(left, right)\n\ndef merge(left, right):\n    result = []\n    i = j = 0\n    \n    # Compare elements from both arrays and merge them in sorted order\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            result.append(left[i])\n            i += 1\n        else:\n            result.append(right[j])\n            j += 1\n    \n    # Append any remaining elements\n    result.extend(left[i:])\n    result.extend(right[j:])\n    \n    return result\n\n# Example usage\narr = [38, 27, 43, 3, 9, 82, 10]\nsorted_arr = merge_sort(arr)\nprint(f"Sorted array: {sorted_arr}")`,
  category: "Divide and Conquer",
  difficulty: "Medium",
};

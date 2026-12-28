import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const slidingWindowPattern: AlgorithmPattern = {
  title: "Sliding Window Pattern",
  description:
    "A sliding window keeps a running result for a run of consecutive elements and updates it as the window moves, instead of recomputing it. This page finds the largest sum of any k consecutive elements: add the element entering the window and subtract the one leaving. It returns None when no window of size k fits, so that case cannot be mistaken for a real largest sum of 0.",
  timeComplexity: "O(n): one pass, with O(1) work per step",
  spaceComplexity: "O(1)",
  category: "Array",
  difficulty: "Medium",
  keyPoints: [
    "Maintains a window of elements that slides through the array",
    "Efficient for problems involving contiguous sequences",
    "The window can have a fixed size or a size that changes",
    "Often used for finding subarrays or substrings",
  ],
  commonUseCases: [
    "Finding maximum/minimum sum subarray of fixed size",
    "Finding longest substring with k distinct characters",
    "Finding smallest subarray with sum >= target",
    "Finding all anagrams in a string",
  ],
  pseudocode: `// Largest sum of any k consecutive elements (fixed size window)
SLIDING-WINDOW(A, k)
    if A is empty or k ≤ 0 or k > length(A)
        return NIL                              // no window of size k fits
    window_sum ← A[0] + A[1] + … + A[k - 1]     // first window
    max_sum ← window_sum
    for i ← k to length(A) - 1
        window_sum ← window_sum - A[i - k]      // element leaving on the left
        window_sum ← window_sum + A[i]          // element entering on the right
        max_sum ← max(max_sum, window_sum)
    return max_sum
`,
  keySteps: [
    "Return None when no window of size k fits: an empty array, k <= 0, or k larger than the array",
    "Sum the first k elements to get the first window",
    "Slide one step at a time: subtract the element that leaves and add the one that enters",
    "Keep the largest window sum seen and return it",
  ],
  procedures: {
    "SLIDING-WINDOW": "sliding_window",
  },
  example: `arr = [2, 1, 5, 1, 3, 2]
  k = 3, first window [2, 1, 5] = 8, max_sum = 8
  i = 3: drop 2, add 1 -> [1, 5, 1] = 7, max_sum = 8
  i = 4: drop 1, add 3 -> [5, 1, 3] = 9, max_sum = 9
  i = 5: drop 5, add 2 -> [1, 3, 2] = 6, max_sum = 9
sliding_window(arr, 3) -> 9
sliding_window([], 3) -> None
sliding_window([-2, 0], 1) -> 0
`,
  implementation: `def sliding_window(arr, k):
    # No window of size k fits, so there is no sum to report
    if not arr or k <= 0 or k > len(arr):
        return None
        
    window_sum = sum(arr[:k])
    max_sum = window_sum
    
    for i in range(k, len(arr)):
        # Remove first element of previous window
        window_sum -= arr[i-k]
        # Add last element of current window
        window_sum += arr[i]
        # Update max
        max_sum = max(max_sum, window_sum)
    
    return max_sum`,
  relatedPatterns: ["Two Pointers", "Prefix Sums", "Dynamic Programming"],
  tips: [
    "Consider both a window of fixed size and one whose size changes",
    "Be careful with window boundary conditions",
    "Use a hash map for tracking window elements when needed",
    "Consider using a deque for efficient min/max operations in window",
  ],
};

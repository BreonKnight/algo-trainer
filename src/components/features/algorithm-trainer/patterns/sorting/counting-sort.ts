import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const countingSortPattern: AlgorithmPattern = {
  title: "Counting Sort Algorithm",
  description:
    "A sorting algorithm that does not compare elements. It works by counting the occurrences of each element in the input array and using that information to place elements in their correct positions. It is particularly efficient when the range of input data is not significantly greater than the number of elements to be sorted.",
  timeComplexity: "O(n + k) where k is the range of input",
  spaceComplexity: "O(n + k)",
  pseudocode: `// Values are shifted by min(A), so negative integers work too
COUNTING-SORT(A)
    if A is empty
        return empty list
    min_val ← min(A)
    count[0..max(A) - min_val] ← 0
    for each x in A
        count[x - min_val] ← count[x - min_val] + 1
    for i ← 1 to length(count) - 1
        count[i] ← count[i] + count[i - 1]      // count[i] is now one past the last slot for value i
    output[0..length(A) - 1] ← 0
    for each x in A, from last to first          // right to left keeps it stable
        output[count[x - min_val] - 1] ← x
        count[x - min_val] ← count[x - min_val] - 1
    return output
`,
  keySteps: [
    "Return an empty list for empty input",
    "Make a count slot for every value from min to max",
    "Count how many times each value appears",
    "Turn the counts into running totals so each value knows where its block ends",
    "Walk the input from right to left, placing each value at its slot and decrementing it, which keeps the sort stable",
  ],
  procedures: {
    "COUNTING-SORT": "counting_sort",
  },
  example: `counting_sort([4, 2, 2, 8, 3, 3, 1]) -> [1, 2, 2, 3, 3, 4, 8]

  min = 1, max = 8, so count has 8 slots for the values 1..8
  counts:            [1, 2, 2, 1, 0, 0, 0, 1]
  running totals:    [1, 3, 5, 6, 6, 6, 6, 7]

  Place from the right end of the input:
    1 -> output[0]     [1, 0, 0, 0, 0, 0, 0]
    3 -> output[4]     [1, 0, 0, 0, 3, 0, 0]
    3 -> output[3]     [1, 0, 0, 3, 3, 0, 0]
    8 -> output[6]     [1, 0, 0, 3, 3, 0, 8]
    2 -> output[2]     [1, 0, 2, 3, 3, 0, 8]
    2 -> output[1]     [1, 2, 2, 3, 3, 0, 8]
    4 -> output[5]     [1, 2, 2, 3, 3, 4, 8]

counting_sort([-2, 3, 0, -2, 1]) -> [-2, -2, 0, 1, 3]
counting_sort([]) -> []
`,
  implementation: `def counting_sort(arr):
    if not arr:
        return []

    # Shift every value by the minimum so negative numbers work too
    min_val = min(arr)
    count = [0] * (max(arr) - min_val + 1)

    # Store count of each element
    for num in arr:
        count[num - min_val] += 1
    
    # Modify count array to store position of each element
    for i in range(1, len(count)):
        count[i] += count[i - 1]
    
    # Create output array
    output = [0] * len(arr)
    
    # Place elements in their correct positions
    for num in reversed(arr):
        output[count[num - min_val] - 1] = num
        count[num - min_val] -= 1
    
    return output`,
  category: "Sorting",
  keyPoints: [
    "Sorts without comparing elements",
    "Stable sorting algorithm",
    "Works best with small range of input values",
    "Linear time complexity when range is small",
  ],
  commonUseCases: [
    "Sorting integers with small range",
    "As a subroutine in radix sort",
    "Frequency counting",
    "Histogram generation",
  ],
  relatedPatterns: ["Radix Sort", "Bucket Sort", "Pigeonhole Sort"],
  tips: [
    "Use when the range of input is not significantly larger than the number of elements",
    "Consider memory usage for large ranges",
    "Good for sorting integers",
    "Can be modified to handle negative numbers",
  ],
};

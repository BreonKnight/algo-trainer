import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const kadanesAlgorithmPattern: AlgorithmPattern = {
  title: "Kadane's Algorithm Pattern",
  category: "Array",
  description:
    "A dynamic programming algorithm for finding the maximum subarray sum in a one-dimensional array.",
  timeComplexity: "O(n)",
  spaceComplexity: "O(1)",
  pseudocode: `// Largest sum of a contiguous subarray, and the subarray itself
KADANE(A)
    if A is empty
        return (0, [])
    current ← A[0]
    best ← A[0]
    start ← 0
    end ← 0
    temp_start ← 0                      // where the current run began
    for i ← 1 to length(A) - 1
        if A[i] > current + A[i]
            current ← A[i]              // start a new run at i
            temp_start ← i
        else
            current ← current + A[i]    // extend the current run
        if current > best
            best ← current
            start ← temp_start
            end ← i
    return (best, A[start‥end])

// Same scan without tracking the subarray
KADANE-SIMPLE(A)
    if A is empty
        return 0
    current ← A[0]
    best ← A[0]
    for each x in A[1‥length(A) - 1]
        current ← max(x, current + x)
        best ← max(best, current)
    return best
`,
  keySteps: [
    "Start both the running sum and the best sum at the first element",
    "At each element, either extend the current run or start a new run there, whichever gives the larger sum",
    "Remember where a new run starts so the best subarray can be returned",
    "Whenever the running sum beats the best, record it along with its start and end",
    "An empty array returns (0, []) from the first version and 0 from the simple one",
  ],
  procedures: {
    KADANE: "kadanes_algorithm",
    "KADANE-SIMPLE": "kadanes_algorithm_simple",
  },
  example: `arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
  start with current = best = -2
  i  A[i]  current  best  subarray so far
  1    1      1       1   [1]        (1 > -2 + 1, new run at 1)
  2   -3     -2       1   [1]
  3    4      4       4   [4]        (4 > -2 + 4, new run at 3)
  4   -1      3       4   [4]
  5    2      5       5   [4, -1, 2]
  6    1      6       6   [4, -1, 2, 1]
  7   -5      1       6   [4, -1, 2, 1]
  8    4      5       6   [4, -1, 2, 1]
kadanes_algorithm(arr) -> (6, [4, -1, 2, 1])
kadanes_algorithm_simple(arr) -> 6
kadanes_algorithm([-3, -1, -2]) -> (-1, [-1])  (all negative: the best is the largest single element)
`,
  implementation: `def kadanes_algorithm(arr):
    if not arr:
        return 0, []
    
    current_sum = max_sum = arr[0]
    start = end = temp_start = 0
    
    for i in range(1, len(arr)):
        if arr[i] > current_sum + arr[i]:
            current_sum = arr[i]
            temp_start = i
        else:
            current_sum = current_sum + arr[i]
        
        if current_sum > max_sum:
            max_sum = current_sum
            start = temp_start
            end = i
    
    return max_sum, arr[start:end+1]

def kadanes_algorithm_simple(arr):
    if not arr:
        return 0
    
    current_sum = max_sum = arr[0]
    
    for num in arr[1:]:
        current_sum = max(num, current_sum + num)
        max_sum = max(max_sum, current_sum)
    
    return max_sum`,
};

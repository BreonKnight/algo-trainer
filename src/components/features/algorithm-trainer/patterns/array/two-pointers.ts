import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const twoPointersPattern: AlgorithmPattern = {
  title: "Two Pointers Pattern",
  description:
    "A technique that uses two pointers to solve array-related problems efficiently, often moving them towards each other or in the same direction.",
  timeComplexity: "Usually O(n)",
  spaceComplexity: "Usually O(1)",
  category: "Array",
  difficulty: "Medium",
  keyPoints: [
    "Use two pointers to traverse the array",
    "Can move in opposite directions or same direction",
    "Often used for searching pairs or subarrays",
    "Efficient for sorted arrays",
  ],
  commonUseCases: [
    "Finding pairs that sum to a target",
    "Removing duplicates from sorted array",
    "Finding subarrays with specific properties",
    "Merging sorted arrays",
  ],
  pseudocode: `// Opposite ends: find two indices of a sorted array whose values add to target
TWO-POINTERS-OPPOSITE(A, target)
    left ← 0
    right ← length(A) - 1
    while left < right
        sum ← A[left] + A[right]
        if sum = target
            return [left, right]
        else if sum < target
            left ← left + 1             // need a bigger sum
        else
            right ← right - 1           // need a smaller sum
    return []                           // no pair found

// Same direction: remove duplicates from a sorted array in place
TWO-POINTERS-SAME-DIRECTION(A)
    if A is empty
        return 0
    slow ← 0                            // A[0‥slow] holds the unique values
    for fast ← 1 to length(A) - 1
        if A[fast] ≠ A[slow]
            slow ← slow + 1
            A[slow] ← A[fast]
    return slow + 1                     // number of unique values
`,
  keySteps: [
    "Opposite ends: start left at the first index and right at the last",
    "If the pair sums to the target, return both indices; if the sum is too small move left right, if too large move right left",
    "Stop when the pointers meet and return an empty list",
    "Same direction: slow marks the end of the unique prefix while fast scans ahead",
    "When fast finds a new value, advance slow and copy it there; return slow + 1",
  ],
  procedures: {
    "TWO-POINTERS-OPPOSITE": "two_pointers_opposite",
    "TWO-POINTERS-SAME-DIRECTION": "two_pointers_same_direction",
  },
  example: `  Opposite directions: a pair with a given sum in a sorted array
arr = [2, 7, 11, 15]
  target = 9
  left = 0, right = 3: 2 + 15 = 17 > 9, so right moves left
  left = 0, right = 2: 2 + 11 = 13 > 9, so right moves left
  left = 0, right = 1: 2 + 7 = 9, found
two_pointers_opposite(arr, 9) -> [0, 1]
two_pointers_opposite(arr, 100) -> []

  Same direction: remove duplicates from a sorted array in place
nums = [1, 1, 2, 3, 3, 3, 4]
  slow marks the end of the unique part; fast scans ahead
  fast = 1: 1 = nums[slow], skip
  fast = 2: 2 is new, slow = 1, nums[1] = 2
  fast = 3: 3 is new, slow = 2, nums[2] = 3
  fast = 4, 5: 3 again, skip
  fast = 6: 4 is new, slow = 3, nums[3] = 4
two_pointers_same_direction(nums) -> 4
list(nums) -> [1, 2, 3, 4, 3, 3, 4]  (only the first 4 slots matter; the tail keeps old values)
`,
  implementation: `def two_pointers_opposite(arr, target):
    left, right = 0, len(arr) - 1
    
    while left < right:
        curr_sum = arr[left] + arr[right]
        if curr_sum == target:
            return [left, right]
        elif curr_sum < target:
            left += 1
        else:
            right -= 1
    
    return []

def two_pointers_same_direction(arr):
    # Example: Remove duplicates
    if not arr:
        return 0
    
    slow = 0
    for fast in range(1, len(arr)):
        if arr[fast] != arr[slow]:
            slow += 1
            arr[slow] = arr[fast]
    
    return slow + 1`,
  relatedPatterns: ["Sliding Window", "Binary Search", "Merge Sort"],
  tips: [
    "Always check array bounds before moving pointers",
    "Consider edge cases (empty array, single element)",
    "For opposite direction, ensure pointers don't cross",
    "For same direction, consider if you need to maintain order",
  ],
};

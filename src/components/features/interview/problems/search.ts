import type { Problem } from "@/components/features/interview/problems/types";

export const searchProblems: Problem[] = [
  {
    id: "search-rotated",
    title: "Search a rotated sorted list",
    difficulty: "medium",
    pattern: "Binary Search",
    minutes: 25,
    prompt:
      "A sorted list of distinct integers was rotated at some unknown point, so [0, 1, 2, 4, 5] might now be [4, 5, 0, 1, 2].\n\nReturn the index of the target, or -1 if it is not in the list.",
    constraints: ["1 <= nums.length <= 5000", "Must run in O(log n) time."],
    functionName: { typescript: "searchRotated", python: "search_rotated" },
    starter: {
      typescript: "function searchRotated(nums: number[], target: number): number {\n  \n}\n",
      python: "def search_rotated(nums: list[int], target: int) -> int:\n    pass\n",
    },
    solution: {
      typescript: `function searchRotated(nums: number[], target: number): number {
  let low = 0;
  let high = nums.length - 1;
  while (low <= high) {
    const mid = (low + high) >> 1;
    if (nums[mid] === target) return mid;
    if (nums[low] <= nums[mid]) {
      if (nums[low] <= target && target < nums[mid]) high = mid - 1;
      else low = mid + 1;
    } else if (nums[mid] < target && target <= nums[high]) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}
`,
      python: `def search_rotated(nums: list[int], target: int) -> int:
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = (low + high) // 2
        if nums[mid] == target:
            return mid
        if nums[low] <= nums[mid]:
            if nums[low] <= target < nums[mid]:
                high = mid - 1
            else:
                low = mid + 1
        elif nums[mid] < target <= nums[high]:
            low = mid + 1
        else:
            high = mid - 1
    return -1
`,
    },
    tests: [
      { args: [[4, 5, 6, 7, 0, 1, 2], 0], expected: 4 },
      { args: [[4, 5, 6, 7, 0, 1, 2], 3], expected: -1 },
      { args: [[1], 0], expected: -1, hidden: true },
      { args: [[1], 1], expected: 0, hidden: true },
      { args: [[5, 1, 3], 5], expected: 0, hidden: true },
      { args: [[3, 1], 1], expected: 1, hidden: true },
      { args: [[6, 7, 1, 2, 3, 4, 5], 6], expected: 0, hidden: true },
    ],
  },
  {
    id: "eating-speed",
    title: "Slowest speed to finish on time",
    difficulty: "medium",
    pattern: "Binary Search on Answer",
    minutes: 25,
    prompt:
      "There are piles of bananas, and you have h hours. You pick an eating speed. Each hour you choose one pile and eat that many bananas from it; if the pile has fewer, you finish it and wait out the hour.\n\nReturn the smallest whole number speed that lets you finish every pile within h hours.",
    constraints: [
      "1 <= piles.length <= 10^4",
      "piles.length <= h <= 10^9",
      "1 <= piles[i] <= 10^9",
    ],
    functionName: { typescript: "minEatingSpeed", python: "min_eating_speed" },
    starter: {
      typescript: "function minEatingSpeed(piles: number[], h: number): number {\n  \n}\n",
      python: "def min_eating_speed(piles: list[int], h: int) -> int:\n    pass\n",
    },
    solution: {
      typescript: `function minEatingSpeed(piles: number[], h: number): number {
  let low = 1;
  let high = Math.max(...piles);
  while (low < high) {
    const speed = Math.floor((low + high) / 2);
    const hours = piles.reduce((total, pile) => total + Math.ceil(pile / speed), 0);
    if (hours <= h) high = speed;
    else low = speed + 1;
  }
  return low;
}
`,
      python: `def min_eating_speed(piles: list[int], h: int) -> int:
    low, high = 1, max(piles)
    while low < high:
        speed = (low + high) // 2
        hours = sum((pile + speed - 1) // speed for pile in piles)
        if hours <= h:
            high = speed
        else:
            low = speed + 1
    return low
`,
    },
    tests: [
      { args: [[3, 6, 7, 11], 8], expected: 4 },
      { args: [[30, 11, 23, 4, 20], 5], expected: 30 },
      { args: [[30, 11, 23, 4, 20], 6], expected: 23, hidden: true },
      { args: [[1], 1], expected: 1, hidden: true },
      { args: [[1000000000], 2], expected: 500000000, hidden: true },
      { args: [[312884470], 312884469], expected: 2, hidden: true },
    ],
  },
];

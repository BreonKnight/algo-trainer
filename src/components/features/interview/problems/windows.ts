import type { Problem } from "@/components/features/interview/problems/types";

export const windowProblems: Problem[] = [
  {
    id: "three-sum",
    title: "Triplets that sum to zero",
    difficulty: "medium",
    pattern: "Two Pointers",
    minutes: 25,
    prompt:
      "Given a list of integers, return every distinct triplet of values that adds up to zero.\n\nEach triplet uses three different positions. Return the triplets in any order; do not repeat a triplet.",
    constraints: ["3 <= nums.length <= 3000", "Aim for O(n^2) time."],
    functionName: { typescript: "threeSum", python: "three_sum" },
    comparison: "unorderedNested",
    starter: {
      typescript: "function threeSum(nums: number[]): number[][] {\n  \n}\n",
      python: "def three_sum(nums: list[int]) -> list[list[int]]:\n    pass\n",
    },
    solution: {
      typescript: `function threeSum(nums: number[]): number[][] {
  const sorted = [...nums].sort((a, b) => a - b);
  const result: number[][] = [];
  for (let i = 0; i < sorted.length - 2; i++) {
    if (i > 0 && sorted[i] === sorted[i - 1]) continue;
    let left = i + 1;
    let right = sorted.length - 1;
    while (left < right) {
      const sum = sorted[i] + sorted[left] + sorted[right];
      if (sum < 0) left++;
      else if (sum > 0) right--;
      else {
        result.push([sorted[i], sorted[left], sorted[right]]);
        while (left < right && sorted[left] === sorted[left + 1]) left++;
        left++;
        right--;
      }
    }
  }
  return result;
}
`,
      python: `def three_sum(nums: list[int]) -> list[list[int]]:
    nums = sorted(nums)
    result = []
    for i in range(len(nums) - 2):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        left, right = i + 1, len(nums) - 1
        while left < right:
            total = nums[i] + nums[left] + nums[right]
            if total < 0:
                left += 1
            elif total > 0:
                right -= 1
            else:
                result.append([nums[i], nums[left], nums[right]])
                while left < right and nums[left] == nums[left + 1]:
                    left += 1
                left += 1
                right -= 1
    return result
`,
    },
    tests: [
      {
        args: [[-1, 0, 1, 2, -1, -4]],
        expected: [
          [-1, -1, 2],
          [-1, 0, 1],
        ],
      },
      { args: [[0, 1, 1]], expected: [] },
      { args: [[0, 0, 0, 0]], expected: [[0, 0, 0]], hidden: true },
      {
        args: [[-2, 0, 1, 1, 2]],
        expected: [
          [-2, 0, 2],
          [-2, 1, 1],
        ],
        hidden: true,
      },
      { args: [[1, 2, -2, -1]], expected: [], hidden: true },
      {
        args: [[3, 0, -2, -1, 1, 2]],
        expected: [
          [-2, -1, 3],
          [-2, 0, 2],
          [-1, 0, 1],
        ],
        hidden: true,
      },
    ],
  },
  {
    id: "most-water",
    title: "Container with the most water",
    difficulty: "medium",
    pattern: "Two Pointers",
    minutes: 20,
    prompt:
      "Each number in the list is the height of a vertical wall, one unit apart. Pick two walls so that, together with the ground, they hold the most water.\n\nReturn that amount of water.",
    constraints: ["2 <= heights.length <= 10^5", "Aim for O(n) time."],
    functionName: { typescript: "maxWater", python: "max_water" },
    starter: {
      typescript: "function maxWater(heights: number[]): number {\n  \n}\n",
      python: "def max_water(heights: list[int]) -> int:\n    pass\n",
    },
    solution: {
      typescript: `function maxWater(heights: number[]): number {
  let left = 0;
  let right = heights.length - 1;
  let best = 0;
  while (left < right) {
    best = Math.max(best, Math.min(heights[left], heights[right]) * (right - left));
    if (heights[left] < heights[right]) left++;
    else right--;
  }
  return best;
}
`,
      python: `def max_water(heights: list[int]) -> int:
    left, right = 0, len(heights) - 1
    best = 0
    while left < right:
        best = max(best, min(heights[left], heights[right]) * (right - left))
        if heights[left] < heights[right]:
            left += 1
        else:
            right -= 1
    return best
`,
    },
    tests: [
      { args: [[1, 8, 6, 2, 5, 4, 8, 3, 7]], expected: 49 },
      { args: [[1, 1]], expected: 1 },
      { args: [[4, 3, 2, 1, 4]], expected: 16, hidden: true },
      { args: [[1, 2, 1]], expected: 2, hidden: true },
      { args: [[2, 3, 10, 5, 7, 8, 9]], expected: 36, hidden: true },
    ],
  },
  {
    id: "longest-unique-substring",
    title: "Longest substring without repeats",
    difficulty: "medium",
    pattern: "Sliding Window",
    minutes: 20,
    prompt:
      "Given a string, return the length of the longest substring in which no character appears twice.",
    constraints: ["0 <= s.length <= 5 * 10^4", "Aim for O(n) time."],
    functionName: { typescript: "longestUniqueSubstring", python: "longest_unique_substring" },
    starter: {
      typescript: "function longestUniqueSubstring(s: string): number {\n  \n}\n",
      python: "def longest_unique_substring(s: str) -> int:\n    pass\n",
    },
    solution: {
      typescript: `function longestUniqueSubstring(s: string): number {
  const lastSeen = new Map<string, number>();
  let start = 0;
  let best = 0;
  for (let i = 0; i < s.length; i++) {
    const previous = lastSeen.get(s[i]);
    if (previous !== undefined && previous >= start) start = previous + 1;
    lastSeen.set(s[i], i);
    best = Math.max(best, i - start + 1);
  }
  return best;
}
`,
      python: `def longest_unique_substring(s: str) -> int:
    last_seen = {}
    start = best = 0
    for i, ch in enumerate(s):
        if last_seen.get(ch, -1) >= start:
            start = last_seen[ch] + 1
        last_seen[ch] = i
        best = max(best, i - start + 1)
    return best
`,
    },
    tests: [
      { args: ["abcabcbb"], expected: 3 },
      { args: ["bbbbb"], expected: 1 },
      { args: ["pwwkew"], expected: 3, hidden: true },
      { args: [""], expected: 0, hidden: true },
      { args: ["dvdf"], expected: 3, hidden: true },
      { args: ["abba"], expected: 2, hidden: true },
    ],
  },
  {
    id: "character-replacement",
    title: "Longest run after k replacements",
    difficulty: "medium",
    pattern: "Sliding Window",
    minutes: 25,
    prompt:
      "Given an uppercase string and a number k, you may change up to k characters to any other uppercase letter.\n\nReturn the length of the longest substring made of a single repeated letter that you can get.",
    constraints: ["1 <= s.length <= 10^5", "0 <= k <= s.length"],
    functionName: { typescript: "characterReplacement", python: "character_replacement" },
    starter: {
      typescript: "function characterReplacement(s: string, k: number): number {\n  \n}\n",
      python: "def character_replacement(s: str, k: int) -> int:\n    pass\n",
    },
    solution: {
      typescript: `function characterReplacement(s: string, k: number): number {
  const counts = new Map<string, number>();
  let start = 0;
  let topCount = 0;
  let best = 0;
  for (let end = 0; end < s.length; end++) {
    const count = (counts.get(s[end]) ?? 0) + 1;
    counts.set(s[end], count);
    topCount = Math.max(topCount, count);
    while (end - start + 1 - topCount > k) {
      counts.set(s[start], counts.get(s[start])! - 1);
      start++;
    }
    best = Math.max(best, end - start + 1);
  }
  return best;
}
`,
      python: `from collections import Counter

def character_replacement(s: str, k: int) -> int:
    counts = Counter()
    start = top_count = best = 0
    for end, ch in enumerate(s):
        counts[ch] += 1
        top_count = max(top_count, counts[ch])
        while end - start + 1 - top_count > k:
            counts[s[start]] -= 1
            start += 1
        best = max(best, end - start + 1)
    return best
`,
    },
    tests: [
      { args: ["ABAB", 2], expected: 4 },
      { args: ["AABABBA", 1], expected: 4 },
      { args: ["AAAA", 0], expected: 4, hidden: true },
      { args: ["ABCDE", 1], expected: 2, hidden: true },
      { args: ["BAAAB", 2], expected: 5, hidden: true },
    ],
  },
];

import type { Problem } from "@/components/features/interview/problems/types";

export const arrayProblems: Problem[] = [
  {
    id: "pair-sum",
    title: "Pair sum",
    difficulty: "easy",
    pattern: "Hash Table",
    minutes: 15,
    prompt:
      "Given a list of integers and a target, return the indices of the two numbers that add up to the target, smaller index first.\n\nEvery input has exactly one answer, and you may not use the same element twice.",
    constraints: ["2 <= nums.length <= 10^4", "Aim for a single pass in O(n) time."],
    functionName: { typescript: "pairSum", python: "pair_sum" },
    starter: {
      typescript: "function pairSum(nums: number[], target: number): number[] {\n  \n}\n",
      python: "def pair_sum(nums: list[int], target: int) -> list[int]:\n    pass\n",
    },
    solution: {
      typescript: `function pairSum(nums: number[], target: number): number[] {
  const seen = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const partner = seen.get(target - nums[i]);
    if (partner !== undefined) return [partner, i];
    seen.set(nums[i], i);
  }
  return [];
}
`,
      python: `def pair_sum(nums: list[int], target: int) -> list[int]:
    seen = {}
    for i, n in enumerate(nums):
        if target - n in seen:
            return [seen[target - n], i]
        seen[n] = i
    return []
`,
    },
    tests: [
      { args: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { args: [[3, 2, 4], 6], expected: [1, 2] },
      { args: [[3, 3], 6], expected: [0, 1], hidden: true },
      { args: [[-1, -2, -3, -4, -5], -8], expected: [2, 4], hidden: true },
      { args: [[0, 4, 3, 0], 0], expected: [0, 3], hidden: true },
      { args: [[1, 5, 9, 14, 20], 34], expected: [3, 4], hidden: true },
    ],
  },
  {
    id: "group-anagrams",
    title: "Group anagrams",
    difficulty: "medium",
    pattern: "Hash Table",
    minutes: 25,
    prompt:
      "Given a list of lowercase words, group the words that are anagrams of each other.\n\nReturn the groups in any order, and the words inside a group in any order.",
    constraints: ["1 <= words.length <= 10^4", "0 <= words[i].length <= 100"],
    functionName: { typescript: "groupAnagrams", python: "group_anagrams" },
    comparison: "unorderedNested",
    starter: {
      typescript: "function groupAnagrams(words: string[]): string[][] {\n  \n}\n",
      python: "def group_anagrams(words: list[str]) -> list[list[str]]:\n    pass\n",
    },
    solution: {
      typescript: `function groupAnagrams(words: string[]): string[][] {
  const groups = new Map<string, string[]>();
  for (const word of words) {
    const key = [...word].sort().join("");
    const group = groups.get(key) ?? [];
    group.push(word);
    groups.set(key, group);
  }
  return [...groups.values()];
}
`,
      python: `from collections import defaultdict

def group_anagrams(words: list[str]) -> list[list[str]]:
    groups = defaultdict(list)
    for word in words:
        groups["".join(sorted(word))].append(word)
    return list(groups.values())
`,
    },
    tests: [
      {
        args: [["eat", "tea", "tan", "ate", "nat", "bat"]],
        expected: [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]],
      },
      { args: [[""]], expected: [[""]] },
      { args: [["a"]], expected: [["a"]], hidden: true },
      {
        args: [["abc", "bca", "cab", "xyz", "zyx", "q"]],
        expected: [["abc", "bca", "cab"], ["xyz", "zyx"], ["q"]],
        hidden: true,
      },
      { args: [["ab", "ba", "ab"]], expected: [["ab", "ba", "ab"]], hidden: true },
    ],
  },
  {
    id: "top-k-frequent",
    title: "Most frequent numbers",
    difficulty: "medium",
    pattern: "Heap Implementation",
    minutes: 25,
    prompt:
      "Given a list of integers and a number k, return the k values that appear most often, in any order.\n\nThe answer is always unique.",
    constraints: [
      "1 <= nums.length <= 10^5",
      "Do better than sorting the whole list: O(n log k) or O(n).",
    ],
    functionName: { typescript: "topKFrequent", python: "top_k_frequent" },
    comparison: "unordered",
    starter: {
      typescript: "function topKFrequent(nums: number[], k: number): number[] {\n  \n}\n",
      python: "def top_k_frequent(nums: list[int], k: int) -> list[int]:\n    pass\n",
    },
    solution: {
      typescript: `function topKFrequent(nums: number[], k: number): number[] {
  const counts = new Map<number, number>();
  for (const n of nums) counts.set(n, (counts.get(n) ?? 0) + 1);
  const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => []);
  for (const [value, count] of counts) buckets[count].push(value);
  const result: number[] = [];
  for (let count = buckets.length - 1; count > 0 && result.length < k; count--) {
    result.push(...buckets[count]);
  }
  return result.slice(0, k);
}
`,
      python: `import heapq
from collections import Counter

def top_k_frequent(nums: list[int], k: int) -> list[int]:
    counts = Counter(nums)
    return heapq.nlargest(k, counts, key=counts.get)
`,
    },
    tests: [
      { args: [[1, 1, 1, 2, 2, 3], 2], expected: [1, 2] },
      { args: [[4], 1], expected: [4] },
      { args: [[5, 5, 6, 6, 6, 7], 1], expected: [6], hidden: true },
      { args: [[-1, -1, 2, 2, 2, 3, 3, 3, 3], 2], expected: [3, 2], hidden: true },
      { args: [[1, 2, 2, 3, 3, 3, 4, 4, 4, 4], 3], expected: [4, 3, 2], hidden: true },
    ],
  },
  {
    id: "product-except-self",
    title: "Product of everything else",
    difficulty: "medium",
    pattern: "Prefix Sums",
    minutes: 25,
    prompt:
      "Given a list of integers, return a list where each position holds the product of every other element.\n\nDo it in O(n) time without using division.",
    constraints: ["2 <= nums.length <= 10^5", "Every product fits in a 32 bit integer."],
    functionName: { typescript: "productExceptSelf", python: "product_except_self" },
    starter: {
      typescript: "function productExceptSelf(nums: number[]): number[] {\n  \n}\n",
      python: "def product_except_self(nums: list[int]) -> list[int]:\n    pass\n",
    },
    solution: {
      typescript: `function productExceptSelf(nums: number[]): number[] {
  const result = new Array<number>(nums.length).fill(1);
  let prefix = 1;
  for (let i = 0; i < nums.length; i++) {
    result[i] = prefix;
    prefix *= nums[i];
  }
  let suffix = 1;
  for (let i = nums.length - 1; i >= 0; i--) {
    result[i] *= suffix;
    suffix *= nums[i];
  }
  return result;
}
`,
      python: `def product_except_self(nums: list[int]) -> list[int]:
    result = [1] * len(nums)
    prefix = 1
    for i, n in enumerate(nums):
        result[i] = prefix
        prefix *= n
    suffix = 1
    for i in range(len(nums) - 1, -1, -1):
        result[i] *= suffix
        suffix *= nums[i]
    return result
`,
    },
    tests: [
      { args: [[1, 2, 3, 4]], expected: [24, 12, 8, 6] },
      { args: [[-1, 1, 0, -3, 3]], expected: [0, 0, 9, 0, 0] },
      { args: [[2, 3]], expected: [3, 2], hidden: true },
      { args: [[0, 0]], expected: [0, 0], hidden: true },
      { args: [[5, 1, 1, 1]], expected: [1, 5, 5, 5], hidden: true },
    ],
  },
];

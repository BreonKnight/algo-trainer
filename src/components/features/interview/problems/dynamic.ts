import type { Problem } from "@/components/features/interview/problems/types";

export const dynamicProblems: Problem[] = [
  {
    id: "coin-change",
    title: "Fewest coins for an amount",
    difficulty: "medium",
    pattern: "Coin Change",
    minutes: 25,
    prompt:
      "Given coin values and an amount, return the fewest coins that add up to the amount. You have an unlimited supply of each coin.\n\nReturn -1 if the amount cannot be made.",
    constraints: ["1 <= coins.length <= 12", "0 <= amount <= 10^4"],
    functionName: { typescript: "fewestCoins", python: "fewest_coins" },
    starter: {
      typescript: "function fewestCoins(coins: number[], amount: number): number {\n  \n}\n",
      python: "def fewest_coins(coins: list[int], amount: int) -> int:\n    pass\n",
    },
    solution: {
      typescript: `function fewestCoins(coins: number[], amount: number): number {
  const best = new Array<number>(amount + 1).fill(Infinity);
  best[0] = 0;
  for (let total = 1; total <= amount; total++) {
    for (const coin of coins) {
      if (coin <= total) best[total] = Math.min(best[total], best[total - coin] + 1);
    }
  }
  return best[amount] === Infinity ? -1 : best[amount];
}
`,
      python: `def fewest_coins(coins: list[int], amount: int) -> int:
    best = [0] + [float("inf")] * amount
    for total in range(1, amount + 1):
        for coin in coins:
            if coin <= total:
                best[total] = min(best[total], best[total - coin] + 1)
    return -1 if best[amount] == float("inf") else best[amount]
`,
    },
    tests: [
      { args: [[1, 2, 5], 11], expected: 3 },
      { args: [[2], 3], expected: -1 },
      { args: [[1], 0], expected: 0, hidden: true },
      { args: [[186, 419, 83, 408], 6249], expected: 20, hidden: true },
      { args: [[2, 5, 10, 1], 27], expected: 4, hidden: true },
    ],
  },
  {
    id: "longest-increasing",
    title: "Longest increasing subsequence",
    difficulty: "medium",
    pattern: "Dynamic Programming",
    minutes: 25,
    prompt:
      "Given a list of integers, return the length of the longest subsequence whose values strictly increase. A subsequence keeps the original order but may skip elements.",
    constraints: ["1 <= nums.length <= 2500", "O(n^2) passes; O(n log n) is the follow up."],
    functionName: { typescript: "longestIncreasing", python: "longest_increasing" },
    starter: {
      typescript: "function longestIncreasing(nums: number[]): number {\n  \n}\n",
      python: "def longest_increasing(nums: list[int]) -> int:\n    pass\n",
    },
    solution: {
      typescript: `function longestIncreasing(nums: number[]): number {
  const tails: number[] = [];
  for (const n of nums) {
    let low = 0;
    let high = tails.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (tails[mid] < n) low = mid + 1;
      else high = mid;
    }
    tails[low] = n;
  }
  return tails.length;
}
`,
      python: `from bisect import bisect_left

def longest_increasing(nums: list[int]) -> int:
    tails = []
    for n in nums:
        i = bisect_left(tails, n)
        if i == len(tails):
            tails.append(n)
        else:
            tails[i] = n
    return len(tails)
`,
    },
    tests: [
      { args: [[10, 9, 2, 5, 3, 7, 101, 18]], expected: 4 },
      { args: [[0, 1, 0, 3, 2, 3]], expected: 4 },
      { args: [[7, 7, 7, 7]], expected: 1, hidden: true },
      { args: [[1]], expected: 1, hidden: true },
      { args: [[4, 10, 4, 3, 8, 9]], expected: 3, hidden: true },
    ],
  },
  {
    id: "word-break",
    title: "Split a string into dictionary words",
    difficulty: "medium",
    pattern: "Dynamic Programming",
    minutes: 25,
    prompt:
      "Given a string and a list of dictionary words, return true if the string can be split into a sequence of one or more dictionary words. Words may be reused.",
    constraints: ["0 <= s.length <= 300", "1 <= words.length <= 1000"],
    functionName: { typescript: "canSegment", python: "can_segment" },
    starter: {
      typescript: "function canSegment(s: string, words: string[]): boolean {\n  \n}\n",
      python: "def can_segment(s: str, words: list[str]) -> bool:\n    pass\n",
    },
    solution: {
      typescript: `function canSegment(s: string, words: string[]): boolean {
  const dictionary = new Set(words);
  const reachable = new Array<boolean>(s.length + 1).fill(false);
  reachable[0] = true;
  for (let end = 1; end <= s.length; end++) {
    for (let start = 0; start < end && !reachable[end]; start++) {
      reachable[end] = reachable[start] && dictionary.has(s.slice(start, end));
    }
  }
  return reachable[s.length];
}
`,
      python: `def can_segment(s: str, words: list[str]) -> bool:
    dictionary = set(words)
    reachable = [True] + [False] * len(s)
    for end in range(1, len(s) + 1):
        reachable[end] = any(reachable[start] and s[start:end] in dictionary for start in range(end))
    return reachable[len(s)]
`,
    },
    tests: [
      { args: ["applepenapple", ["apple", "pen"]], expected: true },
      { args: ["catsandog", ["cats", "dog", "sand", "and", "cat"]], expected: false },
      { args: ["catsanddog", ["cat", "cats", "and", "sand", "dog"]], expected: true, hidden: true },
      { args: ["a", ["b"]], expected: false, hidden: true },
      { args: ["aaaaaaa", ["aaaa", "aaa"]], expected: true, hidden: true },
      { args: ["", ["a"]], expected: true, hidden: true },
    ],
  },
];

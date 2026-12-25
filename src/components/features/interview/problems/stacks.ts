import type { Problem } from "@/components/features/interview/problems/types";

export const stackProblems: Problem[] = [
  {
    id: "valid-brackets",
    title: "Balanced brackets",
    difficulty: "easy",
    pattern: "Stack Implementation",
    minutes: 15,
    prompt:
      "Given a string made only of the characters ( ) [ ] { }, return true if every bracket is closed by the same type of bracket in the right order. An empty string is balanced.",
    constraints: ["0 <= s.length <= 10^4"],
    functionName: { typescript: "isBalanced", python: "is_balanced" },
    starter: {
      typescript: "function isBalanced(s: string): boolean {\n  \n}\n",
      python: "def is_balanced(s: str) -> bool:\n    pass\n",
    },
    solution: {
      typescript: `function isBalanced(s: string): boolean {
  const pairs: Record<string, string> = { ")": "(", "]": "[", "}": "{" };
  const stack: string[] = [];
  for (const ch of s) {
    if (ch in pairs) {
      if (stack.pop() !== pairs[ch]) return false;
    } else stack.push(ch);
  }
  return stack.length === 0;
}
`,
      python: `def is_balanced(s: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)
    return not stack
`,
    },
    tests: [
      { args: ["()[]{}"], expected: true },
      { args: ["(]"], expected: false },
      { args: ["([{}])"], expected: true, hidden: true },
      { args: ["(("], expected: false, hidden: true },
      { args: ["]"], expected: false, hidden: true },
      { args: [""], expected: true, hidden: true },
    ],
  },
  {
    id: "warmer-days",
    title: "Days until a warmer day",
    difficulty: "medium",
    pattern: "Monotonic Stack",
    minutes: 20,
    prompt:
      "Given a list of daily temperatures, return a list where each position holds how many days you have to wait for a warmer temperature. Use 0 when no warmer day comes.",
    constraints: ["1 <= temps.length <= 10^5", "Aim for O(n) time."],
    functionName: { typescript: "daysUntilWarmer", python: "days_until_warmer" },
    starter: {
      typescript: "function daysUntilWarmer(temps: number[]): number[] {\n  \n}\n",
      python: "def days_until_warmer(temps: list[int]) -> list[int]:\n    pass\n",
    },
    solution: {
      typescript: `function daysUntilWarmer(temps: number[]): number[] {
  const result = new Array<number>(temps.length).fill(0);
  const waiting: number[] = [];
  temps.forEach((temp, day) => {
    while (waiting.length && temps[waiting[waiting.length - 1]] < temp) {
      const earlier = waiting.pop()!;
      result[earlier] = day - earlier;
    }
    waiting.push(day);
  });
  return result;
}
`,
      python: `def days_until_warmer(temps: list[int]) -> list[int]:
    result = [0] * len(temps)
    waiting = []
    for day, temp in enumerate(temps):
        while waiting and temps[waiting[-1]] < temp:
            earlier = waiting.pop()
            result[earlier] = day - earlier
        waiting.append(day)
    return result
`,
    },
    tests: [
      { args: [[73, 74, 75, 71, 69, 72, 76, 73]], expected: [1, 1, 4, 2, 1, 1, 0, 0] },
      { args: [[30, 40, 50, 60]], expected: [1, 1, 1, 0] },
      { args: [[30, 60, 90]], expected: [1, 1, 0], hidden: true },
      { args: [[90, 80, 70]], expected: [0, 0, 0], hidden: true },
      { args: [[50, 50, 51]], expected: [2, 1, 0], hidden: true },
    ],
  },
  {
    id: "merge-intervals",
    title: "Merge overlapping intervals",
    difficulty: "medium",
    pattern: "Interval Scheduling",
    minutes: 20,
    prompt:
      "Given a list of [start, end] intervals in any order, merge every group that overlaps or touches and return the result sorted by start.",
    constraints: ["1 <= intervals.length <= 10^4", "start <= end"],
    functionName: { typescript: "mergeIntervals", python: "merge_intervals" },
    starter: {
      typescript: "function mergeIntervals(intervals: number[][]): number[][] {\n  \n}\n",
      python: "def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:\n    pass\n",
    },
    solution: {
      typescript: `function mergeIntervals(intervals: number[][]): number[][] {
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  const merged: number[][] = [];
  for (const [start, end] of sorted) {
    const last = merged[merged.length - 1];
    if (last && start <= last[1]) last[1] = Math.max(last[1], end);
    else merged.push([start, end]);
  }
  return merged;
}
`,
      python: `def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:
    merged = []
    for start, end in sorted(intervals):
        if merged and start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged
`,
    },
    tests: [
      {
        args: [
          [
            [1, 3],
            [2, 6],
            [8, 10],
            [15, 18],
          ],
        ],
        expected: [
          [1, 6],
          [8, 10],
          [15, 18],
        ],
      },
      {
        args: [
          [
            [1, 4],
            [4, 5],
          ],
        ],
        expected: [[1, 5]],
      },
      {
        args: [
          [
            [1, 4],
            [0, 4],
          ],
        ],
        expected: [[0, 4]],
        hidden: true,
      },
      {
        args: [
          [
            [1, 4],
            [2, 3],
          ],
        ],
        expected: [[1, 4]],
        hidden: true,
      },
      {
        args: [
          [
            [5, 6],
            [1, 2],
          ],
        ],
        expected: [
          [1, 2],
          [5, 6],
        ],
        hidden: true,
      },
      {
        args: [
          [
            [2, 3],
            [4, 5],
            [6, 7],
            [8, 9],
            [1, 10],
          ],
        ],
        expected: [[1, 10]],
        hidden: true,
      },
    ],
  },
];

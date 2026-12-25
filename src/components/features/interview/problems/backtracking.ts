import type { Problem } from "@/components/features/interview/problems/types";

const board = [
  ["A", "B", "C", "E"],
  ["S", "F", "C", "S"],
  ["A", "D", "E", "E"],
];

export const backtrackingProblems: Problem[] = [
  {
    id: "subsets",
    title: "Every subset",
    difficulty: "medium",
    pattern: "Backtracking",
    minutes: 20,
    prompt:
      "Given a list of distinct integers, return every possible subset, including the empty one, in any order.",
    constraints: ["0 <= nums.length <= 10"],
    functionName: { typescript: "subsets", python: "subsets" },
    comparison: "unorderedNested",
    starter: {
      typescript: "function subsets(nums: number[]): number[][] {\n  \n}\n",
      python: "def subsets(nums: list[int]) -> list[list[int]]:\n    pass\n",
    },
    solution: {
      typescript: `function subsets(nums: number[]): number[][] {
  const result: number[][] = [];
  const chosen: number[] = [];
  const explore = (index: number) => {
    if (index === nums.length) {
      result.push([...chosen]);
      return;
    }
    chosen.push(nums[index]);
    explore(index + 1);
    chosen.pop();
    explore(index + 1);
  };
  explore(0);
  return result;
}
`,
      python: `def subsets(nums: list[int]) -> list[list[int]]:
    result = [[]]
    for n in nums:
        result += [subset + [n] for subset in result]
    return result
`,
    },
    tests: [
      { args: [[1, 2, 3]], expected: [[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]] },
      { args: [[0]], expected: [[], [0]] },
      { args: [[]], expected: [[]], hidden: true },
      { args: [[4, 5]], expected: [[], [4], [5], [4, 5]], hidden: true },
    ],
  },
  {
    id: "combination-sum",
    title: "Combinations that reach a target",
    difficulty: "medium",
    pattern: "Backtracking",
    minutes: 25,
    prompt:
      "Given distinct positive integers and a target, return every unique combination that adds up to the target. A number may be used any number of times.\n\nReturn the combinations in any order.",
    constraints: ["1 <= candidates.length <= 30", "1 <= target <= 40"],
    functionName: { typescript: "combinationSum", python: "combination_sum" },
    comparison: "unorderedNested",
    starter: {
      typescript:
        "function combinationSum(candidates: number[], target: number): number[][] {\n  \n}\n",
      python:
        "def combination_sum(candidates: list[int], target: int) -> list[list[int]]:\n    pass\n",
    },
    solution: {
      typescript: `function combinationSum(candidates: number[], target: number): number[][] {
  const result: number[][] = [];
  const chosen: number[] = [];
  const explore = (start: number, remaining: number) => {
    if (remaining === 0) {
      result.push([...chosen]);
      return;
    }
    for (let i = start; i < candidates.length; i++) {
      if (candidates[i] > remaining) continue;
      chosen.push(candidates[i]);
      explore(i, remaining - candidates[i]);
      chosen.pop();
    }
  };
  explore(0, target);
  return result;
}
`,
      python: `def combination_sum(candidates: list[int], target: int) -> list[list[int]]:
    result = []

    def explore(start: int, remaining: int, chosen: list[int]) -> None:
        if remaining == 0:
            result.append(chosen[:])
            return
        for i in range(start, len(candidates)):
            if candidates[i] <= remaining:
                chosen.append(candidates[i])
                explore(i, remaining - candidates[i], chosen)
                chosen.pop()

    explore(0, target, [])
    return result
`,
    },
    tests: [
      { args: [[2, 3, 6, 7], 7], expected: [[2, 2, 3], [7]] },
      {
        args: [[2, 3, 5], 8],
        expected: [
          [2, 2, 2, 2],
          [2, 3, 3],
          [3, 5],
        ],
      },
      { args: [[2], 1], expected: [], hidden: true },
      { args: [[1], 2], expected: [[1, 1]], hidden: true },
      {
        args: [[3, 4, 5], 9],
        expected: [
          [3, 3, 3],
          [4, 5],
        ],
        hidden: true,
      },
    ],
  },
  {
    id: "word-search",
    title: "Find a word in a letter grid",
    difficulty: "medium",
    pattern: "Backtracking",
    minutes: 25,
    prompt:
      "Given a grid of letters and a word, return true if the word can be traced through cells that touch up, down, left or right. A cell may be used only once per word.",
    constraints: ["1 <= rows, cols <= 6", "1 <= word.length <= 15"],
    functionName: { typescript: "wordInGrid", python: "word_in_grid" },
    starter: {
      typescript: "function wordInGrid(board: string[][], word: string): boolean {\n  \n}\n",
      python: "def word_in_grid(board: list[list[str]], word: str) -> bool:\n    pass\n",
    },
    solution: {
      typescript: `function wordInGrid(board: string[][], word: string): boolean {
  const trace = (r: number, c: number, index: number): boolean => {
    if (index === word.length) return true;
    if (board[r]?.[c] !== word[index]) return false;
    board[r][c] = "#";
    const found =
      trace(r + 1, c, index + 1) ||
      trace(r - 1, c, index + 1) ||
      trace(r, c + 1, index + 1) ||
      trace(r, c - 1, index + 1);
    board[r][c] = word[index];
    return found;
  };
  return board.some((row, r) => row.some((_, c) => trace(r, c, 0)));
}
`,
      python: `def word_in_grid(board: list[list[str]], word: str) -> bool:
    rows, cols = len(board), len(board[0])

    def trace(r: int, c: int, index: int) -> bool:
        if index == len(word):
            return True
        if not (0 <= r < rows and 0 <= c < cols) or board[r][c] != word[index]:
            return False
        board[r][c] = "#"
        found = any(trace(nr, nc, index + 1) for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)))
        board[r][c] = word[index]
        return found

    return any(trace(r, c, 0) for r in range(rows) for c in range(cols))
`,
    },
    tests: [
      { args: [board, "ABCCED"], expected: true },
      { args: [board, "ABCB"], expected: false },
      { args: [board, "SEE"], expected: true, hidden: true },
      { args: [[["a"]], "a"], expected: true, hidden: true },
      {
        args: [
          [
            ["a", "b"],
            ["c", "d"],
          ],
          "abdc",
        ],
        expected: true,
        hidden: true,
      },
      { args: [[["a", "a"]], "aaa"], expected: false, hidden: true },
    ],
  },
  {
    id: "prefix-count",
    title: "Count words by prefix",
    difficulty: "medium",
    pattern: "Trie",
    minutes: 25,
    prompt:
      "Given a list of words and a list of prefixes, return how many words start with each prefix, in the same order as the prefixes. An empty prefix matches every word.\n\nBuild a trie so each prefix is answered in time proportional to its length.",
    constraints: ["0 <= words.length <= 10^4", "1 <= prefixes.length <= 10^4"],
    functionName: { typescript: "countByPrefix", python: "count_by_prefix" },
    starter: {
      typescript:
        "function countByPrefix(words: string[], prefixes: string[]): number[] {\n  \n}\n",
      python:
        "def count_by_prefix(words: list[str], prefixes: list[str]) -> list[int]:\n    pass\n",
    },
    solution: {
      typescript: `interface TrieNode {
  children: Map<string, TrieNode>;
  count: number;
}

function countByPrefix(words: string[], prefixes: string[]): number[] {
  const root: TrieNode = { children: new Map(), count: 0 };
  for (const word of words) {
    let node = root;
    node.count++;
    for (const ch of word) {
      if (!node.children.has(ch)) node.children.set(ch, { children: new Map(), count: 0 });
      node = node.children.get(ch)!;
      node.count++;
    }
  }
  return prefixes.map((prefix) => {
    let node: TrieNode | undefined = root;
    for (const ch of prefix) node = node?.children.get(ch);
    return node?.count ?? 0;
  });
}
`,
      python: `def count_by_prefix(words: list[str], prefixes: list[str]) -> list[int]:
    root = {"count": 0, "children": {}}
    for word in words:
        node = root
        node["count"] += 1
        for ch in word:
            node = node["children"].setdefault(ch, {"count": 0, "children": {}})
            node["count"] += 1
    result = []
    for prefix in prefixes:
        node = root
        for ch in prefix:
            node = node["children"].get(ch)
            if node is None:
                break
        result.append(node["count"] if node else 0)
    return result
`,
    },
    tests: [
      {
        args: [
          ["apple", "app", "apricot", "banana"],
          ["ap", "app", "b", "c"],
        ],
        expected: [3, 2, 1, 0],
      },
      { args: [["a"], ["a", ""]], expected: [1, 1] },
      {
        args: [
          ["car", "card", "care", "cat"],
          ["car", "ca", "card", "cards"],
        ],
        expected: [3, 4, 1, 0],
        hidden: true,
      },
      { args: [[], ["x"]], expected: [0], hidden: true },
    ],
  },
];

import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import tutorialsData from "@/data/tutorials.json";

interface Tutorial {
  id: string;
  title: string;
  description: string;
  videoUrl?: string;
  difficulty: string;
  duration: number;
  prerequisites: string[];
  implementations: { python: string; javascript: string };
  quiz: {
    id: string;
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  }[];
}

type Case = { py: string; js: string; expect: unknown };

const call = (py: string, js: string, args: unknown[], expected: unknown): Case => {
  const list = args.map((a) => JSON.stringify(a)).join(", ");
  const pyList = args
    .map((a) =>
      JSON.stringify(a)
        .replace(/\btrue\b/g, "True")
        .replace(/\bfalse\b/g, "False")
    )
    .join(", ");
  return { py: `${py}(${pyList})`, js: `${js}(${list})`, expect: expected };
};

const sortCases = (py: string, js: string) => [
  call(py, js, [[5, 2, 4, 6, 1, 3]], [1, 2, 3, 4, 5, 6]),
  call(py, js, [[]], []),
  call(py, js, [[3, 3, 1, 2, 1]], [1, 1, 2, 3, 3]),
  call(py, js, [[9, 8, 7, 6, 5, 4, 3, 2, 1, 0]], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]),
];

const chain = [[1, 2], [3], [3], []];
const weighted = [
  [0, 1, 4],
  [0, 2, 1],
  [2, 1, 2],
  [1, 3, 1],
  [2, 3, 5],
];
const undirected = [
  [0, 1, 1],
  [1, 2, 2],
  [0, 2, 3],
  [2, 3, 4],
  [1, 3, 5],
];

const cases: Record<string, Case[]> = {
  "bubble-sort": sortCases("bubble_sort", "bubbleSort"),
  "insertion-sort": sortCases("insertion_sort", "insertionSort"),
  "selection-sort": sortCases("selection_sort", "selectionSort"),
  "merge-sort": sortCases("merge_sort", "mergeSort"),
  "quick-sort": sortCases("quick_sort", "quickSort"),
  "heap-sort": sortCases("heap_sort", "heapSort"),
  "counting-sort": sortCases("counting_sort", "countingSort"),
  "binary-search": [
    call("binary_search", "binarySearch", [[1, 3, 5, 7, 9, 11], 7], 3),
    call("binary_search", "binarySearch", [[1, 3, 5, 7, 9, 11], 1], 0),
    call("binary_search", "binarySearch", [[1, 3, 5, 7, 9, 11], 11], 5),
    call("binary_search", "binarySearch", [[1, 3, 5, 7, 9, 11], 4], -1),
    call("binary_search", "binarySearch", [[], 4], -1),
  ],
  "breadth-first-search": [
    call("bfs", "bfs", [chain, 0], [0, 1, 2, 3]),
    call("bfs", "bfs", [[[1], [2], [0], []], 1], [1, 2, 0]),
  ],
  "depth-first-search": [
    call("dfs", "dfs", [chain, 0], [0, 1, 3, 2]),
    call("dfs", "dfs", [[[1], [2], [0], []], 1], [1, 2, 0]),
  ],
  "dijkstra-s-algorithm": [
    call("dijkstra", "dijkstra", [4, weighted, 0], [0, 3, 1, 4]),
    call("dijkstra", "dijkstra", [3, [[0, 1, 2]], 0], [0, 2, -1]),
  ],
  "bellman-ford-algorithm": [
    call("bellman_ford", "bellmanFord", [4, weighted, 0], [0, 3, 1, 4]),
    call(
      "bellman_ford",
      "bellmanFord",
      [
        3,
        [
          [0, 1, 4],
          [1, 2, -2],
          [0, 2, 3],
        ],
        0,
      ],
      [0, 4, 2]
    ),
    call(
      "bellman_ford",
      "bellmanFord",
      [
        3,
        [
          [0, 1, 1],
          [1, 2, -1],
          [2, 1, -1],
        ],
        0,
      ],
      null
    ),
  ],
  "floyd-warshall-algorithm": [
    call(
      "floyd_warshall",
      "floydWarshall",
      [
        3,
        [
          [0, 1, 4],
          [1, 2, 1],
          [0, 2, 7],
        ],
      ],
      [
        [0, 4, 5],
        [-1, 0, 1],
        [-1, -1, 0],
      ]
    ),
  ],
  "topological-sort": [
    call(
      "topological_sort",
      "topologicalSort",
      [
        4,
        [
          [0, 1],
          [0, 2],
          [1, 3],
          [2, 3],
        ],
      ],
      [0, 1, 2, 3]
    ),
    call(
      "topological_sort",
      "topologicalSort",
      [
        3,
        [
          [2, 0],
          [0, 1],
        ],
      ],
      [2, 0, 1]
    ),
    call(
      "topological_sort",
      "topologicalSort",
      [
        2,
        [
          [0, 1],
          [1, 0],
        ],
      ],
      []
    ),
  ],
  "kruskal-s-algorithm": [
    call("kruskal", "kruskal", [4, undirected], 7),
    call("kruskal", "kruskal", [1, []], 0),
  ],
  "prim-s-algorithm": [call("prim", "prim", [4, undirected], 7), call("prim", "prim", [1, []], 0)],
  "knapsack-problem": [
    call("knapsack", "knapsack", [[1, 3, 4, 5], [1, 4, 5, 7], 7], 9),
    call("knapsack", "knapsack", [[5], [10], 4], 0),
  ],
  "longest-common-subsequence": [
    call("lcs", "lcs", ["abcde", "ace"], 3),
    call("lcs", "lcs", ["abc", "def"], 0),
  ],
  "longest-increasing-subsequence": [
    call("lis", "lis", [[10, 9, 2, 5, 3, 7, 101, 18]], 4),
    call("lis", "lis", [[7, 7, 7]], 1),
    call("lis", "lis", [[]], 0),
  ],
  "coin-change-problem": [
    call("coin_change", "coinChange", [[1, 2, 5], 11], 3),
    call("coin_change", "coinChange", [[2], 3], -1),
    call("coin_change", "coinChange", [[1], 0], 0),
  ],
  "edit-distance": [
    call("edit_distance", "editDistance", ["horse", "ros"], 3),
    call("edit_distance", "editDistance", ["", "abc"], 3),
  ],
  "word-break-problem": [
    call("word_break", "wordBreak", ["leetcode", ["leet", "code"]], true),
    call("word_break", "wordBreak", ["catsandog", ["cats", "dog", "sand", "and", "cat"]], false),
  ],
  "kmp-algorithm": [
    call("kmp_search", "kmpSearch", ["abababca", "abab"], [0, 2]),
    call("kmp_search", "kmpSearch", ["aaaa", "aa"], [0, 1, 2]),
    call("kmp_search", "kmpSearch", ["abc", "d"], []),
  ],
  "rabin-karp-algorithm": [
    call("rabin_karp", "rabinKarp", ["abababca", "abab"], [0, 2]),
    call("rabin_karp", "rabinKarp", ["aaaa", "aa"], [0, 1, 2]),
    call("rabin_karp", "rabinKarp", ["abc", "d"], []),
  ],
  trie: [
    {
      py: '(lambda t: [t.insert("apple"), t.insert("app"), t.search("app"), t.search("ap"), t.starts_with("ap"), t.starts_with("b")][2:])(Trie())',
      js: '((t) => { t.insert("apple"); t.insert("app"); return [t.search("app"), t.search("ap"), t.startsWith("ap"), t.startsWith("b")]; })(new Trie())',
      expect: [true, false, true, false],
    },
  ],
  "union-find": [
    {
      py: "(lambda u: [u.union(0, 1), u.union(2, 3), u.union(1, 0), u.union(1, 3), u.find(0) == u.find(2), u.find(4) == u.find(0)])(UnionFind(5))",
      js: "((u) => [u.union(0, 1), u.union(2, 3), u.union(1, 0), u.union(1, 3), u.find(0) === u.find(2), u.find(4) === u.find(0)])(new UnionFind(5))",
      expect: [true, true, false, true, true, false],
    },
  ],
  "fenwick-tree": [
    {
      py: "(lambda f: [f.update(0, 5), f.update(3, 2), f.update(1, 1), f.prefix_sum(0), f.prefix_sum(2), f.prefix_sum(4)][3:])(FenwickTree(5))",
      js: "((f) => { f.update(0, 5); f.update(3, 2); f.update(1, 1); return [f.prefixSum(0), f.prefixSum(2), f.prefixSum(4)]; })(new FenwickTree(5))",
      expect: [5, 6, 8],
    },
  ],
  "segment-tree": [
    {
      py: "(lambda s: [s.query(0, 4), s.query(1, 3), s.update(2, 10), s.query(1, 3), s.query(2, 2)])(SegmentTree([1, 3, 5, 7, 9]))",
      js: "((s) => { const a = s.query(0, 4); const b = s.query(1, 3); s.update(2, 10); return [a, b, null, s.query(1, 3), s.query(2, 2)]; })(new SegmentTree([1, 3, 5, 7, 9]))",
      expect: [25, 15, null, 20, 10],
    },
  ],
};

const tutorials = Object.values(tutorialsData as unknown as Record<string, Tutorial[]>).flat();
const byId = new Map(tutorials.map((t) => [t.id, t]));

const runPython = (code: string, exprs: string[]) => {
  const dir = mkdtempSync(join(tmpdir(), "tutorial-"));
  const file = join(dir, "run.py");
  writeFileSync(file, `${code}\n\nimport json\nprint(json.dumps([${exprs.join(", ")}]))\n`);
  return JSON.parse(execFileSync("python3", ["-I", file], { encoding: "utf8", timeout: 20_000 }));
};

const runJavaScript = (code: string, exprs: string[]) =>
  new Function(`${code}\nreturn [${exprs.join(", ")}];`)();

describe("tutorials", () => {
  it("covers exactly the curated topics", () => {
    expect([...byId.keys()].sort()).toEqual(Object.keys(cases).sort());
    expect(tutorials.length).toBe(byId.size);
  });

  it.each(tutorials.map((t) => [t.id, t] as const))(
    "%s has real, well formed content",
    (_id, t) => {
      expect(t.description).not.toMatch(/This tutorial will cover/);
      expect(t.description.length).toBeGreaterThan(120);
      expect(t.title).not.toMatch(/'s Algorithm's/);
      expect(["beginner", "intermediate", "advanced"]).toContain(t.difficulty);
      for (const prerequisite of t.prerequisites) expect(byId.has(prerequisite)).toBe(true);
      if (t.videoUrl) expect(t.videoUrl).toMatch(/^https:\/\/www\.youtube\.com\/embed\/[\w-]{11}$/);
      expect(t.quiz.length).toBeGreaterThanOrEqual(3);
      expect(new Set(t.quiz.map((q) => q.id)).size).toBe(t.quiz.length);
      for (const q of t.quiz) {
        expect(q.correctAnswer).toBeGreaterThanOrEqual(0);
        expect(q.correctAnswer).toBeLessThan(q.options.length);
        expect(new Set(q.options).size).toBe(q.options.length);
        expect(q.explanation.length).toBeGreaterThan(20);
      }
    }
  );

  it("has unique descriptions", () => {
    expect(new Set(tutorials.map((t) => t.description)).size).toBe(tutorials.length);
  });

  it.each(Object.entries(cases))("the %s code works in Python and JavaScript", (id, list) => {
    const t = byId.get(id);
    expect(t).toBeDefined();
    const expected = list.map((c) => c.expect);
    expect(
      runPython(
        t!.implementations.python,
        list.map((c) => c.py)
      )
    ).toEqual(expected);
    expect(
      runJavaScript(
        t!.implementations.javascript,
        list.map((c) => c.js)
      )
    ).toEqual(expected);
  });

  it.each([
    ["bubble-sort", "time-complexity", "O(n²)"],
    ["merge-sort", "time-complexity", "O(n log n)"],
    ["binary-search", "time-complexity", "O(log n)"],
    ["heap-sort", "space-complexity", "O(1)"],
    ["dijkstra-s-algorithm", "time-complexity", "O((V + E) log V)"],
  ])("%s marks %s as %s", (id, quizId, answer) => {
    const q = byId.get(id)!.quiz.find((question) => question.id === quizId)!;
    expect(q.options[q.correctAnswer]).toBe(answer);
  });

  it("marks the answer its own code gives for questions the code can settle", () => {
    const settle: Record<string, string> = {
      "coin-change-problem/greedy": `
left, used = 6, 0
for coin in sorted([1, 3, 4], reverse=True):
    used += left // coin
    left %= coin
assert coin_change([1, 3, 4], 6) == 2
answer = str(used)`,
      "edit-distance/example": `answer = str(edit_distance("horse", "ros"))`,
      "kmp-algorithm/table": `
p = "abab"
table = [max(k for k in range(i + 1) if p[:k] == p[i + 1 - k : i + 1]) for i in range(len(p))]
assert kmp_search("abababab", p) == [0, 2, 4]
answer = str(table)`,
      "longest-common-subsequence/subsequence": `
hits = [o for o in options if lcs("abcde", o.strip('"')) == len(o.strip('"'))]
answer = hits[0] if len(hits) == 1 else None`,
      "union-find/return": `
groups = UnionFind(3)
groups.union(0, 1)
answer = str(groups.union(1, 0))`,
      "fenwick-tree/range": `
values = [5, -2, 7, 0, 3, 9]
tree = FenwickTree(len(values))
for i, v in enumerate(values):
    tree.update(i, v)
ok = all(
    tree.prefix_sum(r) - tree.prefix_sum(l - 1) == sum(values[l : r + 1])
    for l in range(len(values))
    for r in range(l, len(values))
)
answer = "prefix_sum(r) - prefix_sum(l - 1)" if ok else None`,
      "fenwick-tree/lowbit": `
ok = all((i & -i) == 1 << (len(bin(i)) - len(bin(i).rstrip("0"))) for i in range(1, 512))
answer = "The lowest set bit of i" if ok else None`,
    };
    const jobs = Object.entries(settle).map(([key, snippet]) => {
      const [id, questionId] = key.split("/");
      const t = byId.get(id)!;
      const q = t.quiz.find((question) => question.id === questionId)!;
      return {
        key,
        code: t.implementations.python,
        snippet,
        options: q.options,
        marked: q.options[q.correctAnswer],
      };
    });
    const script = `
import json, sys
jobs = json.load(sys.stdin)
out = {}
for job in jobs:
    scope = {"options": job["options"]}
    try:
        exec(job["code"], scope)
        exec(job["snippet"], scope)
        out[job["key"]] = scope.get("answer")
    except Exception as error:
        out[job["key"]] = f"error: {type(error).__name__}: {error}"
print(json.dumps(out))
`;
    const answers = JSON.parse(
      execFileSync("python3", ["-I", "-c", script], {
        input: JSON.stringify(jobs),
        encoding: "utf8",
      })
    ) as Record<string, string | null>;
    for (const job of jobs) expect(answers[job.key], job.key).toBe(job.marked);
  });

  it("does not count a copy of the input as in place when asking about space", () => {
    const misleading = tutorials.flatMap((t) =>
      /^\s+\w+ = list\(nums\)/m.test(t.implementations.python)
        ? t.quiz
            .filter((q) => /space|memory/i.test(q.question) && !/copy/i.test(q.question))
            .map((q) => `${t.id}: ${q.question}`)
        : []
    );
    expect(misleading).toEqual([]);
  });
});

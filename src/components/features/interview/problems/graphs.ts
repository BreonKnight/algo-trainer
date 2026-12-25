import type { Problem } from "@/components/features/interview/problems/types";

export const graphProblems: Problem[] = [
  {
    id: "count-islands",
    title: "Count the islands",
    difficulty: "medium",
    pattern: "Grid Traversal",
    minutes: 20,
    prompt:
      'The grid is a map of "1" (land) and "0" (water). An island is land connected up, down, left or right.\n\nReturn the number of islands.',
    constraints: ["1 <= rows, cols <= 300"],
    functionName: { typescript: "countIslands", python: "count_islands" },
    starter: {
      typescript: "function countIslands(grid: string[][]): number {\n  \n}\n",
      python: "def count_islands(grid: list[list[str]]) -> int:\n    pass\n",
    },
    solution: {
      typescript: `function countIslands(grid: string[][]): number {
  const rows = grid.length;
  const cols = grid[0].length;
  let islands = 0;
  const sink = (r: number, c: number) => {
    const stack = [[r, c]];
    grid[r][c] = "0";
    while (stack.length) {
      const [row, col] = stack.pop()!;
      for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nr = row + dr;
        const nc = col + dc;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === "1") {
          grid[nr][nc] = "0";
          stack.push([nr, nc]);
        }
      }
    }
  };
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === "1") {
        islands++;
        sink(r, c);
      }
    }
  }
  return islands;
}
`,
      python: `def count_islands(grid: list[list[str]]) -> int:
    rows, cols = len(grid), len(grid[0])
    islands = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != "1":
                continue
            islands += 1
            grid[r][c] = "0"
            stack = [(r, c)]
            while stack:
                row, col = stack.pop()
                for nr, nc in ((row + 1, col), (row - 1, col), (row, col + 1), (row, col - 1)):
                    if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == "1":
                        grid[nr][nc] = "0"
                        stack.append((nr, nc))
    return islands
`,
    },
    tests: [
      {
        args: [
          [
            ["1", "1", "1", "1", "0"],
            ["1", "1", "0", "1", "0"],
            ["1", "1", "0", "0", "0"],
            ["0", "0", "0", "0", "0"],
          ],
        ],
        expected: 1,
      },
      {
        args: [
          [
            ["1", "1", "0", "0", "0"],
            ["1", "1", "0", "0", "0"],
            ["0", "0", "1", "0", "0"],
            ["0", "0", "0", "1", "1"],
          ],
        ],
        expected: 3,
      },
      { args: [[["0"]]], expected: 0, hidden: true },
      {
        args: [
          [
            ["1", "0", "1"],
            ["0", "1", "0"],
            ["1", "0", "1"],
          ],
        ],
        expected: 5,
        hidden: true,
      },
      {
        args: [
          [
            ["1", "1", "1"],
            ["0", "1", "0"],
            ["1", "1", "1"],
          ],
        ],
        expected: 1,
        hidden: true,
      },
    ],
  },
  {
    id: "course-order",
    title: "Can every course be finished",
    difficulty: "medium",
    pattern: "Topological Sort",
    minutes: 25,
    prompt:
      "There are n courses numbered 0 to n - 1. Each pair [a, b] in prerequisites means you must take course b before course a.\n\nReturn true if it is possible to take every course.",
    constraints: ["1 <= n <= 2000", "0 <= prerequisites.length <= 5000"],
    functionName: { typescript: "canFinish", python: "can_finish" },
    starter: {
      typescript: "function canFinish(n: number, prerequisites: number[][]): boolean {\n  \n}\n",
      python: "def can_finish(n: int, prerequisites: list[list[int]]) -> bool:\n    pass\n",
    },
    solution: {
      typescript: `function canFinish(n: number, prerequisites: number[][]): boolean {
  const unlocks: number[][] = Array.from({ length: n }, () => []);
  const waitingOn = new Array<number>(n).fill(0);
  for (const [course, before] of prerequisites) {
    unlocks[before].push(course);
    waitingOn[course]++;
  }
  const ready = [...waitingOn.keys()].filter((course) => waitingOn[course] === 0);
  let taken = 0;
  while (ready.length) {
    const course = ready.pop()!;
    taken++;
    for (const next of unlocks[course]) {
      if (--waitingOn[next] === 0) ready.push(next);
    }
  }
  return taken === n;
}
`,
      python: `from collections import deque

def can_finish(n: int, prerequisites: list[list[int]]) -> bool:
    unlocks = [[] for _ in range(n)]
    waiting_on = [0] * n
    for course, before in prerequisites:
        unlocks[before].append(course)
        waiting_on[course] += 1
    ready = deque(c for c in range(n) if waiting_on[c] == 0)
    taken = 0
    while ready:
        course = ready.popleft()
        taken += 1
        for nxt in unlocks[course]:
            waiting_on[nxt] -= 1
            if waiting_on[nxt] == 0:
                ready.append(nxt)
    return taken == n
`,
    },
    tests: [
      { args: [2, [[1, 0]]], expected: true },
      {
        args: [
          2,
          [
            [1, 0],
            [0, 1],
          ],
        ],
        expected: false,
      },
      { args: [1, []], expected: true, hidden: true },
      {
        args: [
          4,
          [
            [1, 0],
            [2, 1],
            [3, 2],
          ],
        ],
        expected: true,
        hidden: true,
      },
      {
        args: [
          3,
          [
            [0, 1],
            [1, 2],
            [2, 0],
          ],
        ],
        expected: false,
        hidden: true,
      },
      {
        args: [
          5,
          [
            [1, 4],
            [2, 4],
            [3, 1],
            [3, 2],
          ],
        ],
        expected: true,
        hidden: true,
      },
    ],
  },
  {
    id: "rotting-oranges",
    title: "Minutes until every orange rots",
    difficulty: "medium",
    pattern: "BFS",
    minutes: 25,
    prompt:
      "Each cell of the grid is 0 (empty), 1 (fresh orange) or 2 (rotten orange). Every minute, each fresh orange next to a rotten one (up, down, left or right) rots.\n\nReturn the number of minutes until no fresh orange is left, or -1 if that never happens.",
    constraints: ["1 <= rows, cols <= 10"],
    functionName: { typescript: "minutesToRot", python: "minutes_to_rot" },
    starter: {
      typescript: "function minutesToRot(grid: number[][]): number {\n  \n}\n",
      python: "def minutes_to_rot(grid: list[list[int]]) -> int:\n    pass\n",
    },
    solution: {
      typescript: `function minutesToRot(grid: number[][]): number {
  let frontier: number[][] = [];
  let fresh = 0;
  grid.forEach((row, r) =>
    row.forEach((cell, c) => {
      if (cell === 2) frontier.push([r, c]);
      if (cell === 1) fresh++;
    })
  );
  let minutes = 0;
  while (frontier.length && fresh > 0) {
    const next: number[][] = [];
    for (const [r, c] of frontier) {
      for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        if (grid[nr]?.[nc] === 1) {
          grid[nr][nc] = 2;
          fresh--;
          next.push([nr, nc]);
        }
      }
    }
    frontier = next;
    minutes++;
  }
  return fresh === 0 ? minutes : -1;
}
`,
      python: `def minutes_to_rot(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    frontier = [(r, c) for r in range(rows) for c in range(cols) if grid[r][c] == 2]
    fresh = sum(row.count(1) for row in grid)
    minutes = 0
    while frontier and fresh:
        nxt = []
        for r, c in frontier:
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                    grid[nr][nc] = 2
                    fresh -= 1
                    nxt.append((nr, nc))
        frontier = nxt
        minutes += 1
    return minutes if fresh == 0 else -1
`,
    },
    tests: [
      {
        args: [
          [
            [2, 1, 1],
            [1, 1, 0],
            [0, 1, 1],
          ],
        ],
        expected: 4,
      },
      {
        args: [
          [
            [2, 1, 1],
            [0, 1, 1],
            [1, 0, 1],
          ],
        ],
        expected: -1,
      },
      { args: [[[0, 2]]], expected: 0, hidden: true },
      { args: [[[0]]], expected: 0, hidden: true },
      { args: [[[1]]], expected: -1, hidden: true },
      {
        args: [
          [
            [2, 1, 1],
            [1, 1, 1],
            [0, 1, 2],
          ],
        ],
        expected: 2,
        hidden: true,
      },
    ],
  },
  {
    id: "count-components",
    title: "Count connected groups",
    difficulty: "medium",
    pattern: "Union Find",
    minutes: 20,
    prompt:
      "There are n nodes numbered 0 to n - 1 and a list of undirected edges.\n\nReturn the number of connected groups. Try solving it with union find.",
    constraints: ["1 <= n <= 2000", "The same edge may be listed in both directions."],
    functionName: { typescript: "countComponents", python: "count_components" },
    starter: {
      typescript: "function countComponents(n: number, edges: number[][]): number {\n  \n}\n",
      python: "def count_components(n: int, edges: list[list[int]]) -> int:\n    pass\n",
    },
    solution: {
      typescript: `function countComponents(n: number, edges: number[][]): number {
  const parent = [...Array(n).keys()];
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  let groups = n;
  for (const [a, b] of edges) {
    const rootA = find(a);
    const rootB = find(b);
    if (rootA !== rootB) {
      parent[rootA] = rootB;
      groups--;
    }
  }
  return groups;
}
`,
      python: `def count_components(n: int, edges: list[list[int]]) -> int:
    parent = list(range(n))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    groups = n
    for a, b in edges:
        root_a, root_b = find(a), find(b)
        if root_a != root_b:
            parent[root_a] = root_b
            groups -= 1
    return groups
`,
    },
    tests: [
      {
        args: [
          5,
          [
            [0, 1],
            [1, 2],
            [3, 4],
          ],
        ],
        expected: 2,
      },
      {
        args: [
          5,
          [
            [0, 1],
            [1, 2],
            [2, 3],
            [3, 4],
          ],
        ],
        expected: 1,
      },
      { args: [3, []], expected: 3, hidden: true },
      { args: [1, []], expected: 1, hidden: true },
      {
        args: [
          6,
          [
            [0, 1],
            [2, 3],
            [4, 5],
            [1, 0],
          ],
        ],
        expected: 3,
        hidden: true,
      },
    ],
  },
  {
    id: "network-delay",
    title: "Time for a signal to reach everyone",
    difficulty: "medium",
    pattern: "Dijkstra's Algorithm",
    minutes: 30,
    prompt:
      "A network has n nodes labeled 1 to n. Each entry [u, v, w] in times is a one way link: a signal sent from u reaches v after w milliseconds.\n\nA signal starts at node k. Return how long it takes for every node to receive it, or -1 if some node never does.",
    constraints: ["1 <= n <= 100", "1 <= times.length <= 6000", "0 <= w <= 100"],
    functionName: { typescript: "networkDelay", python: "network_delay" },
    starter: {
      typescript:
        "function networkDelay(times: number[][], n: number, k: number): number {\n  \n}\n",
      python: "def network_delay(times: list[list[int]], n: int, k: int) -> int:\n    pass\n",
    },
    solution: {
      typescript: `function networkDelay(times: number[][], n: number, k: number): number {
  const links = new Map<number, [number, number][]>();
  for (const [u, v, w] of times) links.set(u, [...(links.get(u) ?? []), [v, w]]);
  const arrival = new Map<number, number>();
  const queue: [number, number][] = [[0, k]];
  while (queue.length) {
    queue.sort((a, b) => b[0] - a[0]);
    const [time, node] = queue.pop()!;
    if (arrival.has(node)) continue;
    arrival.set(node, time);
    for (const [next, w] of links.get(node) ?? []) {
      if (!arrival.has(next)) queue.push([time + w, next]);
    }
  }
  return arrival.size === n ? Math.max(...arrival.values()) : -1;
}
`,
      python: `import heapq
from collections import defaultdict

def network_delay(times: list[list[int]], n: int, k: int) -> int:
    links = defaultdict(list)
    for u, v, w in times:
        links[u].append((v, w))
    arrival = {}
    queue = [(0, k)]
    while queue:
        time, node = heapq.heappop(queue)
        if node in arrival:
            continue
        arrival[node] = time
        for nxt, w in links[node]:
            if nxt not in arrival:
                heapq.heappush(queue, (time + w, nxt))
    return max(arrival.values()) if len(arrival) == n else -1
`,
    },
    tests: [
      {
        args: [
          [
            [2, 1, 1],
            [2, 3, 1],
            [3, 4, 1],
          ],
          4,
          2,
        ],
        expected: 2,
      },
      { args: [[[1, 2, 1]], 2, 1], expected: 1 },
      { args: [[[1, 2, 1]], 2, 2], expected: -1, hidden: true },
      {
        args: [
          [
            [1, 2, 4],
            [1, 3, 1],
            [3, 2, 1],
          ],
          3,
          1,
        ],
        expected: 2,
        hidden: true,
      },
      {
        args: [
          [
            [1, 2, 1],
            [2, 3, 2],
            [1, 3, 4],
          ],
          3,
          1,
        ],
        expected: 3,
        hidden: true,
      },
    ],
  },
];

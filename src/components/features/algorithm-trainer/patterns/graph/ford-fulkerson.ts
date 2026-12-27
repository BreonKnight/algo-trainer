import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const fordFulkersonPattern: AlgorithmPattern = {
  title: "Ford-Fulkerson Algorithm",
  description:
    "Ford-Fulkerson finds the maximum flow from a source to a sink. While some path from source to sink still has spare capacity, it pushes as much flow along that path as the tightest edge allows, and adds the same amount of reverse capacity so a later path can undo it. This version finds each path with depth first search. Choosing shortest paths with breadth first search instead is the Edmonds-Karp algorithm, shown with Dinic's algorithm on the Network Flow page.",
  timeComplexity: "O(E * f), where f is the maximum flow (capacities must be integers)",
  spaceComplexity: "O(V^2) for the capacity matrix",
  tips: [
    "The capacity matrix is the residual graph: pushing flow along u to v lowers capacity[u][v] and raises capacity[v][u] so a later path can undo it.",
    "Each DFS scans a full matrix row per vertex, so one augmenting path costs O(V^2) and the total is O(V^2 * F), where F is the max flow value.",
    "With integer capacities every augmentation pushes at least 1 unit, so the loop ends; with irrational capacities Ford Fulkerson may never terminate.",
    "Finding the shortest augmenting path with BFS instead (Edmonds Karp) bounds the number of augmentations by O(V * E), independent of the capacities.",
    "add_edge uses +=, so parallel edges between the same pair simply add their capacities.",
  ],
  category: "Graph",
  pseudocode: `// c[u][v] is the residual capacity: what is still free from u to v.
// Vertices are 0 to n - 1.
ADD-EDGE(u, v, capacity)
    c[u][v] ← c[u][v] + capacity      // parallel edges add up

FORD-FULKERSON(s, t)
    maxFlow ← 0
    repeat
        visited[0‥n - 1] ← FALSE
        pushed ← AUGMENT(s, t, ∞, visited)
        if pushed = 0
            return maxFlow            // no augmenting path is left
        maxFlow ← maxFlow + pushed

// DFS for any path from u to t with free capacity; returns what it pushed
AUGMENT(u, t, flow, visited)
    if u = t
        return flow
    visited[u] ← TRUE
    for v ← 0 to n - 1
        if not visited[v] and c[u][v] > 0
            pushed ← AUGMENT(v, t, min(flow, c[u][v]), visited)
            if pushed > 0
                c[u][v] ← c[u][v] - pushed
                c[v][u] ← c[v][u] + pushed    // lets a later path undo this flow
                return pushed
    return 0
`,
  example: `net = FordFulkerson(6)
for u, v, c in [(0, 1, 16), (0, 2, 13), (1, 2, 10), (2, 1, 4), (1, 3, 12), (3, 2, 9), (2, 4, 14), (4, 3, 7), (3, 5, 20), (4, 5, 4)]:
    net.add_edge(u, v, c)
  Edges (from, to, capacity), source 0, sink 5.

  DFS paths, trying the lowest numbered vertex first:
  0, 1, 2, 4, 3, 5   bottleneck 7
  0, 1, 2, 4, 5      bottleneck 3
  0, 1, 3, 2, 4, 5   bottleneck 1
  0, 1, 3, 5         bottleneck 5
  0, 2, 1, 3, 5      bottleneck 6
  0, 2, 3, 5         bottleneck 1
    (2 to 3 is the reverse of the flow pushed on 3 to 2 earlier,
    so this path takes that flow back)
  No path is left. Total: 7 + 3 + 1 + 5 + 6 + 1 = 23

net.find_max_flow(0, 5) -> 23
`,
  implementation: `class FordFulkerson:
    """Maximum flow by repeatedly finding any augmenting path with DFS."""

    def __init__(self, vertices: int):
        self.vertices = vertices
        # capacity[u][v] is the capacity still left from u to v (the residual graph)
        self.capacity = [[0] * vertices for _ in range(vertices)]

    def add_edge(self, from_vertex: int, to_vertex: int, capacity: int) -> None:
        # += so that two edges between the same pair add their capacities
        self.capacity[from_vertex][to_vertex] += capacity

    def _augment(self, u: int, sink: int, flow: int, visited: list) -> int:
        """Push up to flow units from u to sink along one path; return the amount pushed."""
        if u == sink:
            return flow
        visited[u] = True
        for v in range(self.vertices):
            if not visited[v] and self.capacity[u][v] > 0:
                pushed = self._augment(v, sink, min(flow, self.capacity[u][v]), visited)
                if pushed > 0:
                    self.capacity[u][v] -= pushed
                    self.capacity[v][u] += pushed  # Lets a later path undo this flow
                    return pushed
        return 0

    def find_max_flow(self, source: int, sink: int) -> int:
        max_flow = 0
        while True:
            pushed = self._augment(source, sink, float("inf"), [False] * self.vertices)
            if pushed == 0:
                return max_flow  # No augmenting path is left
            max_flow += pushed


ff = FordFulkerson(6)
for u, v, c in [(0, 1, 16), (0, 2, 13), (1, 2, 10), (2, 1, 4), (1, 3, 12),
                (3, 2, 9), (2, 4, 14), (4, 3, 7), (3, 5, 20), (4, 5, 4)]:
    ff.add_edge(u, v, c)
print(ff.find_max_flow(0, 5))  # 23`,
  keySteps: [
    "Store capacities in a matrix that doubles as the residual graph",
    "Search for any path from source to sink with free capacity using DFS, trying lower numbered vertices first",
    "The amount pushed is the smallest residual capacity on the path (the bottleneck)",
    "Subtract it along the path and add it to each reverse edge so later paths can undo it",
    "Repeat until no path is found; the sum of the pushes is the maximum flow",
  ],
  procedures: {
    "ADD-EDGE": "add_edge",
    "FORD-FULKERSON": "find_max_flow",
    AUGMENT: "_augment",
  },
};

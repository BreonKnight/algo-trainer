import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const fordFulkersonPattern: AlgorithmPattern = {
  title: "Ford-Fulkerson Algorithm",
  description:
    "Ford-Fulkerson finds the maximum flow from a source to a sink. While some path from source to sink still has spare capacity, it pushes as much flow along that path as the tightest edge allows, and adds the same amount of reverse capacity so a later path can undo it. This version finds each path with depth first search. Choosing shortest paths with breadth first search instead is the Edmonds-Karp algorithm, shown with Dinic's algorithm on the Network Flow page.",
  timeComplexity: "O(E * f), where f is the maximum flow (capacities must be integers)",
  spaceComplexity: "O(V^2) for the capacity matrix",
  category: "Graph",
  pseudocode: `max_flow = 0
while DFS finds a path from source to sink using edges with capacity left:
    bottleneck = smallest remaining capacity on the path
    for each edge u -> v on the path:
        capacity[u][v] -= bottleneck
        capacity[v][u] += bottleneck   # reverse edge, so flow can be undone
    max_flow += bottleneck
return max_flow`,
  example: `Edges (from, to, capacity), source 0, sink 5:
(0,1,16) (0,2,13) (1,2,10) (2,1,4) (1,3,12)
(3,2,9) (2,4,14) (4,3,7) (3,5,20) (4,5,4)

DFS paths, trying the lowest numbered node first:
0 -> 1 -> 2 -> 4 -> 3 -> 5, bottleneck 7
0 -> 1 -> 2 -> 4 -> 5, bottleneck 3
0 -> 1 -> 3 -> 2 -> 4 -> 5, bottleneck 1
0 -> 1 -> 3 -> 5, bottleneck 5
0 -> 2 -> 1 -> 3 -> 5, bottleneck 6
0 -> 2 -> 3 -> 5, bottleneck 1 (2 -> 3 is the reverse of the
   flow pushed on 3 -> 2 earlier, so this path takes that flow back)
No path is left. Total: 7 + 3 + 1 + 5 + 6 + 1 = 23

ff.find_max_flow(0, 5) -> 23`,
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
    "Keep a residual capacity for every pair of nodes",
    "Find any path from source to sink with capacity left, using DFS",
    "Push the bottleneck amount along it and add reverse capacity",
    "Stop when no path is left; the total pushed is the maximum flow",
  ],
};

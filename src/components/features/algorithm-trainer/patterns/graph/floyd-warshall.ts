import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const floydWarshallPattern: AlgorithmPattern = {
  title: "Floyd-Warshall Algorithm",
  description:
    "Finds the shortest distance between every pair of vertices in a weighted directed graph. Negative edge weights are allowed, but if the graph has a negative cycle the function returns None. Every vertex must appear as a key in graph, even one with no outgoing edges.",
  timeComplexity: "O(V³)",
  spaceComplexity: "O(V²)",
  pseudocode: `// G.Adj[i] maps each neighbor j to the weight w(i, j)
FLOYD-WARSHALL(G)
    for each vertex i in G.V
        for each vertex j in G.V
            dist[i][j] ← ∞
    for each vertex i in G.V
        dist[i][i] ← 0
        for each (j, w) in G.Adj[i]
            dist[i][j] ← w
    // allow k as an intermediate stop, one vertex at a time
    for each vertex k in G.V
        for each vertex i in G.V
            for each vertex j in G.V
                if dist[i][k] + dist[k][j] < dist[i][j]
                    dist[i][j] ← dist[i][k] + dist[k][j]
    // a vertex that reaches itself at negative cost lies on a negative cycle
    for each vertex v in G.V
        if dist[v][v] < 0
            return NIL
    return dist
`,
  keySteps: [
    "Fill a distance table with infinity, 0 on the diagonal and the edge weights",
    "Take each vertex k in turn as an allowed intermediate stop",
    "For every pair (i, j), replace dist[i][j] with dist[i][k] + dist[k][j] when that is shorter",
    "After every k has been tried, the table holds all pairs shortest distances",
    "A negative value on the diagonal means a negative cycle, so return None",
  ],
  procedures: {
    "FLOYD-WARSHALL": "floyd_warshall",
  },
  example: `graph = {"A": {"B": 3, "C": 6}, "B": {"A": 3, "C": 2}, "C": {"A": 6, "B": 2}}

  Start:          A   B   C
             A    0   3   6
             B    3   0   2
             C    6   2   0

  k = A: going through A improves nothing (B to C via A is 3 + 6 = 9).
  k = B: A to C becomes A, B, C = 3 + 2 = 5, which beats 6 (and C to A likewise).
  k = C: nothing improves.

  Result:         A   B   C
             A    0   3   5
             B    3   0   2
             C    5   2   0

dist = floyd_warshall(graph)
dist.get("A") -> {"A": 0, "B": 3, "C": 5}
dist.get("C") -> {"A": 5, "B": 2, "C": 0}
`,
  implementation: `def floyd_warshall(graph):
    # Initialize distances from graph
    vertices = list(graph.keys())
    n = len(vertices)
    dist = {i: {j: float('infinity') for j in vertices} for i in vertices}
    
    # Set initial distances
    for i in vertices:
        dist[i][i] = 0
        for j, weight in graph[i].items():
            dist[i][j] = weight
    
    # Floyd-Warshall Algorithm
    for k in vertices:
        for i in vertices:
            for j in vertices:
                if dist[i][k] + dist[k][j] < dist[i][j]:
                    dist[i][j] = dist[i][k] + dist[k][j]
    
    # A vertex that can reach itself at negative cost lies on a negative cycle,
    # and then shortest distances are not defined
    if any(dist[v][v] < 0 for v in vertices):
        return None
    return dist`,
  category: "Graph",
};

import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const bellmanFordPattern: AlgorithmPattern = {
  title: "Bellman-Ford Algorithm",
  description:
    "Finds the shortest distance from a source vertex to every other vertex, and works with negative edge weights. It returns a dict of distances (infinity for unreachable vertices), or None if a negative cycle can be reached from the source.",
  timeComplexity: "O(V * E)",
  spaceComplexity: "O(V)",
  pseudocode: `// G.Adj[u] maps each neighbor v to the weight w(u, v).
// G.V holds every vertex, including ones that only appear as an edge target.
BELLMAN-FORD(G, s)
    for each vertex v in G.V
        dist[v] ← ∞
    dist[s] ← 0
    for i ← 1 to |G.V| - 1
        for each vertex u in G.V
            for each (v, w) in G.Adj[u]
                if dist[u] + w < dist[v]
                    dist[v] ← dist[u] + w          // relax edge (u, v)
    // one more pass: any edge that still improves lies on a negative cycle
    for each vertex u in G.V
        for each (v, w) in G.Adj[u]
            if dist[u] + w < dist[v]
                return NIL
    return dist
`,
  keySteps: [
    "Set every distance to infinity and the source to 0",
    "Relax every edge |V| - 1 times: if dist[u] + w < dist[v], lower dist[v]",
    "Make one more pass over the edges; if any edge still improves, a negative cycle is reachable",
    "Return None for a negative cycle, otherwise the distance map",
  ],
  procedures: {
    "BELLMAN-FORD": "bellman_ford",
  },
  example: `graph = {"A": {"B": -2, "C": 5}, "B": {"C": 4}, "C": {"D": -3}, "D": {}}
  Source: A. Negative weights are allowed (Dijkstra would not handle them).

  Relax every edge V - 1 = 3 times, visiting A, B, C, D in order:
  pass 1: B = -2, C = 5, then C = min(5, -2 + 4) = 2, then D = 2 - 3 = -1
  passes 2 and 3 change nothing
  A last pass finds no edge that still improves, so there is no negative cycle.

bellman_ford(graph, "A") -> {"A": 0, "B": -2, "C": 2, "D": -1}

cyclic = {"A": {"B": 1}, "B": {"C": -2}, "C": {"A": -1}}
  The cycle A, B, C, A has total weight 1 - 2 - 1 = -2, so distances keep falling.
bellman_ford(cyclic, "A") -> None
`,
  implementation: `def bellman_ford(graph, source):
    # Initialize distances
    # Every vertex, including ones that only appear as an edge target
    vertices = list(dict.fromkeys([*graph, *(v for edges in graph.values() for v in edges)]))
    distances = {vertex: float('infinity') for vertex in vertices}
    distances[source] = 0
    
    # Relax edges V-1 times
    V = len(vertices)
    for _ in range(V - 1):
        for u in graph:
            for v, weight in graph[u].items():
                if distances[u] + weight < distances[v]:
                    distances[v] = distances[u] + weight
    
    # Check for negative cycles
    for u in graph:
        for v, weight in graph[u].items():
            if distances[u] + weight < distances[v]:
                return None  # Negative cycle exists
    
    return distances`,
  category: "Gsraph",
};

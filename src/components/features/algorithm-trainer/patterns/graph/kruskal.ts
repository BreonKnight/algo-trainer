import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const kruskalPattern: AlgorithmPattern = {
  title: "Kruskal's Algorithm",
  description: "Find a minimum spanning tree in a weighted undirected graph",
  timeComplexity: "O(E log E)",
  spaceComplexity: "O(V)",
  pseudocode: `// G.Adj[u] maps each neighbor v to the weight w(u, v); G is undirected
KRUSKAL(G)
    edges ← empty list
    for each vertex u in G.V
        for each (v, w) in G.Adj[u]
            (a, b) ← (min(u, v), max(u, v))
            if (a, b) is not yet in edges        // list each undirected edge once,
                append (w, a, b) to edges        // even if it is stored one way only
    sort edges by weight
    UNION-FIND(G.V)
    mst ← empty list
    for each (w, u, v) in edges
        if FIND(u) ≠ FIND(v)                     // skip edges that would close a cycle
            UNION(u, v)
            append (u, v, w) to mst
    return mst

UNION-FIND(V)
    for each v in V
        parent[v] ← v
        rank[v] ← 0

FIND(x)
    if parent[x] ≠ x
        parent[x] ← FIND(parent[x])              // path compression
    return parent[x]

UNION(x, y)
    px ← FIND(x)
    py ← FIND(y)
    if px = py
        return
    if rank[px] < rank[py]
        exchange px with py
    parent[py] ← px                              // shorter tree under the taller
    if rank[px] = rank[py]
        rank[px] ← rank[px] + 1
`,
  keySteps: [
    "List every undirected edge once as (weight, u, v) with u < v, even when the input stores it in one direction only",
    "Sort the edges by weight",
    "Start a union find with every vertex in its own set",
    "Take each edge in order if its ends are in different sets, and union them",
    "Skip edges whose ends are already connected; the taken edges form the MST",
  ],
  procedures: {
    KRUSKAL: "kruskal",
    "UNION-FIND": "UnionFind",
    FIND: "find",
    UNION: "union",
  },
  example: `graph = {"A": {"B": 3, "D": 5}, "B": {"A": 3, "C": 4, "D": 1}, "C": {"B": 4, "D": 2}, "D": {"A": 5, "B": 1, "C": 2}}

      A --3-- B
      |     / |
      5   1   4
      | /     |
      D --2-- C

  Sort every edge by weight and take it unless both ends are already connected:
  B-D (1): take
  C-D (2): take
  A-B (3): take
  B-C (4): B and C are already connected through D, skip
  A-D (5): skip
  Total weight 1 + 2 + 3 = 6

kruskal(graph) -> [("B", "D", 1), ("C", "D", 2), ("A", "B", 3)]  (total weight 6)
`,
  implementation: `class UnionFind:
    def __init__(self, vertices):
        self.parent = {v: v for v in vertices}
        self.rank = {v: 0 for v in vertices}
    
    def find(self, item):
        if self.parent[item] != item:
            self.parent[item] = self.find(self.parent[item])
        return self.parent[item]
    
    def union(self, x, y):
        px, py = self.find(x), self.find(y)
        if px == py:
            return
        if self.rank[px] < self.rank[py]:
            px, py = py, px
        self.parent[py] = px
        if self.rank[px] == self.rank[py]:
            self.rank[px] += 1

def kruskal(graph):
    # Create edges list with weights
    # Collect each undirected edge once, even if it is stored in one direction only
    edges, seen, vertices = [], set(), set(graph)
    for u in graph:
        for v, weight in graph[u].items():
            vertices.add(v)
            a, b = (u, v) if u < v else (v, u)
            if (a, b) not in seen:
                seen.add((a, b))
                edges.append((weight, a, b))
    
    # Sort edges by weight
    edges.sort()
    
    # Initialize Union-Find
    uf = UnionFind(vertices)
    
    # Build MST
    mst = []
    for weight, u, v in edges:
        if uf.find(u) != uf.find(v):
            uf.union(u, v)
            mst.append((u, v, weight))
    
    return mst`,
  category: "Graph",
};

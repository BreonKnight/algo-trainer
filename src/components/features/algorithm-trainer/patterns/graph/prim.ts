import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const primPattern: AlgorithmPattern = {
  title: "Prim's Algorithm",
  description:
    "Find a minimum spanning tree in a weighted undirected graph starting from a source vertex",
  timeComplexity: "O((V + E) log V) with binary heap",
  spaceComplexity: "O(V + E)",
  pseudocode: `// Lazy Prim: the heap holds (weight, from, to) edges; edges into the tree are skipped
PRIM(G, start)
    mst ← empty list
    visited ← {start}
    H ← empty min heap
    for each (v, w) in G.Adj[start]
        INSERT(H, (w, start, v))
    while H ≠ ∅ and |visited| < |G.V|
        (w, u, v) ← EXTRACT-MIN(H)
        if v ∈ visited
            continue                          // both ends already in the tree
        visited ← visited ∪ {v}
        append (u, v, w) to mst
        for each (x, wx) in G.Adj[v]
            if x ∉ visited
                INSERT(H, (wx, v, x))
    return mst
`,
  keySteps: [
    "Start the tree at the given vertex and push all its edges on a min heap",
    "Pop the cheapest edge; skip it if its far end is already in the tree",
    "Otherwise add the far end and the edge to the tree",
    "Push the new vertex's edges to vertices not yet in the tree",
    "Stop when every vertex is in the tree or the heap is empty",
  ],
  procedures: {
    PRIM: "prim",
  },
  example: `graph = {"A": {"B": 2, "C": 4}, "B": {"A": 2, "C": 5, "D": 3}, "C": {"A": 4, "B": 5, "D": 1}, "D": {"B": 3, "C": 1}}

      A --2-- B
      |     / |
      4   5   3
      | /     |
      C --1-- D

  prim(graph, "A") grows one tree from A, always taking the cheapest edge
  that reaches a node not yet in the tree:

  tree {A}        heap: A-B 2, A-C 4                 take A-B (2)
  tree {A, B}     heap: B-D 3, A-C 4, B-C 5          take B-D (3)
  tree {A, B, D}  heap: D-C 1, A-C 4, B-C 5          take D-C (1)
  every node is in the tree, so the loop stops; total weight 6

prim(graph, "A") -> [("A", "B", 2), ("B", "D", 3), ("D", "C", 1)]  (total weight 6)
`,
  implementation: `from heapq import heappush, heappop

def prim(graph, start):
    # Initialize data structures
    mst = []
    visited = set([start])
    edges = []
    
    # Add edges from start vertex
    for to_vertex, weight in graph[start].items():
        heappush(edges, (weight, start, to_vertex))
    
    while edges and len(visited) < len(graph):
        weight, from_vertex, to_vertex = heappop(edges)
        
        if to_vertex in visited:
            continue
            
        visited.add(to_vertex)
        mst.append((from_vertex, to_vertex, weight))
        
        # Add new edges to heap
        for next_vertex, next_weight in graph[to_vertex].items():
            if next_vertex not in visited:
                heappush(edges, (next_weight, to_vertex, next_vertex))
    
    return mst`,
  category: "Graph",
};

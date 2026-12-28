import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const kahnsTopologicalSortPattern: AlgorithmPattern = {
  title: "Kahn's Topological Sort",
  description:
    "An algorithm for finding a topological ordering of vertices in a directed acyclic graph (DAG). It works by repeatedly removing vertices with no incoming edges and adding them to the topological order.",
  timeComplexity: "O(V + E) where V is the number of vertices and E is the number of edges",
  spaceComplexity: "O(V) for the array of incoming edge counts and the queue",
  tips: [
    "Kahn's algorithm detects a cycle by counting: if fewer than V vertices come out of the queue, the graph has a cycle, and this code returns None.",
    "add_edge(u, v) means u must come before v; vertices are numbered 0 to V - 1.",
    "Compute every in degree once before the main loop; each edge is then handled exactly once, for O(V + E) total.",
    "Use a deque so popleft is O(1); list.pop(0) costs O(V) per call.",
    "When several vertices have in degree 0 at the same time, any order among them is valid. Swap the deque for a heap to get the smallest order.",
  ],
  pseudocode: `// G has vertices 0 to n - 1; returns NIL if G has a cycle
KAHN-TOPOLOGICAL-SORT(G)
    for v ← 0 to n - 1
        inDegree[v] ← 0
    for u ← 0 to n - 1
        for each v in G.Adj[u]
            inDegree[v] ← inDegree[v] + 1
    Q ← ∅
    for v ← 0 to n - 1
        if inDegree[v] = 0
            ENQUEUE(Q, v)
    order ← empty list
    count ← 0
    while Q ≠ ∅
        u ← DEQUEUE(Q)
        append u to order
        count ← count + 1
        for each v in G.Adj[u]
            inDegree[v] ← inDegree[v] - 1     // remove edge (u, v)
            if inDegree[v] = 0
                ENQUEUE(Q, v)
    if count = n
        return order
    return NIL          // vertices on a cycle never reach in degree 0
`,
  example: `g = Graph(5)
for u, v in [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]]:
    g.add_edge(u, v)
      0 -> 1 -> 3 -> 4
      0 -> 2 -> 3

  In degrees: 0:0  1:1  2:1  3:2  4:1, so the queue starts as [0]
  dequeue 0: 1 and 2 drop to 0, queue [1, 2]           order [0]
  dequeue 1: 3 drops to 1                              order [0, 1]
  dequeue 2: 3 drops to 0, queue [3]                   order [0, 1, 2]
  dequeue 3: 4 drops to 0, queue [4]                   order [0, 1, 2, 3]
  dequeue 4                                            order [0, 1, 2, 3, 4]
  All 5 vertices were output, so there is no cycle.

g.topological_sort() -> [0, 1, 2, 3, 4]

c = Graph(3)
for u, v in [[0, 1], [1, 2], [2, 1]]:
    c.add_edge(u, v)
  1 and 2 point at each other, so neither ever reaches in degree 0.
c.topological_sort() -> None
`,
  implementation: `from collections import deque
from typing import Optional, List

class Graph:
    def __init__(self, vertices: int):
        self.vertices = vertices
        self.adj_list = [[] for _ in range(vertices)]
    
    def add_edge(self, from_vertex: int, to_vertex: int) -> None:
        self.adj_list[from_vertex].append(to_vertex)
    
    def topological_sort(self) -> Optional[List[int]]:
        # Count incoming edges for each vertex
        in_degree = [0] * self.vertices
        for i in range(self.vertices):
            for neighbor in self.adj_list[i]:
                in_degree[neighbor] += 1
        
        # Queue the vertices with no incoming edges
        queue = deque()
        for i in range(self.vertices):
            if in_degree[i] == 0:
                queue.append(i)
        
        # Process queue and build topological order
        order = []
        count = 0
        
        while queue:
            vertex = queue.popleft()
            order.append(vertex)
            count += 1
            
            # Each neighbor now has one fewer incoming edge
            for neighbor in self.adj_list[vertex]:
                in_degree[neighbor] -= 1
                if in_degree[neighbor] == 0:
                    queue.append(neighbor)
        
        # Check if we have a valid topological order
        return order if count == self.vertices else None`,
  category: "Graph",
  keySteps: [
    "Count the incoming edges (in degree) of every vertex",
    "Enqueue every vertex with in degree 0",
    "Dequeue a vertex, append it to the order, and lower the in degree of each of its neighbors",
    "Enqueue a neighbor as soon as its in degree reaches 0",
    "If fewer than n vertices were output, the graph has a cycle and the result is None",
  ],
  procedures: {
    "KAHN-TOPOLOGICAL-SORT": "topological_sort",
  },
};

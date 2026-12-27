import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const networkFlowPattern: AlgorithmPattern = {
  title: "Network Flow",
  description:
    "Algorithms for maximum flow: Ford-Fulkerson finds augmenting paths with DFS, Edmonds-Karp with BFS, and Dinic's pushes blocking flows through a level graph.",
  timeComplexity:
    "Dinic's: O(V²E), Edmonds-Karp: O(VE²), Ford-Fulkerson Algorithm: O(Ef) where f is the maximum flow",
  spaceComplexity: "O(V + E)",
  category: "Graph",
  pseudocode: `// G.Adj[u] is a list of edges e with e.to, e.cap (residual capacity) and
// e.rev, the index of its reverse edge in G.Adj[e.to]. Vertices are 0 to n - 1.
ADD-EDGE(u, v, cap)
    append edge (to v, cap, rev ← |G.Adj[v]|) to G.Adj[u]
    append edge (to u, 0, rev ← |G.Adj[u]| - 1) to G.Adj[v]    // reverse edge starts empty

// Dinic: BFS builds a level graph, then DFS pushes flow along it until blocked
DINIC(s, t)
    flow ← 0
    while BFS-LEVEL(s, t)
        ptr[0‥n - 1] ← 0
        repeat
            f ← DFS-FLOW(s, t, ∞)
            flow ← flow + f
        until f = 0
    return flow

BFS-LEVEL(s, t)
    level[0‥n - 1] ← -1
    level[s] ← 0
    Q ← {s}
    while Q ≠ ∅
        v ← DEQUEUE(Q)
        for each edge e in G.Adj[v]
            if e.cap > 0 and level[e.to] < 0
                level[e.to] ← level[v] + 1
                ENQUEUE(Q, e.to)
    return level[t] ≠ -1

DFS-FLOW(v, t, f)
    if v = t
        return f
    while ptr[v] < |G.Adj[v]|
        e ← G.Adj[v][ptr[v]]
        if e.cap > 0 and level[v] < level[e.to]
            d ← DFS-FLOW(e.to, t, min(f, e.cap))
            if d > 0
                e.cap ← e.cap - d
                G.Adj[e.to][e.rev].cap ← G.Adj[e.to][e.rev].cap + d
                return d
        ptr[v] ← ptr[v] + 1           // this edge is used up for the phase
    return 0

// Edmonds-Karp: always augment along a shortest path, found by BFS
EDMONDS-KARP(s, t)
    flow ← 0
    while BFS-PATH(s, t)
        pathFlow ← min of e.cap over the edges parent[] leads back from t to s
        for each edge e on that path
            e.cap ← e.cap - pathFlow
            G.Adj[e.to][e.rev].cap ← G.Adj[e.to][e.rev].cap + pathFlow
        flow ← flow + pathFlow
    return flow

BFS-PATH(s, t)
    parent[0‥n - 1] ← NIL             // parent[v] is the edge BFS used to reach v
    visited[0‥n - 1] ← FALSE
    visited[s] ← TRUE
    Q ← {s}
    while Q ≠ ∅
        v ← DEQUEUE(Q)
        for each edge e in G.Adj[v]
            if e.cap > 0 and not visited[e.to]
                visited[e.to] ← TRUE
                parent[e.to] ← e
                if e.to = t
                    return TRUE
                ENQUEUE(Q, e.to)
    return FALSE

// Ford-Fulkerson: augment along any path, found by DFS
FORD-FULKERSON(s, t)
    flow ← 0
    repeat
        parent[0‥n - 1] ← -1          // -1 means not visited in this search
        parent[s] ← -2
        f ← DFS-PATH(s, ∞)
        flow ← flow + f
    until f = 0
    return flow

DFS-PATH(v, minCap)
    if v = t
        return minCap
    for each edge e in G.Adj[v]
        if e.cap > 0 and parent[e.to] = -1
            parent[e.to] ← v
            f ← DFS-PATH(e.to, min(minCap, e.cap))
            if f > 0
                e.cap ← e.cap - f
                G.Adj[e.to][e.rev].cap ← G.Adj[e.to][e.rev].cap + f
                return f
    return 0
`,
  keySteps: [
    "Store every edge with a reverse edge of capacity 0, so pushed flow can later be undone",
    "Repeatedly find a source to sink path with free capacity and push its bottleneck amount",
    "Ford-Fulkerson finds any path with DFS; Edmonds-Karp finds a shortest path with BFS",
    "Dinic builds BFS levels, then pushes flow only along edges that go one level deeper, until the sink is unreachable",
    "All three stop when no path is left; the total pushed is the maximum flow",
  ],
  procedures: {
    "ADD-EDGE": "add_edge",
    DINIC: "dinic",
    "BFS-LEVEL": "bfs_level",
    "DFS-FLOW": "dfs_flow",
    "EDMONDS-KARP": "edmonds_karp",
    "BFS-PATH": "bfs",
    "FORD-FULKERSON": "ford_fulkerson",
    "DFS-PATH": "dfs",
  },
  example: `  Six nodes, source s = 0, sink t = 5. Each edge is (from, to, capacity).
  Each method changes the residual capacities, so each gets a fresh network.
edges = [[0, 1, 10], [0, 2, 10], [1, 2, 2], [1, 3, 4], [1, 4, 8], [2, 4, 9], [3, 5, 10], [4, 3, 6], [4, 5, 10]]

a = NetworkFlow(6)
for fr, to, cap in edges:
    a.add_edge(fr, to, cap)
a.dinic(0, 5) -> 19
  Phase 1, levels [0, 1, 1, 2, 2, 3]:
    0, 1, 3, 5 pushes 4;  0, 1, 4, 5 pushes 6;  0, 2, 4, 5 pushes 4
  Phase 2, levels [0, 3, 1, 3, 2, 4] (only 0 to 2 to 4 still has room):
    0, 2, 4, 3, 5 pushes 5
  Phase 3: BFS cannot reach 5, so the total is 4 + 6 + 4 + 5 = 19

b = NetworkFlow(6)
for fr, to, cap in edges:
    b.add_edge(fr, to, cap)
b.edmonds_karp(0, 5) -> 19
  Shortest paths first, so the same four paths as Dinic, one per BFS:
  0, 1, 3, 5 (4), then 0, 1, 4, 5 (6), then 0, 2, 4, 5 (4), then 0, 2, 4, 3, 5 (5)

c = NetworkFlow(6)
for fr, to, cap in edges:
    c.add_edge(fr, to, cap)
c.ford_fulkerson(0, 5) -> 19
  DFS takes the first edge with room, which can give longer paths:
  0, 1, 2, 4, 3, 5 (2), then 0, 1, 3, 5 (4), then 0, 1, 4, 3, 5 (4),
  then 0, 2, 1, 4, 5 (2, sent back along 2 to 1, undoing the flow on 1 to 2),
  then 0, 2, 4, 5 (7). Total 2 + 4 + 4 + 2 + 7 = 19

  Why no more fits: split the nodes into {0, 2} and {1, 3, 4, 5}.
  Every unit of flow must cross from the first group to the second, and the
  only edges that do are 0 to 1 (10) and 2 to 4 (9). That cut has capacity 19,
  so 19 is the maximum (max flow = min cut).
`,
  implementation: `from collections import deque
from typing import List, Optional

class Edge:
    def __init__(self, to: int, rev: int, capacity: int):
        self.to = to
        self.rev = rev
        self.capacity = capacity

class NetworkFlow:
    def __init__(self, n: int):
        self.size = n
        self.graph: List[List[Edge]] = [[] for _ in range(n)]
    
    def add_edge(self, fr: int, to: int, cap: int) -> None:
        forward = Edge(to, len(self.graph[to]), cap)
        backward = Edge(fr, len(self.graph[fr]), 0)
        self.graph[fr].append(forward)
        self.graph[to].append(backward)
    
    def bfs_level(self, s: int, t: int, level: List[int]) -> bool:
        level[:] = [-1] * self.size
        level[s] = 0
        q = deque([s])
        
        while q:
            v = q.popleft()
            for edge in self.graph[v]:
                if edge.capacity > 0 and level[edge.to] < 0:
                    level[edge.to] = level[v] + 1
                    q.append(edge.to)
        
        return level[t] != -1
    
    def dfs_flow(self, v: int, t: int, f: int, level: List[int], ptr: List[int]) -> int:
        if v == t:
            return f
        
        while ptr[v] < len(self.graph[v]):
            edge = self.graph[v][ptr[v]]
            if edge.capacity > 0 and level[v] < level[edge.to]:
                d = self.dfs_flow(edge.to, t, min(f, edge.capacity), level, ptr)
                if d > 0:
                    edge.capacity -= d
                    self.graph[edge.to][edge.rev].capacity += d
                    return d
            ptr[v] += 1
        
        return 0
    
    def dinic(self, s: int, t: int) -> int:
        flow = 0
        level = [0] * self.size
        ptr = [0] * self.size
        
        while self.bfs_level(s, t, level):
            ptr[:] = [0] * self.size
            while True:
                f = self.dfs_flow(s, t, float('inf'), level, ptr)
                if f == 0:
                    break
                flow += f
        
        return flow
    
    def edmonds_karp(self, s: int, t: int) -> int:
        flow = 0
        # parent[v] is the edge the BFS used to reach v, so the path is
        # retraced along exactly those edges (parallel edges included)
        parent: List[Optional[Edge]] = [None] * self.size

        def bfs() -> bool:
            parent[:] = [None] * self.size
            visited = [False] * self.size
            visited[s] = True
            q = deque([s])

            while q:
                v = q.popleft()
                for edge in self.graph[v]:
                    if edge.capacity > 0 and not visited[edge.to]:
                        visited[edge.to] = True
                        parent[edge.to] = edge
                        if edge.to == t:
                            return True
                        q.append(edge.to)

            return False

        while bfs():
            path_flow = float('inf')
            v = t
            while v != s:
                edge = parent[v]
                path_flow = min(path_flow, edge.capacity)
                v = self.graph[edge.to][edge.rev].to

            v = t
            while v != s:
                edge = parent[v]
                edge.capacity -= path_flow
                reverse = self.graph[edge.to][edge.rev]
                reverse.capacity += path_flow
                v = reverse.to

            flow += path_flow
        
        return flow
    
    def ford_fulkerson(self, s: int, t: int) -> int:
        flow = 0
        parent = [-1] * self.size
        
        def dfs(v: int, min_cap: int) -> int:
            if v == t:
                return min_cap
            
            for edge in self.graph[v]:
                if edge.capacity > 0 and parent[edge.to] == -1:
                    parent[edge.to] = v
                    f = dfs(edge.to, min(min_cap, edge.capacity))
                    if f > 0:
                        edge.capacity -= f
                        self.graph[edge.to][edge.rev].capacity += f
                        return f
            
            return 0
        
        while True:
            parent[:] = [-1] * self.size
            parent[s] = -2
            f = dfs(s, float('inf'))
            if f == 0:
                break
            flow += f
        
        return flow

# Example usage
n = 6  # Number of vertices
s = 0  # Source
t = 5  # Sink

# Add edges (from, to, capacity)
edges = [
    (0, 1, 10),
    (0, 2, 10),
    (1, 2, 2),
    (1, 3, 4),
    (1, 4, 8),
    (2, 4, 9),
    (3, 5, 10),
    (4, 3, 6),
    (4, 5, 10)
]

# Each algorithm changes the residual capacities, so give each a fresh network
def build_network() -> NetworkFlow:
    nf = NetworkFlow(n)
    for fr, to, cap in edges:
        nf.add_edge(fr, to, cap)
    return nf

print(f"Dinic's algorithm max flow: {build_network().dinic(s, t)}")  # 19
print(f"Edmonds-Karp max flow: {build_network().edmonds_karp(s, t)}")  # 19
print(f"Ford-Fulkerson max flow: {build_network().ford_fulkerson(s, t)}")  # 19`,
};

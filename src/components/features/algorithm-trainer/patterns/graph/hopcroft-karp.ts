import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const hopcroftKarpPattern: AlgorithmPattern = {
  title: "Hopcroft-Karp's Algorithm",
  description:
    "An algorithm that finds the maximum matching in a bipartite graph. It's more efficient than the Ford-Fulkerson algorithm for bipartite matching problems, with a time complexity of O(√V * E) where V is the number of vertices and E is the number of edges.",
  timeComplexity: "O(√V * E) where V is the number of vertices and E is the number of edges",
  spaceComplexity: "O(V + E) for storing the graph and matching information",
  pseudocode: `// Left vertices 0 to L - 1, right vertices 0 to R - 1; -1 means unmatched.
// dist[u] is the BFS layer of left vertex u.
ADD-EDGE(u, v)
    append v to Adj[u]

HOPCROFT-KARP()
    matching ← 0
    while BFS()                            // one phase per BFS
        for u ← 0 to L - 1
            if leftMatch[u] = -1 and DFS(u)
                matching ← matching + 1
    return matching

// Layer the left vertices by alternating path length from the free ones.
// Returns TRUE if some free right vertex can be reached
BFS()
    Q ← ∅
    for u ← 0 to L - 1
        if leftMatch[u] = -1
            dist[u] ← 0
            ENQUEUE(Q, u)
        else
            dist[u] ← ∞
    found ← FALSE
    while Q ≠ ∅
        u ← DEQUEUE(Q)
        for each v in Adj[u]
            w ← rightMatch[v]
            if w = -1
                found ← TRUE
            else if dist[w] = ∞
                dist[w] ← dist[u] + 1
                ENQUEUE(Q, w)
    return found

// Find an augmenting path from u that only steps one layer deeper
DFS(u)
    for each v in Adj[u]
        w ← rightMatch[v]
        if w = -1 or (dist[w] = dist[u] + 1 and DFS(w))
            leftMatch[u] ← v
            rightMatch[v] ← u
            return TRUE
    dist[u] ← ∞                            // dead end: skip u for the rest of the phase
    return FALSE
`,
  example: `hk = HopcroftKarp(3, 3)
for u, v in [[0, 0], [0, 1], [1, 1], [1, 2], [2, 0]]:
    hk.add_edge(u, v)
  Left L0, L1, L2 and right R0, R1, R2.
  Edges: L0-R0, L0-R1, L1-R1, L1-R2, L2-R0

  Each phase: BFS from every free left vertex builds layers, then DFS finds as
  many shortest augmenting paths as it can, all disjoint, in one go.

  Phase 1: every left vertex is free, so all are in layer 0. dist = [0, 0, 0]
    L0 to R0 is free: match L0-R0
    L1 to R1 is free: match L1-R1
    L2 to R0 is taken, and L0 is not one layer deeper, so L2 fails this phase
    matching size 2

  Phase 2: only L2 is free. BFS layers: L2 (layer 0), then L0 through R0 (layer 1),
  then L1 through R1 (layer 2), and R2 is free. dist = [1, 2, 0]
    augmenting path L2, R0, L0, R1, L1, R2: flip every edge on it
    L2 takes R0, L0 moves to R1, L1 moves to R2
    matching size 3

  Phase 3: BFS starts with no free left vertex, finds nothing, so stop.

hk.find_max_matching() -> 3
list(hk.left_match) -> [1, 2, 0]
  L0-R1, L1-R2, L2-R0

  Doing many shortest paths per phase is what limits it to O(sqrt(V)) phases,
  for O(E sqrt(V)) in total.
`,
  implementation: `from collections import deque

class HopcroftKarp:
    def __init__(self, left_size: int, right_size: int):
        self.left_size = left_size
        self.right_size = right_size
        self.graph = [[] for _ in range(left_size)]
        self.left_match = [-1] * left_size
        self.right_match = [-1] * right_size
        self.dist = [0] * left_size

    def add_edge(self, left: int, right: int) -> None:
        self.graph[left].append(right)

    def _bfs(self) -> bool:
        queue = deque()
        
        # Initialize distances
        for i in range(self.left_size):
            if self.left_match[i] == -1:
                self.dist[i] = 0
                queue.append(i)
            else:
                self.dist[i] = float('inf')
        
        found = False
        
        # BFS to find shortest augmenting paths
        while queue:
            left = queue.popleft()
            
            for right in self.graph[left]:
                next_left = self.right_match[right]
                
                if next_left == -1:
                    found = True
                elif self.dist[next_left] == float('inf'):
                    self.dist[next_left] = self.dist[left] + 1
                    queue.append(next_left)
        
        return found

    def _dfs(self, left: int) -> bool:
        for right in self.graph[left]:
            next_left = self.right_match[right]
            
            if (next_left == -1 or 
                (self.dist[next_left] == self.dist[left] + 1 and self._dfs(next_left))):
                self.left_match[left] = right
                self.right_match[right] = left
                return True
        
        self.dist[left] = float('inf')
        return False

    def find_max_matching(self) -> int:
        matching = 0
        
        while self._bfs():
            for i in range(self.left_size):
                if self.left_match[i] == -1 and self._dfs(i):
                    matching += 1
        
        return matching`,
  category: "Graph",
  keySteps: [
    "Each phase starts with a BFS from every free left vertex, giving left vertices layers by alternating path length",
    "BFS reports whether any free right vertex can be reached; if not, the matching is maximum",
    "Then run a DFS from each free left vertex that only moves to a left vertex one layer deeper",
    "A DFS that reaches a free right vertex flips the matched and unmatched edges along its path",
    "A dead end gets dist infinity so later searches in the same phase skip it",
  ],
  procedures: {
    "ADD-EDGE": "add_edge",
    "HOPCROFT-KARP": "find_max_matching",
    BFS: "_bfs",
    DFS: "_dfs",
  },
  tips: [
    "Each phase runs one BFS from all free left vertices to set dist, then the DFS only follows a matched edge when dist rises by exactly 1, so every path augmented in a phase is a shortest one.",
    "Setting dist[left] to infinity when _dfs fails removes that vertex from the rest of the phase, which keeps each phase O(E).",
    "There are at most O(sqrt(V)) phases, which gives O(E sqrt(V)) overall instead of O(VE) for finding one augmenting path at a time.",
    "Left and right vertices are numbered separately from 0, and add_edge only stores edges from the left side to the right side.",
    "After find_max_matching, left_match[i] is the right partner of left vertex i, or -1 if it stayed unmatched.",
  ],
  relatedPatterns: ["Maximum Bipartite Matching", "Ford-Fulkerson Algorithm", "BFS", "DFS"],
};

import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const maximumBipartiteMatchingPattern: AlgorithmPattern = {
  title: "Maximum Bipartite Matching",
  description:
    "A graph algorithm that finds the maximum matching in a bipartite graph. A matching is a set of edges without common vertices, and a maximum matching is a matching of maximum size.",
  timeComplexity: "O(n * m * min(n, m)), where n and m are the left and right set sizes",
  spaceComplexity:
    "O(n * m) for the adjacency matrix, plus O(n + m) for match_to, seen and the recursion",
  pseudocode: `// graph[u][v] = 1 when left vertex u may pair with right vertex v.
// Augmenting path method (Kuhn's algorithm): each left vertex tries to
// find a partner, displacing an earlier match if that one can move.
MAX-BIPARTITE-MATCHING(graph, n, m)
    for v ← 0 to m - 1
        matchTo[v] ← -1                      // -1 means right vertex v is free
    result ← 0
    for u ← 0 to n - 1
        for v ← 0 to m - 1
            seen[v] ← FALSE
        if BPM(u, seen)
            result ← result + 1
    return result

// DFS for an augmenting path starting at left vertex u
BPM(u, seen)
    for v ← 0 to m - 1
        if graph[u][v] = 1 and not seen[v]
            seen[v] ← TRUE
            if matchTo[v] = -1 or BPM(matchTo[v], seen)
                matchTo[v] ← u               // v is free, or its partner moved
                return TRUE
    return FALSE
`,
  keySteps: [
    "Mark every right vertex as free",
    "For each left vertex, clear the seen marks and search for an augmenting path",
    "Try each allowed right vertex not yet seen in this search",
    "Take it if it is free, or if its current partner can be moved to another right vertex",
    "Each successful search adds one to the matching size",
  ],
  procedures: {
    "MAX-BIPARTITE-MATCHING": "max_bipartite_matching",
    BPM: "bpm",
  },
  example: `graph = [[0, 1, 1, 0, 0, 0], [1, 0, 0, 1, 0, 0], [0, 0, 1, 0, 0, 0], [0, 0, 1, 1, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 1]]
  Row u lists which right vertices left vertex u may take.

  u = 0: right 1 is free, take it       matchTo = [-1, 0, -1, -1, -1, -1]
  u = 1: right 0 is free, take it       matchTo = [1, 0, -1, -1, -1, -1]
  u = 2: right 2 is free, take it       matchTo = [1, 0, 2, -1, -1, -1]
  u = 3: right 2 is held by 2, and 2 has no other option; right 3 is free, take it
                                        matchTo = [1, 0, 2, 3, -1, -1]
  u = 4: no allowed right vertex, no match
  u = 5: right 5 is free, take it       matchTo = [1, 0, 2, 3, -1, 5]

max_bipartite_matching(graph, 6, 6) -> 5

small = [[1, 1], [1, 0]]
  u = 0 takes right 0. u = 1 can only use right 0, which is held by 0,
  so BPM(0) looks again, finds right 1 free and moves 0 there. Then 1 takes right 0.
max_bipartite_matching(small, 2, 2) -> 2
`,
  implementation: `from typing import List

def max_bipartite_matching(graph: List[List[int]], n: int, m: int) -> int:
    """
    Find the maximum matching in a bipartite graph.
    
    Args:
        graph: Adjacency matrix representing the bipartite graph
        n: Number of vertices in the left set
        m: Number of vertices in the right set
    
    Returns:
        Size of the maximum matching
    """
    match_to = [-1] * m
    result = 0
    
    def bpm(u: int, seen: List[bool]) -> bool:
        """
        A DFS based recursive function that returns true if a matching for vertex u is possible.
        
        Args:
            u: Vertex in the left set
            seen: Array to keep track of visited vertices in the right set
        
        Returns:
            True if a matching is possible, False otherwise
        """
        for v in range(m):
            if graph[u][v] and not seen[v]:
                seen[v] = True
                if match_to[v] == -1 or bpm(match_to[v], seen):
                    match_to[v] = u
                    return True
        return False
    
    for u in range(n):
        seen = [False] * m
        if bpm(u, seen):
            result += 1
    
    return result

# Example usage
graph = [
    [0, 1, 1, 0, 0, 0],
    [1, 0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0, 0],
    [0, 0, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1]
]
n = 6  # Number of vertices in left set
m = 6  # Number of vertices in right set
max_matching = max_bipartite_matching(graph, n, m)
print(f"Maximum matching size: {max_matching}")  # 5`,
  category: "Graph",
};

import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/pattern-types";

export const bridgesPattern: AlgorithmPattern = {
  title: "Bridges",
  description:
    "Finds every edge whose removal increases the number of connected components, using one DFS that tracks discovery times and low values (Tarjan's method). It expects an undirected graph as a dict of adjacency lists. Only one edge back to the parent is skipped, so two parallel edges between the same pair form a cycle and are never reported as a bridge. The DFS is recursive, so a very deep graph can hit Python's recursion limit.",
  timeComplexity: "O(V + E)",
  spaceComplexity: "O(V)",
  pseudocode: `// G is undirected; disc[u] is u's discovery time and low[u] the earliest
// discovery time reachable from u's DFS subtree using one back edge
FIND-BRIDGES(G)
    for each vertex v in G.V
        visited[v] ← FALSE
        disc[v] ← ∞
        low[v] ← ∞
    time ← 0
    bridges ← empty list
    for each vertex v in G.V
        if not visited[v]
            DFS-BRIDGES(G, v, NIL)
    return bridges

DFS-BRIDGES(G, u, parent)
    visited[u] ← TRUE
    disc[u] ← time
    low[u] ← time
    time ← time + 1
    skippedParent ← FALSE
    for each v in G.Adj[u]
        if not visited[v]
            DFS-BRIDGES(G, v, u)
            low[u] ← min(low[u], low[v])
            if low[v] > disc[u]
                append (u, v) to bridges     // v's subtree cannot reach u or above
        else if v = parent and not skippedParent
            skippedParent ← TRUE             // the tree edge to the parent, skipped once
        else
            low[u] ← min(low[u], disc[v])    // back edge, or a second edge to the parent
`,
  keySteps: [
    "Run a DFS from every unvisited vertex, giving each vertex a discovery time",
    "Set low[u] to the earliest discovery time reachable from u's subtree using back edges; skip the edge to the parent once, so a second parallel edge counts as a back edge",
    "After returning from a child v, update low[u] with low[v]",
    "Edge (u, v) is a bridge when low[v] > disc[u]; bridges are appended as their DFS calls finish",
  ],
  procedures: {
    "FIND-BRIDGES": "find_bridges",
    "DFS-BRIDGES": "dfs",
  },
  example: `  An edge is a bridge if removing it splits the graph into more pieces.

      0       4
     / \\     / \\
    1---2---3---5---6

graph = {0: [1, 2], 1: [0, 2], 2: [0, 1, 3], 3: [2, 4, 5], 4: [3, 5], 5: [3, 4, 6], 6: [5]}

  DFS from 0 gives each node a discovery time (disc) and the earliest
  time reachable from its subtree (low). Edge u-v is a bridge when low[v] > disc[u]:
  nothing below v can climb back to u or above.

  2-3: nothing under 3 reaches back to 2 or above, so it is a bridge (the triangle 0, 1, 2 hangs off it)
  5-6: 6 is a dead end, so it is a bridge
  3-4, 4-5 and 3-5 form a cycle, so none of them is a bridge.
  5-6 is found first because the deeper DFS call finishes first.

find_bridges(graph) -> [(5, 6), (2, 3)]

  Two parallel edges between the same pair form a cycle, so neither is a bridge:
find_bridges({0: [1, 1], 1: [0, 0]}) -> []
`,
  implementation: `def find_bridges(graph):
    def dfs(u, parent, visited, disc, low, time, bridges):
        # Mark current node as visited
        visited[u] = True
        
        # Initialize discovery time and low value
        disc[u] = low[u] = time[0]
        time[0] += 1
        
        # Skip the edge back to the parent only once, so a doubled edge still counts as a cycle
        skipped_parent = False
        for v in graph[u]:
            # If v is not visited yet, then recur for it
            if not visited[v]:
                dfs(v, u, visited, disc, low, time, bridges)
                
                # Check if the subtree rooted with v has a connection to
                # one of the ancestors of u
                low[u] = min(low[u], low[v])
                
                # If the lowest vertex reachable from subtree under v is
                # below u in DFS tree, then u-v is a bridge
                if low[v] > disc[u]:
                    bridges.append((u, v))
                    
            # Update low value of u for parent function calls
            elif v == parent and not skipped_parent:
                skipped_parent = True
            else:
                low[u] = min(low[u], disc[v])
    
    # Initialize variables
    visited = {v: False for v in graph}
    disc = {v: float("inf") for v in graph}
    low = {v: float("inf") for v in graph}
    time = [0]
    bridges = []
    
    # Call the recursive helper function to find bridges
    # in DFS tree rooted with vertex 'i'
    for i in graph:
        if not visited[i]:
            dfs(i, None, visited, disc, low, time, bridges)
            
    return bridges`,
  category: "Graph",
  testData: [
    {
      input: {
        arr: [0, 1, 2, 3, 4],
        graph: {
          0: [1, 2],
          1: [0, 2],
          2: [0, 1, 3],
          3: [2, 4],
          4: [3],
        },
      },
      expected: 2,
      description: "Find bridges in a simple graph",
    },
  ],
};

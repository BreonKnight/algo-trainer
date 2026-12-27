import { BasePattern } from "@/lib/patterns/types";

export const articulationPointsPattern: BasePattern = {
  title: "Articulation Points",
  description:
    "Find vertices in a graph whose removal increases the number of connected components",
  timeComplexity: "O(V + E)",
  spaceComplexity: "O(V)",
  pseudocode: `// G is undirected; disc[u] is u's discovery time and low[u] the earliest
// discovery time reachable from u's DFS subtree using one back edge
ARTICULATION-POINTS(G)
    for each vertex v in G.V
        visited[v] ← FALSE
        disc[v] ← ∞
        low[v] ← ∞
    time ← 0
    ap ← ∅
    for each vertex v in G.V
        if not visited[v]
            DFS-AP(G, v, NIL)            // v is the root of a DFS tree
    return ap

DFS-AP(G, u, parent)
    children ← 0
    visited[u] ← TRUE
    disc[u] ← time
    low[u] ← time
    time ← time + 1
    for each v in G.Adj[u]
        if not visited[v]
            children ← children + 1
            DFS-AP(G, v, u)
            low[u] ← min(low[u], low[v])
            if parent = NIL and children > 1
                ap ← ap ∪ {u}            // root with two or more DFS children
            if parent ≠ NIL and low[v] ≥ disc[u]
                ap ← ap ∪ {u}            // v's subtree cannot climb above u
        else if v ≠ parent
            low[u] ← min(low[u], disc[v])    // back edge
`,
  keySteps: [
    "Run a DFS from every unvisited vertex, giving each vertex a discovery time",
    "Set low[u] to the earliest discovery time reachable from u's subtree, using back edges to vertices other than the parent",
    "After returning from a child v, update low[u] with low[v]",
    "A root is an articulation point when it has two or more DFS children",
    "Any other vertex u is one when some child v has low[v] >= disc[u]",
  ],
  procedures: {
    "ARTICULATION-POINTS": "find_articulation_points",
    "DFS-AP": "dfs",
  },
  example: `  A node is an articulation point if removing it splits the graph into more pieces.

      0       4
     / \\     / \\
    1---2---3---5---6

graph = {0: [1, 2], 1: [0, 2], 2: [0, 1, 3], 3: [2, 4, 5], 4: [3, 5], 5: [3, 4, 6], 6: [5]}

  DFS from 0 records each node's discovery time (disc) and the earliest
  time reachable from its subtree (low).
  A node u other than the root is an articulation point when some child v has low[v] >= disc[u].
  The root is one when it has two or more DFS children.

  2: nothing under 3 reaches above 2, so 2 is an articulation point
  3: nothing under 4 reaches above 3, so 3 is an articulation point
  5: 6 cannot reach anything but 5, so 5 is an articulation point
  0 is the root with one child; 1, 4 and 6 have no child that depends on them.

find_articulation_points(graph) -> [2, 3, 5]  (the result comes from a set, so the order may vary)
`,
  implementation: `def find_articulation_points(graph):
    def dfs(u, parent, visited, disc, low, time, ap):
        # Count children in DFS tree
        children = 0
        
        # Mark current node as visited
        visited[u] = True
        
        # Initialize discovery time and low value
        disc[u] = low[u] = time[0]
        time[0] += 1
        
        # Go through all vertices adjacent to this
        for v in graph[u]:
            # If v is not visited yet, then make it a child of u
            # in DFS tree and recur for it
            if not visited[v]:
                children += 1
                dfs(v, u, visited, disc, low, time, ap)
                
                # Check if the subtree rooted with v has a connection to
                # one of the ancestors of u
                low[u] = min(low[u], low[v])
                
                # u is an articulation point in following cases:
                # (1) u is root of DFS tree and has two or more children
                if parent is None and children > 1:
                    ap.add(u)
                    
                # (2) If u is not root and low value of one of its child
                # is more than discovery value of u
                if parent is not None and low[v] >= disc[u]:
                    ap.add(u)
                    
            # Update low value of u for parent function calls
            elif v != parent:
                low[u] = min(low[u], disc[v])
    
    # Initialize variables
    visited = {v: False for v in graph}
    disc = {v: float("inf") for v in graph}
    low = {v: float("inf") for v in graph}
    time = [0]
    ap = set()
    
    # Call the recursive helper function to find articulation points
    # in DFS tree rooted with vertex 'i'
    for i in graph:
        if not visited[i]:
            dfs(i, None, visited, disc, low, time, ap)
            
    return list(ap)`,
  category: "Graph",
  difficulty: "Medium",
};

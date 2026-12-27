import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const kosarajuPattern: AlgorithmPattern = {
  title: "Kosaraju's Algorithm",
  description: "Find strongly connected components in a directed graph",
  timeComplexity: "O(V + E)",
  spaceComplexity: "O(V)",
  pseudocode: `// Two DFS passes: finish order on G, then trees on the reversed graph.
// G.V holds every vertex, including ones that only appear as an edge target.
KOSARAJU(G)
    for each vertex v in G.V
        visited[v] ← FALSE
    order ← empty list
    for each vertex v in G.V
        if not visited[v]
            DFS-FIRST(G, v, order)
    G^T ← TRANSPOSE(G)
    for each vertex v in G.V
        visited[v] ← FALSE
    sccs ← empty list
    for each v in order, from last finished to first
        if not visited[v]
            scc ← empty list
            DFS-SECOND(G^T, v, scc)        // one tree = one component
            append scc to sccs
    return sccs

DFS-FIRST(G, v, order)
    visited[v] ← TRUE
    for each u in G.Adj[v]
        if not visited[u]
            DFS-FIRST(G, u, order)
    append v to order                      // v finishes after all it reaches

TRANSPOSE(G)
    for each vertex v in G.V
        G^T.Adj[v] ← empty list
    for each vertex v in G.V
        for each u in G.Adj[v]
            append v to G^T.Adj[u]         // edge v → u becomes u → v
    return G^T

DFS-SECOND(G^T, v, scc)
    visited[v] ← TRUE
    append v to scc
    for each u in G^T.Adj[v]
        if not visited[u]
            DFS-SECOND(G^T, u, scc)
`,
  keySteps: [
    "Run DFS over the whole graph and append each vertex to a list when it finishes",
    "Build the transpose by reversing every edge",
    "Clear visited and walk the finish list from the last finished vertex to the first",
    "Each DFS on the transpose from an unvisited vertex collects exactly one strongly connected component",
  ],
  procedures: {
    KOSARAJU: "kosaraju",
    "DFS-FIRST": "dfs_first",
    TRANSPOSE: "transpose",
    "DFS-SECOND": "dfs_second",
  },
  example: `graph = {0: [1], 1: [2], 2: [0, 3], 3: [4], 4: [5, 7], 5: [6], 6: [4], 7: []}

    0 -> 1 -> 2 -> 3 -> 4 -> 5 -> 6
    ^         |         ^         |
    +---------+         +---------+
                        4 -> 7

  Pass 1: DFS on the graph, recording nodes as they finish:
  order = [6, 5, 7, 4, 3, 2, 1, 0]
  Pass 2: reverse every edge, then DFS in reverse finishing order (0 first).
  Each DFS tree in this pass is one component:
  from 0: reaches 2, then 1     gives [0, 2, 1]
  from 3: 3 alone               gives [3]
  from 4: reaches 6, then 5     gives [4, 6, 5]
  from 7: 7 alone               gives [7]

kosaraju(graph) -> [[0, 2, 1], [3], [4, 6, 5], [7]]
`,
  implementation: `def kosaraju(graph):
    # Give every vertex an entry, including ones that only appear as a target
    graph = {v: graph.get(v, []) for v in dict.fromkeys([*graph, *(u for vs in graph.values() for u in vs)])}

    # Step 1: Perform first DFS and store vertices in order of finishing time
    def dfs_first(v, visited, order):
        visited[v] = True
        for u in graph[v]:
            if not visited[u]:
                dfs_first(u, visited, order)
        order.append(v)

    # Step 2: Transpose the graph
    def transpose():
        transposed = {v: [] for v in graph}
        for v in graph:
            for u in graph[v]:
                transposed[u].append(v)
        return transposed

    # Step 3: Perform second DFS on transposed graph
    def dfs_second(v, visited, scc):
        visited[v] = True
        scc.append(v)
        for u in transposed[v]:
            if not visited[u]:
                dfs_second(u, visited, scc)

    # Main algorithm steps
    V = len(graph)
    visited = {v: False for v in graph}
    order = []

    # First DFS to get finishing times
    for v in graph:
        if not visited[v]:
            dfs_first(v, visited, order)

    # Transpose graph
    transposed = transpose()

    # Reset visited array and find SCCs
    visited = {v: False for v in graph}
    sccs = []

    # Second DFS to find SCCs
    for v in reversed(order):
        if not visited[v]:
            scc = []
            dfs_second(v, visited, scc)
            sccs.append(scc)

    return sccs`,
  category: "Graph",
};

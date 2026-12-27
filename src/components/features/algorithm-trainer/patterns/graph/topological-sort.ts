import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const topologicalSortPattern: AlgorithmPattern = {
  title: "Topological Sort (Depth First)",
  description:
    "A topological order lists the nodes of a directed graph so that every edge points forward, which is only possible when there is no cycle. This page builds the order with depth first search: a node is added once everything it points to is finished, and reversing that finishing order gives a valid order. Kahn's algorithm, on its own page, gets the same result by repeatedly removing nodes with no incoming edges.",
  timeComplexity: "O(V + E)",
  spaceComplexity: "O(V) for the colors and the order, plus recursion depth up to V",
  category: "Graph",
  pseudocode: `// Depth first topological sort with three colors:
// WHITE = not seen, GRAY = on the current DFS path, BLACK = finished.
// Returns NIL if G has a cycle.
TOPOLOGICAL-SORT(G)
    V ← every node that has outgoing edges or is pointed to
    for each u in V
        color[u] ← WHITE
    finished ← empty list
    for each u in V, in sorted order
        if color[u] = WHITE and not VISIT(G, u)
            return NIL
    return finished in reverse order

VISIT(G, u)
    color[u] ← GRAY
    for each v in G.Adj[u]
        if color[v] = GRAY
            return FALSE                  // edge back into the current path: a cycle
        if color[v] = WHITE and not VISIT(G, v)
            return FALSE
    color[u] ← BLACK
    append u to finished                  // u finishes after everything it points to
    return TRUE
`,
  keySteps: [
    "Collect every node, including ones that only appear as targets, and color them all white",
    "Start a DFS from each white node in sorted order, coloring a node gray while it is on the current path",
    "Reaching a gray node means an edge back into the path, so the graph has a cycle and the result is None",
    "When all of a node's targets are done, color it black and append it to the finished list",
    "Reverse the finished list to get an order where every edge points forward",
  ],
  procedures: {
    "TOPOLOGICAL-SORT": "topological_sort",
    VISIT: "visit",
  },
  example: `graph = {"shirt": ["tie", "belt"], "tie": ["jacket"], "pants": ["shoes", "belt"], "belt": ["jacket"], "socks": ["shoes"]}
  Getting dressed: shirt -> tie, shirt -> belt, tie -> jacket,
  pants -> shoes, pants -> belt, belt -> jacket, socks -> shoes

  Visiting in name order (belt, jacket, pants, shirt, shoes, socks, tie):
  belt -> jacket: jacket finishes, then belt
  pants -> shoes: shoes finishes; belt is already black, then pants
  shirt -> tie -> jacket (black): tie finishes; belt is black, then shirt
  socks -> shoes (black): socks finishes
  Finished order: jacket, belt, shoes, pants, tie, shirt, socks

topological_sort(graph) -> ["socks", "shirt", "tie", "pants", "shoes", "belt", "jacket"]

  With a cycle, DFS from a reaches b, and b's edge leads back to a, which is still gray.
topological_sort({"a": ["b"], "b": ["a"]}) -> None
`,
  implementation: `def topological_sort(graph):
    """Depth first topological sort.

    graph maps each node to the nodes it points to. Returns an order where
    every edge goes forward, or None if the graph has a cycle.
    """
    nodes = set(graph) | {v for targets in graph.values() for v in targets}
    WHITE, GRAY, BLACK = 0, 1, 2  # Not seen, on the current path, finished
    color = {node: WHITE for node in nodes}
    finished = []

    def visit(u):
        color[u] = GRAY
        for v in graph.get(u, []):
            if color[v] == GRAY:
                return False  # An edge back into the current path: a cycle
            if color[v] == WHITE and not visit(v):
                return False
        color[u] = BLACK
        finished.append(u)  # u finishes only after everything it points to
        return True

    for node in sorted(nodes, key=str):
        if color[node] == WHITE and not visit(node):
            return None
    return finished[::-1]


graph = {
    "shirt": ["tie", "belt"],
    "tie": ["jacket"],
    "pants": ["shoes", "belt"],
    "belt": ["jacket"],
    "socks": ["shoes"],
}
print(topological_sort(graph))  # ['socks', 'shirt', 'tie', 'pants', 'shoes', 'belt', 'jacket']
print(topological_sort({"a": ["b"], "b": ["a"]}))  # None`,
};

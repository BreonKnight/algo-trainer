import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const topologicalSortPattern: AlgorithmPattern = {
  title: "Topological Sort (Depth First)",
  description:
    "A topological order lists the nodes of a directed graph so that every edge points forward, which is only possible when there is no cycle. This page builds the order with depth first search: a node is added once everything it points to is finished, and reversing that finishing order gives a valid order. Kahn's algorithm, on its own page, gets the same result by repeatedly removing nodes with no incoming edges.",
  timeComplexity: "O(V + E)",
  spaceComplexity: "O(V) for the colors and the order, plus recursion depth up to V",
  category: "Graph",
  pseudocode: `color every node white (not seen)
for each white node u: visit(u)
return the finished list reversed

visit(u):
    color u gray (on the current path)
    for each edge u -> v:
        if v is gray: there is a cycle, stop
        if v is white: visit(v)
    color u black (finished) and append u to the finished list`,
  example: `Getting dressed: shirt -> tie, shirt -> belt, tie -> jacket,
pants -> shoes, pants -> belt, belt -> jacket, socks -> shoes

Visiting in name order (belt, jacket, pants, shirt, shoes, socks, tie):
belt -> jacket: jacket finishes, then belt
pants -> shoes: shoes finishes, then pants
shirt -> tie -> jacket (done): tie finishes, then shirt
socks: shoes is done, socks finishes
Finished order: jacket, belt, shoes, pants, tie, shirt, socks

Reversed: ['socks', 'shirt', 'tie', 'pants', 'shoes', 'belt', 'jacket']
topological_sort({"a": ["b"], "b": ["a"]}) -> None (a cycle)`,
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

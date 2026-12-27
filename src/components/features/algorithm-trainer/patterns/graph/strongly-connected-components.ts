import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const stronglyConnectedComponentsPattern: AlgorithmPattern = {
  title: "Strongly Connected Components (Tarjan's Algorithm)",
  description:
    "A strongly connected component is a group of nodes in a directed graph where every node can reach every other. Tarjan's algorithm finds them all in a single depth first search. Kosaraju's algorithm, on its own page, needs two passes and a reversed graph; Tarjan's instead keeps the nodes of the current search on a stack and tracks the lowest index each subtree can reach, so a component is complete the moment its first node finishes.",
  timeComplexity: "O(V + E)",
  spaceComplexity: "O(V) for the stack and index arrays, plus recursion depth up to V",
  category: "Graph",
  pseudocode: `for each node u not yet visited: visit(u)

visit(u):
    index[u] = low[u] = next counter value
    push u on the stack
    for each edge u -> v:
        if v is not visited:
            visit(v)
            low[u] = min(low[u], low[v])
        else if v is on the stack:
            low[u] = min(low[u], index[v])
    if low[u] == index[u]:
        pop nodes until u comes off; they form one component`,
  example: `graph = [[1], [2, 3], [0], [4], [5], [3]]
Edges: 0 -> 1 -> 2 -> 0 (a cycle), 1 -> 3, and 3 -> 4 -> 5 -> 3 (a cycle)

visit 0 (index 0), visit 1 (index 1), visit 2 (index 2)
  2 -> 0: 0 is on the stack, so low[2] = 0, then back at 1, low[1] = 0
1 -> 3: visit 3 (index 3), visit 4 (index 4), visit 5 (index 5)
  5 -> 3: 3 is on the stack, so low[5] = 3, then low[4] = 3
  3 finishes with low[3] == index[3]: pop 5, 4, 3 -> component [5, 4, 3]
0 finishes with low[0] == index[0]: pop 2, 1, 0 -> component [2, 1, 0]

tarjan_scc(graph) -> [[5, 4, 3], [2, 1, 0]]`,
  implementation: `from typing import List


def tarjan_scc(graph: List[List[int]]) -> List[List[int]]:
    """Tarjan's algorithm: every strongly connected component in one DFS.

    graph[u] lists the nodes u has an edge to; nodes are 0 to n - 1.
    """
    n = len(graph)
    index = [None] * n  # Order in which the DFS first reached each node
    low = [0] * n  # Smallest index reachable from the node's subtree
    on_stack = [False] * n
    stack = []
    components = []
    counter = 0

    def visit(u: int) -> None:
        nonlocal counter
        index[u] = low[u] = counter
        counter += 1
        stack.append(u)
        on_stack[u] = True

        for v in graph[u]:
            if index[v] is None:
                visit(v)
                low[u] = min(low[u], low[v])
            elif on_stack[v]:
                # v is an ancestor still on the stack: an edge back into the component
                low[u] = min(low[u], index[v])

        if low[u] == index[u]:
            # u is the root of a component: everything above it on the stack belongs to it
            component = []
            while True:
                v = stack.pop()
                on_stack[v] = False
                component.append(v)
                if v == u:
                    break
            components.append(component)

    for u in range(n):
        if index[u] is None:
            visit(u)
    return components


# 0 -> 1 -> 2 -> 0 is one cycle, 3 -> 4 -> 5 -> 3 is another, 1 -> 3 joins them one way
graph = [[1], [2, 3], [0], [4], [5], [3]]
print(tarjan_scc(graph))  # [[5, 4, 3], [2, 1, 0]]`,
};

import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const stronglyConnectedComponentsPattern: AlgorithmPattern = {
  title: "Strongly Connected Components (Tarjan's Algorithm)",
  description:
    "A strongly connected component is a group of nodes in a directed graph where every node can reach every other. Tarjan's algorithm finds them all in a single depth first search. Kosaraju's algorithm, on its own page, needs two passes and a reversed graph; Tarjan's instead keeps the nodes of the current search on a stack and tracks the lowest index each subtree can reach, so a component is complete the moment its first node finishes.",
  timeComplexity: "O(V + E)",
  spaceComplexity: "O(V) for the stack and index arrays, plus recursion depth up to V",
  category: "Graph",
  pseudocode: `// Tarjan's algorithm: every strongly connected component in one DFS.
// index[u] is when DFS first reached u; low[u] is the smallest index
// reachable from u's subtree through nodes still on the stack.
TARJAN-SCC(G)
    for u ← 0 to n - 1
        index[u] ← NIL
        onStack[u] ← FALSE
    S ← empty stack
    components ← empty list
    counter ← 0
    for u ← 0 to n - 1
        if index[u] = NIL
            VISIT(u)
    return components

VISIT(u)
    index[u] ← counter
    low[u] ← counter
    counter ← counter + 1
    PUSH(S, u)
    onStack[u] ← TRUE
    for each v in G.Adj[u]
        if index[v] = NIL
            VISIT(v)
            low[u] ← min(low[u], low[v])
        else if onStack[v]
            low[u] ← min(low[u], index[v])      // edge back into the open component
    if low[u] = index[u]                        // u is the root of a component
        component ← empty list
        repeat
            v ← POP(S)
            onStack[v] ← FALSE
            append v to component
        until v = u
        append component to components
`,
  keySteps: [
    "Run one DFS, giving each node an index in visit order and pushing it on a stack",
    "Set low[u] from children's low values and from edges to nodes still on the stack",
    "Nodes on finished components are off the stack, so edges to them are ignored",
    "When low[u] equals index[u], pop the stack down to u; those nodes form one component",
    "Components come out in reverse topological order of the condensed graph",
  ],
  procedures: {
    "TARJAN-SCC": "tarjan_scc",
    VISIT: "visit",
  },
  example: `graph = [[1], [2, 3], [0], [4], [5], [3]]
  Edges: 0 -> 1 -> 2 -> 0 (a cycle), 1 -> 3, and 3 -> 4 -> 5 -> 3 (a cycle)

  visit 0 (index 0), visit 1 (index 1), visit 2 (index 2)
    2 -> 0: 0 is on the stack, so low[2] = 0, then back at 1, low[1] = 0
  1 -> 3: visit 3 (index 3), visit 4 (index 4), visit 5 (index 5)
    5 -> 3: 3 is on the stack, so low[5] = 3, then low[4] = 3
    3 finishes with low[3] = index[3]: pop 5, 4, 3, giving component [5, 4, 3]
  0 finishes with low[0] = index[0]: pop 2, 1, 0, giving component [2, 1, 0]

tarjan_scc(graph) -> [[5, 4, 3], [2, 1, 0]]
`,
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

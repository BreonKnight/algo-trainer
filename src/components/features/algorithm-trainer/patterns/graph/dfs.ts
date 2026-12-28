import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const graphDfsPattern: AlgorithmPattern = {
  title: "Graph DFS",
  description:
    "Depth first search (DFS) is an algorithm for traversing or searching tree or graph data structures. It starts at a selected node and explores as far as possible along each branch before backtracking.",
  timeComplexity: "O(V + E)",
  spaceComplexity: "O(V)",
  pseudocode: `// Recursive DFS from one start vertex; returns vertices in visit order
DFS(G, u, visited)
    visited ← visited ∪ {u}
    order ← [u]
    for each v in G.Adj[u]
        if v ∉ visited
            append every vertex of DFS(G, v, visited) to order
    return order
`,
  keySteps: [
    "Mark the current vertex visited and start its order list with it",
    "Go through its neighbors in adjacency order",
    "Recurse into each neighbor that is still unvisited and append the order it returns",
    "The shared visited set stops a vertex from being visited twice",
  ],
  procedures: {
    DFS: "dfs",
  },
  example: `graph = {1: [2, 3], 2: [1, 4, 5], 3: [1, 4], 4: [2, 3], 5: [2, 6], 6: [5]}
      1 -- 2 -- 5
      |    |    |
      3 -- 4    6

  visit 1, go to its first unvisited neighbor 2
  visit 2, go to 4
  visit 4, go to 3 (2 is already visited)
  visit 3: 1 and 4 are visited, back up to 4, then to 2
  from 2, go to 5
  visit 5, go to 6
  visit 6, then everything unwinds; 3 was already reached from 4

dfs(graph, 1) -> [1, 2, 4, 3, 5, 6]
`,
  implementation: `def dfs(graph, start, visited=None):
    if visited is None:
        visited = set()

    visited.add(start)
    order = [start]  # Process node

    for neighbor in graph[start]:
        if neighbor not in visited:
            order.extend(dfs(graph, neighbor, visited))

    return order

# Example usage:
graph = {
    1: [2, 3],
    2: [1, 4, 5],
    3: [1, 4],
    4: [2, 3],
    5: [2, 6],
    6: [5]
}
print(dfs(graph, 1))  # [1, 2, 4, 3, 5, 6]`,
  category: "Graph",
};

import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const bfsPattern: AlgorithmPattern = {
  title: "BFS",
  description:
    "Breadth first search (BFS) is an algorithm for traversing or searching tree or graph data structures. It explores all vertices at the present depth before moving to vertices at the next depth level.",
  timeComplexity: "O(V + E)",
  spaceComplexity: "O(V)",
  pseudocode: `// Returns the vertices in the order BFS dequeues them
BFS(G, s)
    visited ← {s}
    Q ← ∅
    ENQUEUE(Q, s)
    order ← empty list
    while Q ≠ ∅
        u ← DEQUEUE(Q)
        append u to order
        for each v in G.Adj[u]
            if v ∉ visited
                visited ← visited ∪ {v}     // mark when enqueued, so v enters Q once
                ENQUEUE(Q, v)
    return order
`,
  keySteps: [
    "Mark the start vertex visited and put it in a queue",
    "Dequeue the front vertex and append it to the visit order",
    "Enqueue each unvisited neighbor, marking it visited as it is enqueued",
    "Repeat until the queue is empty, then return the order",
  ],
  procedures: {
    BFS: "bfs",
  },
  example: `graph = {1: [2, 3], 2: [1, 4, 5], 3: [1, 4], 4: [2, 3], 5: [2, 6], 6: [5]}
      1 -- 2 -- 5
      |    |    |
      3 -- 4    6

  dequeue 1: enqueue 2, 3             queue [2, 3]
  dequeue 2: enqueue 4, 5             queue [3, 4, 5]
  dequeue 3: 1 and 4 already visited  queue [4, 5]
  dequeue 4: nothing new              queue [5]
  dequeue 5: enqueue 6                queue [6]
  dequeue 6: nothing new              queue []

bfs(graph, 1) -> [1, 2, 3, 4, 5, 6]
`,
  implementation: `from collections import deque

def bfs(graph, start):
    visited = {start}
    queue = deque([start])
    order = []

    while queue:
        vertex = queue.popleft()
        order.append(vertex)  # Process node

        for neighbor in graph[vertex]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)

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
print(bfs(graph, 1))  # [1, 2, 3, 4, 5, 6]`,
  category: "Graph",
};

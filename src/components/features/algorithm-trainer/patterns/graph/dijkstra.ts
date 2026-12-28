import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const dijkstraPattern: AlgorithmPattern = {
  title: "Dijkstra's Algorithm",
  description:
    "Find shortest paths from a source vertex to all other vertices in a weighted graph whose edge weights are never negative",
  timeComplexity: "O((V + E) * log V) with binary heap",
  spaceComplexity: "O(V + E)",
  pseudocode: `// G.Adj[u] maps each neighbor v to a nonnegative weight w(u, v).
// The queue holds (distance, vertex) pairs; stale pairs are skipped when popped.
// G.V holds every vertex, including ones that only appear as a neighbor.
DIJKSTRA(G, s)
    for each vertex v in G.V
        dist[v] ← ∞
    dist[s] ← 0
    Q ← min priority queue containing (0, s)
    while Q ≠ ∅
        (d, u) ← EXTRACT-MIN(Q)
        if d > dist[u]
            continue                        // a shorter path to u was already settled
        for each (v, w) in G.Adj[u]
            if d + w < dist[v]
                dist[v] ← d + w             // relax edge (u, v)
                INSERT(Q, (dist[v], v))
    return dist
`,
  keySteps: [
    "Set every distance to infinity, the source to 0, and push (0, source) on a min heap",
    "Pop the pair with the smallest distance; skip it if it is larger than the best known distance",
    "Relax each outgoing edge: if d + w beats dist[v], update dist[v] and push (dist[v], v)",
    "When the heap is empty, return the distance map",
  ],
  procedures: {
    DIJKSTRA: "dijkstra",
  },
  example: `graph = {"A": {"B": 4, "C": 2}, "B": {"E": 5}, "C": {"D": 3}, "D": {"E": 2}, "E": {}}
  Source: A

  Always pop the closest pair from the heap:
  pop (0, A): B = 4, C = 2
  pop (2, C): D = 2 + 3 = 5
  pop (4, B): E = 4 + 5 = 9
  pop (5, D): E = min(9, 5 + 2) = 7, push (7, E)
  pop (7, E): no outgoing edges
  pop (9, E): 9 > dist[E] = 7, so this stale pair is skipped

dijkstra(graph, "A") -> {"A": 0, "B": 4, "C": 2, "D": 5, "E": 7}
`,
  implementation: `from heapq import heappush, heappop

def dijkstra(graph, source):
    # Initialize distances
    # Every vertex, including ones that only appear as a neighbor
    vertices = dict.fromkeys([*graph, *(v for edges in graph.values() for v in edges)])
    distances = {vertex: float('infinity') for vertex in vertices}
    distances[source] = 0
    
    # Priority queue [(distance, vertex)]
    pq = [(0, source)]
    
    while pq:
        current_distance, current_vertex = heappop(pq)
        
        # Skip if we've found a better path
        if current_distance > distances[current_vertex]:
            continue
            
        # Check all neighbors
        for neighbor, weight in graph.get(current_vertex, {}).items():
            distance = current_distance + weight
            
            # Update if we find a shorter path
            if distance < distances[neighbor]:
                distances[neighbor] = distance
                heappush(pq, (distance, neighbor))
    
    return distances`,
  category: "Graph",
};

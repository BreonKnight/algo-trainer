import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const graphRepresentationPattern: AlgorithmPattern = {
  title: "Graph Representation",
  description:
    "A pattern for representing graphs in memory using different data structures. Common representations include adjacency matrix, adjacency list, and edge list, each with its own trade-offs in terms of space and time complexity.",
  timeComplexity:
    "Varies by representation, where V is the number of vertices and E the number of edges:\n- Adjacency Matrix: O(V²) to create, O(1) add_edge, has_edge and get_weight\n- Adjacency List: O(1) add_edge and get_neighbors, O(degree(v)) has_edge\n- Edge List: O(1) add_edge, O(E log E) sort_by_weight, O(E) to find an edge by scanning",
  spaceComplexity:
    "Varies by representation:\n- Adjacency Matrix: O(V²)\n- Adjacency List: O(V + E)\n- Edge List: O(E)",
  pseudocode: `// Three ways to store the same graph on vertices 0 to n - 1.
// The matrix and list versions are undirected: each edge is stored both ways.

// Adjacency matrix: O(1) edge lookup, O(n²) space; NIL means no edge
GRAPH-MATRIX(n)
    M[0‥n - 1][0‥n - 1] ← NIL

MATRIX-ADD-EDGE(u, v, w)
    M[u][v] ← w
    M[v][u] ← w

MATRIX-HAS-EDGE(u, v)
    return M[u][v] ≠ NIL                // so an edge of weight 0 still counts

GET-WEIGHT(u, v)
    return M[u][v]

// Adjacency list: O(n + m) space, fast neighbor iteration
GRAPH-LIST(n)
    for u ← 0 to n - 1
        Adj[u] ← empty list

LIST-ADD-EDGE(u, v)
    append v to Adj[u]
    append u to Adj[v]

GET-NEIGHBORS(u)
    return Adj[u]

LIST-HAS-EDGE(u, v)
    return v ∈ Adj[u]                   // scans the list: O(deg(u))

// Edge list: one record per edge, stored once, as added
GRAPH-EDGE-LIST(n)
    E ← empty list

EDGE-LIST-ADD-EDGE(u, v, w)
    append (u, v, w) to E

SORT-BY-WEIGHT()
    sort E by w                         // the first step of Kruskal's algorithm
`,
  example: `  The same undirected graph with 4 vertices stored three ways.
  Edges (from, to, weight): (0, 1, 2), (0, 2, 3), (1, 2, 1), (2, 3, 4)

        0
     2 / \\ 3
      1---2---3
        1   4

edges = [[0, 1, 2], [0, 2, 3], [1, 2, 1], [2, 3, 4]]

gm = GraphMatrix(4)
for u, v, w in edges:
    gm.add_edge(u, v, w)
  1. Adjacency matrix: both M[u][v] and M[v][u] hold the weight, None means no edge
list(gm.matrix) -> [[None, 2, 3, None], [2, None, 1, None], [3, 1, None, 4], [None, None, 4, None]]
gm.has_edge(1, 3) -> False
gm.get_weight(2, 0) -> 3

gl = GraphList(4)
for u, v, w in edges:
    gl.add_edge(u, v)
  2. Adjacency list: weights are not stored, only neighbors
list(gl.adj_list) -> [[1, 2], [0, 2], [0, 1, 3], [2]]
gl.get_neighbors(2) -> [0, 1, 3]
gl.has_edge(3, 2) -> True

ge = GraphEdgeList(4)
for u, v, w in edges:
    ge.add_edge(u, v, w)
triples = lambda es: [[e.from_vertex, e.to_vertex, e.weight] for e in es]
  3. Edge list: each edge once, in the order added
triples(ge.get_edges()) -> [[0, 1, 2], [0, 2, 3], [1, 2, 1], [2, 3, 4]]
ge.sort_by_weight()
triples(ge.get_edges()) -> [[1, 2, 1], [0, 1, 2], [0, 2, 3], [2, 3, 4]]
`,
  implementation: `# Adjacency Matrix
class GraphMatrix:
    def __init__(self, vertices: int):
        self.vertices = vertices
        # None means no edge, so an edge of weight 0 still counts as an edge
        self.matrix = [[None for _ in range(vertices)] for _ in range(vertices)]
    
    def add_edge(self, from_vertex: int, to_vertex: int, weight: int = 1) -> None:
        self.matrix[from_vertex][to_vertex] = weight
        self.matrix[to_vertex][from_vertex] = weight  # For undirected graph
    
    def has_edge(self, from_vertex: int, to_vertex: int) -> bool:
        return self.matrix[from_vertex][to_vertex] is not None
    
    def get_weight(self, from_vertex: int, to_vertex: int) -> int:
        return self.matrix[from_vertex][to_vertex]

# Adjacency List
class GraphList:
    def __init__(self, vertices: int):
        self.vertices = vertices
        self.adj_list = [[] for _ in range(vertices)]
    
    def add_edge(self, from_vertex: int, to_vertex: int) -> None:
        self.adj_list[from_vertex].append(to_vertex)
        self.adj_list[to_vertex].append(from_vertex)  # For undirected graph
    
    def get_neighbors(self, vertex: int) -> list[int]:
        return self.adj_list[vertex]
    
    def has_edge(self, from_vertex: int, to_vertex: int) -> bool:
        return to_vertex in self.adj_list[from_vertex]

# Edge List
from dataclasses import dataclass

@dataclass
class Edge:
    from_vertex: int
    to_vertex: int
    weight: int

class GraphEdgeList:
    def __init__(self, vertices: int):
        self.vertices = vertices
        self.edges: list[Edge] = []
    
    def add_edge(self, from_vertex: int, to_vertex: int, weight: int = 1) -> None:
        self.edges.append(Edge(from_vertex, to_vertex, weight))
    
    def get_edges(self) -> list[Edge]:
        return self.edges
    
    def sort_by_weight(self) -> None:
        self.edges.sort(key=lambda edge: edge.weight)`,
  category: "Graph",
  keySteps: [
    "Adjacency matrix: an n by n table where M[u][v] holds the edge weight, None for no edge",
    "Adjacency list: for each vertex, a list of its neighbors",
    "Edge list: a flat list of (from, to, weight) records",
    "The matrix and list classes store each undirected edge in both directions; the edge list stores it once",
    "Pick by the operation you need most: edge lookup (matrix), neighbor scans (list), or sorting edges (edge list)",
  ],
  procedures: {
    "GRAPH-MATRIX": "GraphMatrix",
    "MATRIX-ADD-EDGE": "add_edge",
    "MATRIX-HAS-EDGE": "has_edge",
    "GET-WEIGHT": "get_weight",
    "GRAPH-LIST": "GraphList",
    "LIST-ADD-EDGE": "add_edge",
    "GET-NEIGHBORS": "get_neighbors",
    "LIST-HAS-EDGE": "has_edge",
    "GRAPH-EDGE-LIST": "GraphEdgeList",
    "EDGE-LIST-ADD-EDGE": "add_edge",
    "SORT-BY-WEIGHT": "sort_by_weight",
  },
};

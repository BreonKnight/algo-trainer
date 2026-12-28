import { BasePattern, PatternCategory } from "@/lib/patterns/types";

export const aStarSearchPattern: BasePattern = {
  title: "A* Search",
  description:
    "A graph algorithm that finds the shortest path between two nodes using a heuristic function to guide the search. It combines the advantages of Dijkstra's Algorithm (guaranteed shortest path) with the efficiency of a greedy search that always expands the most promising node. Older, worse entries for a node stay in the heap; a closed set skips them, which is safe because the straight line heuristic used here never overestimates and obeys the triangle inequality (it is consistent).",
  timeComplexity:
    "O(E log E), where E is the number of edges: every node is expanded at most once, and each edge can push one heap entry",
  spaceComplexity:
    "O(V + E): the scores, parents and closed set hold one entry per node, and the heap can hold one entry per edge",
  pseudocode: `// h is the straight line (Euclidean) distance between two nodes
HEURISTIC(a, b, G)
    dx ← G.x[a] - G.x[b]
    dy ← G.y[a] - G.y[b]
    return √(dx² + dy²)

// A vertex missing from g counts as g = ∞
A-STAR(start, goal, G)
    let open be a new min priority queue
    INSERT(open, start, 0)
    cameFrom ← empty map
    g[start] ← 0
    closed ← empty set
    while open is not empty
        current ← EXTRACT-MIN(open)
        if current ∈ closed
            continue                            // stale entry from before a better g was found
        add current to closed
        if current = goal
            return RECONSTRUCT-PATH(cameFrom, current)
        for each neighbor in G.Adj[current]
            tentative ← g[current] + G.cost(current, neighbor)
            if tentative < g[neighbor]
                cameFrom[neighbor] ← current
                g[neighbor] ← tentative
                f ← g[neighbor] + HEURISTIC(neighbor, goal, G)
                INSERT(open, neighbor, f)       // older entries are skipped when popped
    return NIL                                  // goal not reachable

RECONSTRUCT-PATH(cameFrom, current)
    path ← [current]
    while current has an entry in cameFrom
        current ← cameFrom[current]
        append current to path
    reverse path
    return path
`,
  keySteps: [
    "Push the start node with priority 0 and set g[start] = 0",
    "Pop the node with the smallest f = g + h; skip it if it is already closed, otherwise close it, and stop when it is the goal",
    "For each neighbor, compute g through the current node and keep it if it beats the best known g",
    "On an improvement, record the parent and push the neighbor with f = g + straight line distance to the goal",
    "Rebuild the path by following parents back from the goal, or return None if the queue empties",
  ],
  procedures: {
    HEURISTIC: "heuristic",
    "A-STAR": "a_star",
    "RECONSTRUCT-PATH": "reconstruct_path",
  },
  example: `graph = Graph()
  The six node grid from the code; every edge costs 1:
      D(0,1) -- E(1,1) -- F(2,1)
        |        |        |
      A(0,0) -- B(1,0) -- C(2,0)
  Nodes are numbered A=0, B=1, C=2, D=3, E=4, F=5.

a_star(0, 5, graph) -> [0, 1, 2, 5]
  g = cost so far, h = straight line distance to F, f = g + h
  expand A (g=0): push B (f = 1 + 1.41 = 2.41) and D (f = 1 + 2 = 3)
  expand B (g=1): push C (f = 2 + 1 = 3) and E (f = 2 + 1 = 3)
  D, C and E all have f = 3; ties go to the lower node number
  expand C (g=2): push F (f = 3 + 0 = 3)
  expand D, then E: neither finds a cheaper route to anything
  F comes off the queue, so the path is A, B, C, F with cost 3
  [0, 1, 4, 5] (A, B, E, F) costs 3 as well; either is a correct answer
`,
  implementation: `import heapq
import math


class PriorityQueue:
    def __init__(self):
        self.elements = []
    
    def empty(self):
        return len(self.elements) == 0
    
    def put(self, item, priority):
        heapq.heappush(self.elements, (priority, item))
    
    def get(self):
        return heapq.heappop(self.elements)[1]

def heuristic(a, b, graph):
    """Calculate Euclidean distance between two nodes"""
    dx = graph.nodes[a]['x'] - graph.nodes[b]['x']
    dy = graph.nodes[a]['y'] - graph.nodes[b]['y']
    return math.sqrt(dx * dx + dy * dy)

def reconstruct_path(came_from, current):
    """Reconstruct the path from start to goal"""
    path = [current]
    while current in came_from:
        current = came_from[current]
        path.append(current)
    path.reverse()
    return path

def a_star(start, goal, graph):
    """
    A* Search Algorithm
    
    Args:
        start: Starting node index
        goal: Goal node index
        graph: Graph object containing nodes and edges
    
    Returns:
        List of node indices representing the shortest path from start to goal
    """
    open_set = PriorityQueue()
    open_set.put(start, 0)
    
    came_from = {}
    g_score = {start: 0}
    f_score = {start: heuristic(start, goal, graph)}
    closed = set()
    
    while not open_set.empty():
        current = open_set.get()
        if current in closed:
            continue
        closed.add(current)
        
        if current == goal:
            return reconstruct_path(came_from, current)
        
        for neighbor in graph.neighbors(current):
            tentative_g_score = g_score[current] + graph.cost(current, neighbor)
            
            if neighbor not in g_score or tentative_g_score < g_score[neighbor]:
                came_from[neighbor] = current
                g_score[neighbor] = tentative_g_score
                f_score[neighbor] = g_score[neighbor] + heuristic(neighbor, goal, graph)
                open_set.put(neighbor, f_score[neighbor])
    
    return None  # No path found

# Example usage
class Graph:
    def __init__(self):
        self.nodes = [
            {'x': 0, 'y': 0},  # A
            {'x': 1, 'y': 0},  # B
            {'x': 2, 'y': 0},  # C
            {'x': 0, 'y': 1},  # D
            {'x': 1, 'y': 1},  # E
            {'x': 2, 'y': 1}   # F
        ]
        self.edges = [
            [0, 1], [1, 2], [0, 3], [1, 4],
            [2, 5], [3, 4], [4, 5]
        ]
    
    def neighbors(self, node):
        """Get all neighbors of a node"""
        neighbors = []
        for edge in self.edges:
            if edge[0] == node:
                neighbors.append(edge[1])
            elif edge[1] == node:
                neighbors.append(edge[0])
        return neighbors
    
    def cost(self, a, b):
        """Calculate cost between two nodes (Euclidean distance)"""
        dx = self.nodes[a]['x'] - self.nodes[b]['x']
        dy = self.nodes[a]['y'] - self.nodes[b]['y']
        return math.sqrt(dx * dx + dy * dy)

# Create graph and find path
graph = Graph()
start = 0  # A
goal = 5   # F
path = a_star(start, goal, graph)
print(path)  # Output: [0, 1, 4, 5] or similar shortest path
  `,
  category: "Graph" as PatternCategory,
};

import type { MonsterHunterAnswer } from "./types";

export const algorithmsAnswers: Record<string, MonsterHunterAnswer> = {
  "A* Search": {
    aliases: {
      PriorityQueue: "CampQueue",
      heuristic: "distance_to_nest",
      reconstruct_path: "retrace_route",
      a_star: "guided_route_to_nest",
      Graph: "ExpeditionMap",
    },
    implementation: `import heapq
import math


class CampQueue:
    def __init__(self):
        self.elements = []

    def empty(self):
        return len(self.elements) == 0

    def put(self, item, priority):
        heapq.heappush(self.elements, (priority, item))

    def get(self):
        return heapq.heappop(self.elements)[1]

def distance_to_nest(a, b, graph):
    """Straight line distance between two camps"""
    dx = graph.nodes[a]['x'] - graph.nodes[b]['x']
    dy = graph.nodes[a]['y'] - graph.nodes[b]['y']
    return math.sqrt(dx * dx + dy * dy)

def retrace_route(came_from, current):
    """Follow the trail markers back from the nest to the starting camp"""
    route = [current]
    while current in came_from:
        current = came_from[current]
        route.append(current)
    route.reverse()
    return route

def guided_route_to_nest(start, goal, graph):
    """
    A* search from a starting camp to the monster's nest.

    Args:
        start: Starting camp index
        goal: Nest camp index
        graph: Map object with camps and trails

    Returns:
        List of camp indices on the shortest route from start to goal
    """
    open_set = CampQueue()
    open_set.put(start, 0)

    came_from = {}
    g_score = {start: 0}
    f_score = {start: distance_to_nest(start, goal, graph)}
    closed = set()

    while not open_set.empty():
        current = open_set.get()
        # An older entry for a camp that is already closed
        if current in closed:
            continue
        closed.add(current)

        if current == goal:
            return retrace_route(came_from, current)

        for next_camp in graph.neighbors(current):
            tentative_g_score = g_score[current] + graph.cost(current, next_camp)

            if next_camp not in g_score or tentative_g_score < g_score[next_camp]:
                came_from[next_camp] = current
                g_score[next_camp] = tentative_g_score
                f_score[next_camp] = g_score[next_camp] + distance_to_nest(next_camp, goal, graph)
                open_set.put(next_camp, f_score[next_camp])

    return None  # The nest cannot be reached

class ExpeditionMap:
    def __init__(self):
        self.nodes = [
            {'x': 0, 'y': 0},  # A
            {'x': 1, 'y': 0},  # B
            {'x': 2, 'y': 0},  # C
            {'x': 0, 'y': 1},  # D
            {'x': 1, 'y': 1},  # E
            {'x': 2, 'y': 1}   # F, the nest
        ]
        self.edges = [
            [0, 1], [1, 2], [0, 3], [1, 4],
            [2, 5], [3, 4], [4, 5]
        ]

    def neighbors(self, node):
        """Camps one trail away from this camp"""
        neighbors = []
        for edge in self.edges:
            if edge[0] == node:
                neighbors.append(edge[1])
            elif edge[1] == node:
                neighbors.append(edge[0])
        return neighbors

    def cost(self, a, b):
        """Trail length between two camps (straight line distance)"""
        dx = self.nodes[a]['x'] - self.nodes[b]['x']
        dy = self.nodes[a]['y'] - self.nodes[b]['y']
        return math.sqrt(dx * dx + dy * dy)

hunting_map = ExpeditionMap()
print(guided_route_to_nest(0, 5, hunting_map))  # [0, 1, 2, 5], a shortest route`,
    example: `hunting_map = ExpeditionMap()
  The six camp map from the code; every trail costs 1:
      D(0,1) -- E(1,1) -- F(2,1)
        |        |        |
      A(0,0) -- B(1,0) -- C(2,0)
  Camps are numbered A=0, B=1, C=2, D=3, E=4, and the nest F=5.

guided_route_to_nest(0, 5, hunting_map) -> [0, 1, 2, 5]
  g = distance travelled, h = straight line distance to the nest F, f = g + h
  expand A (g=0): push B (f = 1 + 1.41 = 2.41) and D (f = 1 + 2 = 3)
  expand B (g=1): push C (f = 2 + 1 = 3) and E (f = 2 + 1 = 3)
  D, C and E all have f = 3; ties go to the lower camp number
  expand C (g=2): push the nest F (f = 3 + 0 = 3)
  expand D, then E: neither finds a shorter trail to anything
  F comes off the queue, so the route is A, B, C, F with length 3
  [0, 1, 4, 5] (A, B, E, F) is also length 3; either is a correct answer

guided_route_to_nest(3, 3, hunting_map) -> [3]
  Starting at the nest, the first camp popped is already the goal.
`,
  },
  DFS: {
    aliases: { dfs: "track_deep" },
    implementation: `def track_deep(graph, start, visited=None):
    """Follow each trail as far as it goes before turning back, in adjacency order."""
    if visited is None:
        visited = set()

    visited.add(start)
    route = [start]  # Record the zone when first reached

    for neighbor in graph[start]:
        if neighbor not in visited:
            route.extend(track_deep(graph, neighbor, visited))

    return route

# Example: zones of the hunting ground and their connecting trails
zones = {
    1: [2, 3],
    2: [1, 4, 5],
    3: [1, 4],
    4: [2, 3],
    5: [2, 6],
    6: [5]
}
print(track_deep(zones, 1))  # [1, 2, 4, 3, 5, 6]
`,
    example: `zones = {1: [2, 3], 2: [1, 4, 5], 3: [1, 4], 4: [2, 3], 5: [2, 6], 6: [5]}
      1 -- 2 -- 5
      |    |    |
      3 -- 4    6

  enter zone 1, follow the trail to its first unvisited neighbor 2
  enter zone 2, go on to 4
  enter zone 4, go on to 3 (2 is already visited)
  enter zone 3: 1 and 4 are visited, back up to 4, then to 2
  from 2, follow the trail to 5
  enter zone 5, go on to 6
  enter zone 6, then everything unwinds; 3 was already reached from 4

track_deep(zones, 1) -> [1, 2, 4, 3, 5, 6]
track_deep(zones, 6) -> [6, 5, 2, 1, 3, 4]
`,
  },
  BFS: {
    aliases: { bfs: "scout_rings" },
    implementation: `from collections import deque

def scout_rings(graph, start):
    """Survey every zone one trail away before any zone two trails away."""
    queued = {start}
    to_survey = deque([start])
    surveyed = []

    while to_survey:
        zone = to_survey.popleft()
        surveyed.append(zone)

        for next_zone in graph[zone]:
            if next_zone not in queued:
                queued.add(next_zone)  # Mark on queueing, so each zone is surveyed once
                to_survey.append(next_zone)

    return surveyed


zones = {
    1: [2, 3],
    2: [1, 4, 5],
    3: [1, 4],
    4: [2, 3],
    5: [2, 6],
    6: [5]
}
print(scout_rings(zones, 1))  # [1, 2, 3, 4, 5, 6]
`,
    example: `graph = {1: [2, 3], 2: [1, 4, 5], 3: [1, 4], 4: [2, 3], 5: [2, 6], 6: [5]}
      1 -- 2 -- 5
      |    |    |
      3 -- 4    6
  Scouts leave camp at zone 1.

  survey 1: queue 2, 3                to survey [2, 3]
  survey 2: queue 4, 5                to survey [3, 4, 5]
  survey 3: 1 and 4 already queued    to survey [4, 5]
  survey 4: nothing new               to survey [5]
  survey 5: queue 6                   to survey [6]
  survey 6: nothing new               to survey []

scout_rings(graph, 1) -> [1, 2, 3, 4, 5, 6]
scout_rings(graph, 6) -> [6, 5, 2, 1, 4, 3]
  From zone 6 the rings are 5, then 2, then 1 and 4, then 3.
`,
  },
  "DFS (Binary Tree)": {
    aliases: { TreeNode: "DenChamber", dfs_binary_tree: "explore_den" },
    implementation: `class DenChamber:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def explore_den(root):
    """One depth first walk of the den fills three logbooks."""
    visited = set()
    preorder = []
    inorder = []
    postorder = []

    def explore(chamber):
        if not chamber or chamber in visited:
            return

        # Preorder: log the chamber on arrival
        visited.add(chamber)
        preorder.append(chamber.val)

        explore(chamber.left)

        # Inorder: log it between the left and right passages
        inorder.append(chamber.val)

        explore(chamber.right)

        # Postorder: log it after both passages
        postorder.append(chamber.val)

    explore(root)
    return {
        'preorder': preorder,
        'inorder': inorder,
        'postorder': postorder
    }
`,
    example: `small_den = DenChamber(2, DenChamber(1), DenChamber(3))
       2
      / \\
     1   3
logs = explore_den(small_den)
logs.get("preorder") -> [2, 1, 3]
logs.get("inorder") -> [1, 2, 3]
logs.get("postorder") -> [1, 3, 2]

root = DenChamber(1, DenChamber(2, DenChamber(4), DenChamber(5)), DenChamber(3, DenChamber(6), DenChamber(7)))
         1
       /   \\
      2     3
     / \\   / \\
    4   5 6   7

orders = explore_den(root)
  At chamber 1: preorder logs 1, then the hunter goes into 2, then 4.
  Chamber 4 is a dead end, so it lands in all three logbooks at once.
  Back at 2: inorder logs 2, then the hunter takes the passage to 5, and so on.
orders.get("preorder") -> [1, 2, 4, 5, 3, 6, 7]
orders.get("inorder") -> [4, 2, 5, 1, 6, 3, 7]
orders.get("postorder") -> [4, 5, 2, 6, 7, 3, 1]
`,
  },
  "Dijkstra's Algorithm": {
    aliases: { dijkstra: "fastest_routes_from_camp" },
    implementation: `from heapq import heappush, heappop

def fastest_routes_from_camp(graph, source):
    """Shortest travel time from base camp to every zone."""
    # every zone, including ones that only appear at the end of a trail
    zones = dict.fromkeys([*graph, *(v for trails in graph.values() for v in trails)])
    times = {zone: float('infinity') for zone in zones}
    times[source] = 0

    # min heap of (travel time, zone)
    pq = [(0, source)]

    while pq:
        current_time, current_zone = heappop(pq)

        # a stale entry: a faster route was already found
        if current_time > times[current_zone]:
            continue

        for neighbor, minutes in graph.get(current_zone, {}).items():
            arrival = current_time + minutes

            if arrival < times[neighbor]:
                times[neighbor] = arrival
                heappush(pq, (arrival, neighbor))

    return times
`,
    example: `trails = {"A": {"B": 4, "C": 1}, "C": {"B": 2}, "B": {"D": 1}}
  Base camp: A

  Always pop the closest pair from the heap:
  pop (0, A): B = 4, C = 1
  pop (1, C): going through C makes B = 1 + 2 = 3, push (3, B)
  pop (3, B): D = 3 + 1 = 4
  pop (4, B): 4 > times[B] = 3, so this stale pair is skipped
  pop (4, D): no outgoing trails

fastest_routes_from_camp(trails, "A") -> {"A": 0, "B": 3, "C": 1, "D": 4}

graph = {"A": {"B": 4, "C": 2}, "B": {"E": 5}, "C": {"D": 3}, "D": {"E": 2}, "E": {}}
fastest_routes_from_camp(graph, "A") -> {"A": 0, "B": 4, "C": 2, "D": 5, "E": 7}
`,
  },
  "Kosaraju's Algorithm": {
    aliases: { kosaraju: "find_trail_regions" },
    implementation: `def find_trail_regions(graph):
    """Group zones into regions where every zone can reach every other over one way trails."""
    # Give every zone an entry, including ones that only appear as a trail's end
    graph = {v: graph.get(v, []) for v in dict.fromkeys([*graph, *(u for vs in graph.values() for u in vs)])}

    # Step 1: first search, logging zones as they finish
    def scout_forward(v, visited, order):
        visited[v] = True
        for u in graph[v]:
            if not visited[u]:
                scout_forward(u, visited, order)
        order.append(v)

    # Step 2: reverse every trail
    def reverse_trails():
        reversed_map = {v: [] for v in graph}
        for v in graph:
            for u in graph[v]:
                reversed_map[u].append(v)
        return reversed_map

    # Step 3: search the reversed map; each search collects one region
    def scout_back(v, visited, region):
        visited[v] = True
        region.append(v)
        for u in reversed_map[v]:
            if not visited[u]:
                scout_back(u, visited, region)

    V = len(graph)
    visited = {v: False for v in graph}
    order = []

    for v in graph:
        if not visited[v]:
            scout_forward(v, visited, order)

    reversed_map = reverse_trails()

    # Clear the marks and collect regions from the last finished zone backward
    visited = {v: False for v in graph}
    regions = []

    for v in reversed(order):
        if not visited[v]:
            region = []
            scout_back(v, visited, region)
            regions.append(region)

    return regions
`,
    example: `trails = {"A": ["B"], "B": ["C"], "C": ["A", "D"], "D": ["E"], "E": ["D"]}

    A -> B -> C -> D -> E
    ^         |    ^    |
    +---------+    +----+

  Pass 1: search the map from A, logging zones as they finish:
  order = ["E", "D", "C", "B", "A"]
  Pass 2: reverse every trail, then search from the last finished zone backward (A first).
  Each search in this pass collects exactly one region:
  from A: reaches C, then B          gives ["A", "C", "B"]
  B and C are already done
  from D: reaches E (its reversed trail to C leads to a done zone)   gives ["D", "E"]

find_trail_regions(trails) -> [["A", "C", "B"], ["D", "E"]]

graph = {0: [1], 1: [2], 2: [0, 3], 3: [4], 4: [5, 7], 5: [6], 6: [4], 7: []}
find_trail_regions(graph) -> [[0, 2, 1], [3], [4, 6, 5], [7]]
  Zones 3 and 7 sit on no loop, so each is a region of its own.
`,
  },
  "Articulation Points": {
    aliases: { find_articulation_points: "find_chokepoint_zones" },
    implementation: `def find_chokepoint_zones(graph):
    """Zones whose blocking would cut the map into more pieces."""
    def dfs(u, parent, visited, disc, low, time, chokepoints):
        # zones reached first from u in the search tree
        children = 0

        visited[u] = True

        disc[u] = low[u] = time[0]
        time[0] += 1

        for v in graph[u]:
            if not visited[v]:
                children += 1
                dfs(v, u, visited, disc, low, time, chokepoints)

                # can v's part of the search climb above u?
                low[u] = min(low[u], low[v])

                # the starting zone is a chokepoint when it has two or more children
                if parent is None and children > 1:
                    chokepoints.add(u)

                # any other zone is one when a child cannot climb above it
                if parent is not None and low[v] >= disc[u]:
                    chokepoints.add(u)

            # a back trail to an earlier zone
            elif v != parent:
                low[u] = min(low[u], disc[v])

    visited = {v: False for v in graph}
    disc = {v: float("inf") for v in graph}
    low = {v: float("inf") for v in graph}
    time = [0]
    chokepoints = set()

    # start a new search from every zone not reached yet
    for i in graph:
        if not visited[i]:
            dfs(i, None, visited, disc, low, time, chokepoints)

    return list(chokepoints)
`,
    example: `  A zone is a chokepoint if blocking it splits the map into more pieces.

    A
    | \\
    |  C --- D --- E
    | /
    B

zones = {"A": ["B", "C"], "B": ["A", "C"], "C": ["A", "B", "D"], "D": ["C", "E"], "E": ["D"]}

  DFS from A records each zone's discovery time (disc) and the earliest
  time reachable from its part of the search (low).
  A zone u other than the start is a chokepoint when some child v has low[v] >= disc[u].
  The start is one when it has two or more search children.

  DFS order: A 0, B 1, C 2, D 3, E 4
  D: E cannot reach above D, so D is a chokepoint
  C: nothing under D reaches above C, so C is a chokepoint
  A is the start with one child; B is not, because the triangle gives another way around.

sorted(find_chokepoint_zones(zones)) -> ["C", "D"]
  The result comes from a set, so it is sorted here to give a fixed order.

graph = {0: [1, 2], 1: [0, 2], 2: [0, 1, 3], 3: [2, 4, 5], 4: [3, 5], 5: [3, 4, 6], 6: [5]}
sorted(find_chokepoint_zones(graph)) -> [2, 3, 5]
`,
  },
  Bridges: {
    aliases: { find_bridges: "find_rope_bridges" },
    implementation: `def find_rope_bridges(graph):
    """Every trail whose collapse would split the map (Tarjan's method)."""
    def dfs(u, parent, visited, disc, low, time, bridges):
        visited[u] = True

        disc[u] = low[u] = time[0]
        time[0] += 1

        # skip the trail back to the parent only once, so a doubled trail still counts as a cycle
        skipped_parent = False
        for v in graph[u]:
            if not visited[v]:
                dfs(v, u, visited, disc, low, time, bridges)

                # can v's part of the search climb back to u or above?
                low[u] = min(low[u], low[v])

                # nothing below v reaches back to u, so this trail is a rope bridge
                if low[v] > disc[u]:
                    bridges.append((u, v))

            elif v == parent and not skipped_parent:
                skipped_parent = True
            else:
                # a back trail to an earlier zone
                low[u] = min(low[u], disc[v])

    visited = {v: False for v in graph}
    disc = {v: float("inf") for v in graph}
    low = {v: float("inf") for v in graph}
    time = [0]
    bridges = []

    # start a new search from every zone not reached yet
    for i in graph:
        if not visited[i]:
            dfs(i, None, visited, disc, low, time, bridges)

    return bridges
`,
    example: `  A trail is a rope bridge if its collapse splits the map into more pieces.

      0
     / \\
    1---2
    |
    3

zones = {0: [1, 2], 1: [0, 2, 3], 2: [0, 1], 3: [1]}

  The search reaches 0, 1, 2 at times 0, 1, 2.
  From 2 the trail back to 0 sets low[2] to 0, which passes up to low[1].
  Zone 3 gets time 3 and has no other trail, so low[3] = 3 > disc[1] = 1.
find_rope_bridges(zones) -> [(1, 3)]

graph = {0: [1, 2], 1: [0, 2], 2: [0, 1, 3], 3: [2, 4, 5], 4: [3, 5], 5: [3, 4, 6], 6: [5]}
  Trails 2 to 3 and 5 to 6 are bridges; 3, 4 and 5 form a cycle, so none of those trails is one.
  Trail 5 to 6 is found first because the deeper search call finishes first.
find_rope_bridges(graph) -> [(5, 6), (2, 3)]

  Two parallel trails between the same pair form a cycle, so neither is a bridge:
find_rope_bridges({0: [1, 1], 1: [0, 0]}) -> []
`,
  },
  "Strongly Connected Components": {
    aliases: { tarjan_scc: "ledge_regions" },
    implementation: `from typing import List


def ledge_regions(graph: List[List[int]]) -> List[List[int]]:
    """Tarjan's algorithm: every group of mutually reachable zones in one DFS.

    graph[u] lists the zones reachable from u by one trail or ledge; zones are 0 to n - 1.
    """
    n = len(graph)
    index = [None] * n  # Order in which the search first reached each zone
    low = [0] * n  # Smallest index reachable from the zone's subtree
    on_stack = [False] * n
    stack = []
    regions = []
    counter = 0

    def explore(u: int) -> None:
        nonlocal counter
        index[u] = low[u] = counter
        counter += 1
        stack.append(u)
        on_stack[u] = True

        for v in graph[u]:
            if index[v] is None:
                explore(v)
                low[u] = min(low[u], low[v])
            elif on_stack[v]:
                # v is still on the stack: a trail back into the current region
                low[u] = min(low[u], index[v])

        if low[u] == index[u]:
            # u is the root of a region: every zone above it on the stack belongs to it
            region = []
            while True:
                v = stack.pop()
                on_stack[v] = False
                region.append(v)
                if v == u:
                    break
            regions.append(region)

    for u in range(n):
        if index[u] is None:
            explore(u)
    return regions


# Zones 0, 1, 2 loop, zones 3, 4, 5 loop, and a one way ledge drops from 1 to 3
zone_map = [[1], [2, 3], [0], [4], [5], [3]]
print(ledge_regions(zone_map))  # [[5, 4, 3], [2, 1, 0]]`,
    example: `zones = [[1], [2, 3], [0], [4], [5], [3]]
  Trails: 0 -> 1 -> 2 -> 0 (a loop), a one way ledge 1 -> 3, and 3 -> 4 -> 5 -> 3 (a loop)

  explore 0 (index 0), explore 1 (index 1), explore 2 (index 2)
    2 -> 0: zone 0 is on the stack, so low[2] = 0, then back at 1, low[1] = 0
  1 -> 3: explore 3 (index 3), explore 4 (index 4), explore 5 (index 5)
    5 -> 3: zone 3 is on the stack, so low[5] = 3, then low[4] = 3
    3 finishes with low[3] = index[3]: pop 5, 4, 3, giving region [5, 4, 3]
  0 finishes with low[0] = index[0]: pop 2, 1, 0, giving region [2, 1, 0]
  Hunters can drop from region [2, 1, 0] into [5, 4, 3] but never climb back.

ledge_regions(zones) -> [[5, 4, 3], [2, 1, 0]]
ledge_regions([[1], []]) -> [[1], [0]]
  A single ledge from 0 to 1 leaves each zone in its own region.
`,
  },
  "Network Flow": {
    aliases: { Edge: "Trail", NetworkFlow: "SupplyNetwork", build_network: "build_supply_network" },
    implementation: `from collections import deque
from typing import List, Optional

class Trail:
    """One direction of a supply trail, with the room it has left."""

    def __init__(self, to: int, rev: int, capacity: int):
        self.to = to
        self.rev = rev  # Index of the paired reverse trail in graph[to]
        self.capacity = capacity

class SupplyNetwork:
    def __init__(self, n: int):
        self.size = n
        self.graph: List[List[Trail]] = [[] for _ in range(n)]

    def add_edge(self, fr: int, to: int, cap: int) -> None:
        forward = Trail(to, len(self.graph[to]), cap)
        backward = Trail(fr, len(self.graph[fr]), 0)
        self.graph[fr].append(forward)
        self.graph[to].append(backward)

    def bfs_level(self, s: int, t: int, level: List[int]) -> bool:
        # Label every zone with its BFS distance from the village
        level[:] = [-1] * self.size
        level[s] = 0
        q = deque([s])

        while q:
            zone = q.popleft()
            for trail in self.graph[zone]:
                if trail.capacity > 0 and level[trail.to] < 0:
                    level[trail.to] = level[zone] + 1
                    q.append(trail.to)

        return level[t] != -1

    def dfs_flow(self, v: int, t: int, f: int, level: List[int], ptr: List[int]) -> int:
        # Push supplies only along trails that go exactly one level deeper
        if v == t:
            return f

        while ptr[v] < len(self.graph[v]):
            trail = self.graph[v][ptr[v]]
            if trail.capacity > 0 and level[v] < level[trail.to]:
                d = self.dfs_flow(trail.to, t, min(f, trail.capacity), level, ptr)
                if d > 0:
                    trail.capacity -= d
                    self.graph[trail.to][trail.rev].capacity += d
                    return d
            ptr[v] += 1

        return 0

    def dinic(self, s: int, t: int) -> int:
        flow = 0
        level = [0] * self.size
        ptr = [0] * self.size

        while self.bfs_level(s, t, level):
            ptr[:] = [0] * self.size
            while True:
                f = self.dfs_flow(s, t, float('inf'), level, ptr)
                if f == 0:
                    break
                flow += f

        return flow

    def edmonds_karp(self, s: int, t: int) -> int:
        flow = 0
        # parent[v] is the trail the BFS used to reach v, so the route is
        # retraced along exactly those trails (parallel trails included)
        parent: List[Optional[Trail]] = [None] * self.size

        def bfs() -> bool:
            parent[:] = [None] * self.size
            visited = [False] * self.size
            visited[s] = True
            q = deque([s])

            while q:
                zone = q.popleft()
                for trail in self.graph[zone]:
                    if trail.capacity > 0 and not visited[trail.to]:
                        visited[trail.to] = True
                        parent[trail.to] = trail
                        if trail.to == t:
                            return True
                        q.append(trail.to)

            return False

        while bfs():
            # The narrowest trail on the shortest route limits the shipment
            shipment = float('inf')
            v = t
            while v != s:
                trail = parent[v]
                shipment = min(shipment, trail.capacity)
                v = self.graph[trail.to][trail.rev].to

            v = t
            while v != s:
                trail = parent[v]
                trail.capacity -= shipment
                reverse = self.graph[trail.to][trail.rev]
                reverse.capacity += shipment
                v = reverse.to

            flow += shipment

        return flow

    def ford_fulkerson(self, s: int, t: int) -> int:
        flow = 0
        parent = [-1] * self.size

        def dfs(v: int, min_cap: int) -> int:
            # Take the first trail with room, as deep as it goes
            if v == t:
                return min_cap

            for trail in self.graph[v]:
                if trail.capacity > 0 and parent[trail.to] == -1:
                    parent[trail.to] = v
                    f = dfs(trail.to, min(min_cap, trail.capacity))
                    if f > 0:
                        trail.capacity -= f
                        self.graph[trail.to][trail.rev].capacity += f
                        return f

            return 0

        while True:
            parent[:] = [-1] * self.size
            parent[s] = -2
            f = dfs(s, float('inf'))
            if f == 0:
                break
            flow += f

        return flow

# Example: village 0 sends supplies to camp 3
n = 4
village = 0
camp = 3

# Trails (from, to, capacity)
trails = [
    (0, 1, 3),
    (0, 2, 2),
    (1, 2, 1),
    (1, 3, 2),
    (2, 3, 3)
]

# Each method uses up trail capacity, so give each a fresh network
def build_supply_network() -> SupplyNetwork:
    net = SupplyNetwork(n)
    for fr, to, cap in trails:
        net.add_edge(fr, to, cap)
    return net

print(f"Dinic's algorithm max flow: {build_supply_network().dinic(village, camp)}")  # 5
print(f"Edmonds-Karp max flow: {build_supply_network().edmonds_karp(village, camp)}")  # 5
print(f"Ford-Fulkerson max flow: {build_supply_network().ford_fulkerson(village, camp)}")  # 5
`,
    example: `  Four zones: village s = 0, camp t = 3. Each trail is (from, to, capacity).
  Each method uses up trail capacity, so each gets a fresh network.
routes = [[0, 1, 3], [0, 2, 2], [1, 2, 1], [1, 3, 2], [2, 3, 3]]

a = SupplyNetwork(4)
for fr, to, cap in routes:
    a.add_edge(fr, to, cap)
a.dinic(0, 3) -> 5
  Phase 1, levels [0, 1, 1, 2]: the sideways trail 1 to 2 stays on one level, so it is ignored
    0, 1, 3 pushes 2;  0, 2, 3 pushes 2
  Phase 2, levels [0, 1, 2, 3] (2 is now reached through trail 1 to 2):
    0, 1, 2, 3 pushes 1
  Phase 3: BFS cannot reach camp 3, so the total is 2 + 2 + 1 = 5

b = SupplyNetwork(4)
for fr, to, cap in routes:
    b.add_edge(fr, to, cap)
b.edmonds_karp(0, 3) -> 5
  Shortest routes first, one per BFS:
  0, 1, 3 (2), then 0, 2, 3 (2), then 0, 1, 2, 3 (1)

c = SupplyNetwork(4)
for fr, to, cap in routes:
    c.add_edge(fr, to, cap)
c.ford_fulkerson(0, 3) -> 5
  DFS takes the first trail with room, which can give longer routes:
  0, 1, 2, 3 (1), then 0, 1, 3 (2), then 0, 2, 3 (2). Total 1 + 2 + 2 = 5

  Why no more fits: split the zones into {0} and {1, 2, 3}.
  Every unit of supplies must leave the village, and the only trails that do
  are 0 to 1 (3) and 0 to 2 (2). That cut has capacity 5, so 5 is the
  maximum (max flow = min cut).
`,
  },
  "Maximum Bipartite Matching": {
    aliases: { max_bipartite_matching: "pair_hunters_with_quests" },
    implementation: `from typing import List

def pair_hunters_with_quests(graph: List[List[int]], n: int, m: int) -> int:
    """
    Most hunter and quest pairings, where each quest takes one hunter.

    graph[u][v] is truthy when hunter u accepts quest v; n hunters, m quests.
    """
    quest_holder = [-1] * m
    pairings = 0

    def try_assign(u: int, seen: List[bool]) -> bool:
        """Depth first search for an augmenting path that gives hunter u a quest."""
        for v in range(m):
            if graph[u][v] and not seen[v]:
                seen[v] = True
                # take a free quest, or bump its hunter onto another quest they accept
                if quest_holder[v] == -1 or try_assign(quest_holder[v], seen):
                    quest_holder[v] = u
                    return True
        return False

    for u in range(n):
        seen = [False] * m
        if try_assign(u, seen):
            pairings += 1

    return pairings

accepts = [
    [1, 1],  # hunter A accepts quests 1 and 2
    [1, 0],  # hunter B accepts only quest 1
]
print(f"Pairings: {pair_hunters_with_quests(accepts, 2, 2)}")  # 2
`,
    example: `accepts = [[1, 1], [1, 0]]
  Row u lists which quests hunter u accepts: A (row 0) takes quest 1 or 2, B (row 1) only quest 1.
  A takes quest 1, the first free one.
  B wants quest 1, which A holds, so the search asks A to move;
  A tries quest 2, finds it free and takes it. Then B gets quest 1.
pair_hunters_with_quests(accepts, 2, 2) -> 2

board = [[0, 1, 1, 0, 0, 0], [1, 0, 0, 1, 0, 0], [0, 0, 1, 0, 0, 0], [0, 0, 1, 1, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 1]]
  u = 0: quest 1 is free, take it       holder = [-1, 0, -1, -1, -1, -1]
  u = 1: quest 0 is free, take it       holder = [1, 0, -1, -1, -1, -1]
  u = 2: quest 2 is free, take it       holder = [1, 0, 2, -1, -1, -1]
  u = 3: quest 2 is held by 2, and 2 has no other option; quest 3 is free, take it
                                        holder = [1, 0, 2, 3, -1, -1]
  u = 4: accepts no quest, no pairing
  u = 5: quest 5 is free, take it       holder = [1, 0, 2, 3, -1, 5]
pair_hunters_with_quests(board, 6, 6) -> 5
`,
  },
  "Grid Traversal": {
    aliases: {
      spiral_traversal: "spiral_sweep",
      diagonal_traversal: "diagonal_sweep",
      zigzag_traversal: "zigzag_sweep",
    },
    implementation: `def spiral_sweep(grid: list[list[int]]) -> list[int]:
    """
    Sweep a map of zones in a spiral, moving four bounds inward.

    Args:
        grid: Rectangular map of zones

    Returns:
        Zones in spiral order
    """
    if not grid or not grid[0]:
        return []
    route = []
    top, bottom = 0, len(grid) - 1
    left, right = 0, len(grid[0]) - 1

    while top <= bottom and left <= right:
        # Top edge
        for i in range(left, right + 1):
            route.append(grid[top][i])
        top += 1

        # Right edge
        for i in range(top, bottom + 1):
            route.append(grid[i][right])
        right -= 1

        if top <= bottom:
            # Bottom edge
            for i in range(right, left - 1, -1):
                route.append(grid[bottom][i])
            bottom -= 1

        if left <= right:
            # Left edge
            for i in range(bottom, top - 1, -1):
                route.append(grid[i][left])
            left += 1

    return route

def diagonal_sweep(grid: list[list[int]]) -> list[int]:
    """
    Sweep a map of zones one anti diagonal at a time, alternating direction.

    Args:
        grid: Rectangular map of zones

    Returns:
        Zones in diagonal order
    """
    if not grid or not grid[0]:
        return []
    route = []
    m, n = len(grid), len(grid[0])

    for d in range(m + n - 1):
        if d % 2 == 0:
            # Climb up and to the right
            i = min(d, m - 1)
            j = d - i
            while i >= 0 and j < n:
                route.append(grid[i][j])
                i -= 1
                j += 1
        else:
            # Drop down and to the left
            j = min(d, n - 1)
            i = d - j
            while j >= 0 and i < m:
                route.append(grid[i][j])
                i += 1
                j -= 1

    return route

def zigzag_sweep(grid: list[list[int]]) -> list[int]:
    """
    Sweep a map of zones row by row, alternating direction.

    Args:
        grid: Rectangular map of zones

    Returns:
        Zones in zigzag order
    """
    if not grid or not grid[0]:
        return []
    route = []
    m, n = len(grid), len(grid[0])

    for i in range(m):
        if i % 2 == 0:
            # Left to right
            for j in range(n):
                route.append(grid[i][j])
        else:
            # Right to left
            for j in range(n - 1, -1, -1):
                route.append(grid[i][j])

    return route

zone_map = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

print(spiral_sweep(zone_map))  # [1, 2, 3, 6, 9, 8, 7, 4, 5]
print(diagonal_sweep(zone_map))  # [1, 2, 4, 7, 5, 3, 6, 8, 9]
print(zigzag_sweep(zone_map))  # [1, 2, 3, 6, 5, 4, 7, 8, 9]`,
    example: `zones = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
  [1, 2, 3]
  [4, 5, 6]
  [7, 8, 9]

spiral_sweep(zones) -> [1, 2, 3, 6, 9, 8, 7, 4, 5]
  right along the top edge, down the right, left along the bottom, up, then the center zone

diagonal_sweep(zones) -> [1, 2, 4, 7, 5, 3, 6, 8, 9]
  d = 0: 1;  d = 1 (down): 2 4;  d = 2 (up): 7 5 3;  d = 3 (down): 6 8;  d = 4: 9
  each anti diagonal holds the zones whose row plus column equals d

zigzag_sweep(zones) -> [1, 2, 3, 6, 5, 4, 7, 8, 9]
  rows left to right, then right to left, alternating

wide = [[1, 2, 3, 4], [5, 6, 7, 8]]
diagonal_sweep(wide) -> [1, 2, 5, 6, 3, 4, 7, 8]
spiral_sweep(wide) -> [1, 2, 3, 4, 8, 7, 6, 5]
`,
  },
  "Kruskal's Algorithm": {
    aliases: { UnionFind: "CampLinks", kruskal: "cheapest_trail_network" },
    implementation: `class CampLinks:
    def __init__(self, vertices):
        self.parent = {v: v for v in vertices}
        self.rank = {v: 0 for v in vertices}

    def find(self, item):
        if self.parent[item] != item:
            self.parent[item] = self.find(self.parent[item])
        return self.parent[item]

    def union(self, x, y):
        px, py = self.find(x), self.find(y)
        if px == py:
            return
        if self.rank[px] < self.rank[py]:
            px, py = py, px
        self.parent[py] = px
        if self.rank[px] == self.rank[py]:
            self.rank[px] += 1

def cheapest_trail_network(graph):
    """Connect every camp with the least total trail cost (Kruskal's algorithm)."""
    # Collect each trail once, even if it is stored in one direction only
    trails, seen, camps = [], set(), set(graph)
    for u in graph:
        for v, cost in graph[u].items():
            camps.add(v)
            a, b = (u, v) if u < v else (v, u)
            if (a, b) not in seen:
                seen.add((a, b))
                trails.append((cost, a, b))

    # Cheapest trails first
    trails.sort()

    links = CampLinks(camps)

    network = []
    for cost, u, v in trails:
        # Build the trail only if it joins two camps not yet connected
        if links.find(u) != links.find(v):
            links.union(u, v)
            network.append((u, v, cost))

    return network`,
    example: `camps = {"A": {"B": 4, "C": 1}, "B": {"A": 4, "C": 2, "D": 5}, "C": {"A": 1, "B": 2, "D": 8}, "D": {"B": 5, "C": 8}}

      A --4-- B
      |     / |
      1   2   5
      | /     |
      C --8-- D

  Sort every trail by cost and build it unless both camps are already connected:
  A to C (1): build
  B to C (2): build
  A to B (4): A and B are already joined through C, skip
  B to D (5): build
  C to D (8): skip
  Total cost 1 + 2 + 5 = 8

cheapest_trail_network(camps) -> [("A", "C", 1), ("B", "C", 2), ("B", "D", 5)]

outposts = {"A": {"B": 3, "D": 5}, "B": {"A": 3, "C": 4, "D": 1}, "C": {"B": 4, "D": 2}, "D": {"A": 5, "B": 1, "C": 2}}
cheapest_trail_network(outposts) -> [("B", "D", 1), ("C", "D", 2), ("A", "B", 3)]
  B to C (4) is skipped because B and C are already joined through D; total cost 6
`,
  },
  "Prim's Algorithm": {
    aliases: { prim: "spread_from_base_camp" },
    implementation: `from heapq import heappush, heappop

def spread_from_base_camp(graph, start):
    """Grow the cheapest trail network from one base camp (a minimum spanning tree)."""
    network = []
    connected = set([start])
    candidates = []  # Min heap of (cost, from camp, to camp)

    for to_camp, cost in graph[start].items():
        heappush(candidates, (cost, start, to_camp))

    while candidates and len(connected) < len(graph):
        cost, from_camp, to_camp = heappop(candidates)

        if to_camp in connected:
            continue  # Its far camp is already on the network

        connected.add(to_camp)
        network.append((from_camp, to_camp, cost))

        # Trails out of the newly connected camp become candidates
        for next_camp, next_cost in graph[to_camp].items():
            if next_camp not in connected:
                heappush(candidates, (next_cost, to_camp, next_camp))

    return network
`,
    example: `graph = {"A": {"B": 4, "C": 1}, "B": {"A": 4, "C": 2, "D": 5}, "C": {"A": 1, "B": 2, "D": 8}, "D": {"B": 5, "C": 8}}

      A --4-- B
      |     / |
      1   2   5
      | /     |
      C --8-- D

  spread_from_base_camp(graph, "A") grows one network from camp A, always
  building the cheapest trail that reaches a camp not yet connected:

  connected {A}        heap: A-C 1, A-B 4                 build A-C (1)
  connected {A, C}     heap: C-B 2, A-B 4, C-D 8          build C-B (2)
  connected {A, B, C}  heap: A-B 4, B-D 5, C-D 8          A-B pops, B is connected, skip
                       heap: B-D 5, C-D 8                 build B-D (5)
  every camp is connected, so the loop stops with C-D still on the heap; total cost 8

spread_from_base_camp(graph, "A") -> [("A", "C", 1), ("C", "B", 2), ("B", "D", 5)]  (total cost 8)
`,
  },
  "Bellman-Ford": {
    aliases: { bellman_ford: "stamina_routes" },
    implementation: `def stamina_routes(graph, source):
    """Cheapest stamina cost from source to every camp, or None if a loop keeps paying back."""
    # Every camp, including ones that only appear as a route's destination
    vertices = list(dict.fromkeys([*graph, *(v for edges in graph.values() for v in edges)]))
    stamina = {vertex: float('infinity') for vertex in vertices}
    stamina[source] = 0

    # Relax every route V-1 times
    V = len(vertices)
    for _ in range(V - 1):
        for u in graph:
            for v, weight in graph[u].items():
                if stamina[u] + weight < stamina[v]:
                    stamina[v] = stamina[u] + weight

    # One more pass: any route that still helps sits on a hot spring loop
    for u in graph:
        for v, weight in graph[u].items():
            if stamina[u] + weight < stamina[v]:
                return None  # Negative cycle

    return stamina
`,
    example: `routes = {"A": {"B": 4, "C": 5}, "B": {}, "C": {"B": -3}}
  Start at camp A. The route C to B passes a hot spring and gives 3 stamina back.

  Relax every route V - 1 = 2 times, visiting A, B, C in order:
  pass 1: B = 4, C = 5, then B = min(4, 5 - 3) = 2
  pass 2 changes nothing
  A last pass finds no route that still improves, so there is no negative cycle.

stamina_routes(routes, "A") -> {"A": 0, "B": 2, "C": 5}

looped = {"A": {"B": 4, "C": 5}, "B": {"C": 1}, "C": {"B": -3}}
  The loop C, B, C has total cost -3 + 1 = -2, so costs keep falling.
stamina_routes(looped, "A") -> None
`,
  },
  "Floyd-Warshall Algorithm": {
    aliases: { floyd_warshall: "camp_to_camp_times" },
    implementation: `def camp_to_camp_times(graph):
    """Shortest travel time between every pair of camps, or None on a negative loop."""
    camps = list(graph.keys())
    n = len(camps)
    times = {i: {j: float('infinity') for j in camps} for i in camps}

    # Direct trails, and zero time to stay put
    for i in camps:
        times[i][i] = 0
        for j, weight in graph[i].items():
            times[i][j] = weight

    # Allow each camp k in turn as a stopover
    for k in camps:
        for i in camps:
            for j in camps:
                if times[i][k] + times[k][j] < times[i][j]:
                    times[i][j] = times[i][k] + times[k][j]

    # A camp that can reach itself at negative cost lies on a negative loop,
    # and then shortest times are not defined
    if any(times[v][v] < 0 for v in camps):
        return None
    return times
`,
    example: `trails = {"A": {"B": 5, "C": 2}, "B": {}, "C": {"B": 1}}

  Start:          A    B    C
             A    0    5    2
             B   inf   0   inf
             C   inf   1    0

  k = A: nothing improves, since no trail leads into A.
  k = B: B has no outgoing trails, so nothing improves.
  k = C: A to B becomes A, C, B = 2 + 1 = 3, which beats 5.

  Result:         A    B    C
             A    0    3    2
             B   inf   0   inf
             C   inf   1    0

times = camp_to_camp_times(trails)
times.get("A") -> {"A": 0, "B": 3, "C": 2}
times.get("C").get("B") -> 1
times.get("B").get("A") == float("inf") -> True
  B has no outgoing trails, so A stays out of reach from B.
`,
  },
  "Ford-Fulkerson Algorithm": {
    aliases: { FordFulkerson: "SupplyCartRouter" },
    implementation: `class SupplyCartRouter:
    """Maximum cart flow by repeatedly finding any trail path with spare room using DFS."""

    def __init__(self, vertices: int):
        self.vertices = vertices
        # capacity[u][v] is the cart room still left from u to v (the residual graph)
        self.capacity = [[0] * vertices for _ in range(vertices)]

    def add_edge(self, from_vertex: int, to_vertex: int, capacity: int) -> None:
        # += so that two trails between the same pair add their room
        self.capacity[from_vertex][to_vertex] += capacity

    def _augment(self, u: int, sink: int, flow: int, visited: list) -> int:
        """Send up to flow carts from u to the camp along one path; return how many went."""
        if u == sink:
            return flow
        visited[u] = True
        for v in range(self.vertices):
            if not visited[v] and self.capacity[u][v] > 0:
                sent = self._augment(v, sink, min(flow, self.capacity[u][v]), visited)
                if sent > 0:
                    self.capacity[u][v] -= sent
                    self.capacity[v][u] += sent  # Reverse room lets a later path undo this
                    return sent
        return 0

    def find_max_flow(self, source: int, sink: int) -> int:
        total_carts = 0
        while True:
            sent = self._augment(source, sink, float("inf"), [False] * self.vertices)
            if sent == 0:
                return total_carts  # No trail path with spare room is left
            total_carts += sent


router = SupplyCartRouter(4)
for u, v, c in [(0, 1, 3), (0, 2, 2), (1, 2, 1), (1, 3, 2), (2, 3, 3)]:
    router.add_edge(u, v, c)
print(router.find_max_flow(0, 3))  # 5`,
    example: `trails = SupplyCartRouter(4)
for u, v, c in [(0, 1, 3), (0, 2, 2), (1, 2, 1), (1, 3, 2), (2, 3, 3)]:
    trails.add_edge(u, v, c)
  Trails (from, to, cart room); the village is 0 and the front line camp is 3.

  DFS paths, trying the lowest numbered zone first:
  0, 1, 2, 3   tightest trail 1 (1 to 2)
  0, 1, 3      tightest trail 2 (1 to 3)
  0, 2, 3      tightest trail 2 (0 to 2)
  No path with spare room is left. Total: 1 + 2 + 2 = 5,
  which matches the 3 + 2 room leaving the village.

trails.find_max_flow(0, 3) -> 5

net = SupplyCartRouter(6)
for u, v, c in [(0, 1, 16), (0, 2, 13), (1, 2, 10), (2, 1, 4), (1, 3, 12), (3, 2, 9), (2, 4, 14), (4, 3, 7), (3, 5, 20), (4, 5, 4)]:
    net.add_edge(u, v, c)
  A larger supply map: one path, 0, 2, 3, 5, uses reverse room on 3 to 2
  to take back carts sent earlier.
net.find_max_flow(0, 5) -> 23
`,
  },
  "Hopcroft-Karp's Algorithm": {
    aliases: { HopcroftKarp: "LayeredQuestBoard" },
    implementation: `from collections import deque

class LayeredQuestBoard:
    """Pair hunters (left) with quests (right) in phases of shortest augmenting paths."""

    def __init__(self, left_size: int, right_size: int):
        self.left_size = left_size
        self.right_size = right_size
        self.graph = [[] for _ in range(left_size)]
        self.left_match = [-1] * left_size
        self.right_match = [-1] * right_size
        self.dist = [0] * left_size

    def add_edge(self, left: int, right: int) -> None:
        self.graph[left].append(right)  # Hunter left accepts quest right

    def _bfs(self) -> bool:
        queue = deque()

        # Unpaired hunters form layer 0
        for i in range(self.left_size):
            if self.left_match[i] == -1:
                self.dist[i] = 0
                queue.append(i)
            else:
                self.dist[i] = float('inf')

        found = False

        # Layer hunters by alternating path length
        while queue:
            left = queue.popleft()

            for right in self.graph[left]:
                next_left = self.right_match[right]

                if next_left == -1:
                    found = True  # A free quest is reachable
                elif self.dist[next_left] == float('inf'):
                    self.dist[next_left] = self.dist[left] + 1
                    queue.append(next_left)

        return found

    def _dfs(self, left: int) -> bool:
        for right in self.graph[left]:
            next_left = self.right_match[right]

            # Only step one layer deeper
            if (next_left == -1 or
                (self.dist[next_left] == self.dist[left] + 1 and self._dfs(next_left))):
                self.left_match[left] = right
                self.right_match[right] = left
                return True

        self.dist[left] = float('inf')  # Dead end for this phase
        return False

    def find_max_matching(self) -> int:
        pairs = 0

        while self._bfs():
            for i in range(self.left_size):
                if self.left_match[i] == -1 and self._dfs(i):
                    pairs += 1

        return pairs
`,
    example: `board = LayeredQuestBoard(3, 3)
for hunter, quest in [[0, 0], [0, 1], [1, 0], [2, 1], [2, 2]]:
    board.add_edge(hunter, quest)
  Hunters A (0), B (1), C (2) and quests Q0, Q1, Q2.
  A accepts Q0 and Q1, B accepts Q0, C accepts Q1 and Q2.

  Each phase: a breadth first search from every unpaired hunter builds layers, then
  depth first searches find as many shortest augmenting paths as they can, all disjoint.

  Phase 1: every hunter is free, so all are in layer 0. dist = [0, 0, 0]
    A to Q0 is free: pair A with Q0
    B to Q0 is taken, and A is not one layer deeper, so B is a dead end this phase
    C to Q1 is free: pair C with Q1
    2 pairs

  Phase 2: only B is free. Layers: B (layer 0), then A through Q0 (layer 1),
  then C through Q1 (layer 2), and Q2 is free. dist = [1, 0, 2]
    augmenting path B, Q0, A, Q1, C, Q2: flip every edge on it
    B takes Q0, A moves to Q1, C moves to Q2
    3 pairs

  Phase 3: the search starts with no free hunter, finds nothing, so stop.

board.find_max_matching() -> 3
list(board.left_match) -> [1, 0, 2]
  A takes Q1, B takes Q0, C takes Q2

  Applying many shortest paths per phase is what limits it to O(sqrt(V)) phases,
  for O(E sqrt(V)) in total.
`,
  },
  "Kahn's Topological Sort": {
    aliases: { Graph: "QuestBoard" },
    implementation: `from collections import deque
from typing import Optional, List

class QuestBoard:
    """Quests numbered 0 to vertices - 1, with unlock links between them."""

    def __init__(self, vertices: int):
        self.vertices = vertices
        self.adj_list = [[] for _ in range(vertices)]

    def add_edge(self, from_vertex: int, to_vertex: int) -> None:
        # Clearing from_vertex is a prerequisite for to_vertex
        self.adj_list[from_vertex].append(to_vertex)

    def topological_sort(self) -> Optional[List[int]]:
        # Count each quest's unmet prerequisites (its in degree)
        prereqs = [0] * self.vertices
        for i in range(self.vertices):
            for unlocked in self.adj_list[i]:
                prereqs[unlocked] += 1

        # Quests with no prerequisites are ready right away
        ready = deque()
        for i in range(self.vertices):
            if prereqs[i] == 0:
                ready.append(i)

        order = []
        count = 0

        while ready:
            quest = ready.popleft()
            order.append(quest)
            count += 1

            # Clearing this quest removes one prerequisite from each quest it unlocks
            for unlocked in self.adj_list[quest]:
                prereqs[unlocked] -= 1
                if prereqs[unlocked] == 0:
                    ready.append(unlocked)

        # A quest never cleared means the unlocks form a loop
        return order if count == self.vertices else None
`,
    example: `board = QuestBoard(5)
for u, v in [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]]:
    board.add_edge(u, v)
      0 -> 1 -> 3 -> 4
      0 -> 2 -> 3

  Prerequisite counts: 0:0  1:1  2:1  3:2  4:1, so the ready queue starts as [0]
  clear 0: quests 1 and 2 drop to 0, ready [1, 2]       order [0]
  clear 1: quest 3 drops to 1                           order [0, 1]
  clear 2: quest 3 drops to 0, ready [3]                order [0, 1, 2]
  clear 3: quest 4 drops to 0, ready [4]                order [0, 1, 2, 3]
  clear 4                                               order [0, 1, 2, 3, 4]
  All 5 quests were cleared, so there is no loop.

board.topological_sort() -> [0, 1, 2, 3, 4]

stuck = QuestBoard(3)
for u, v in [[0, 1], [1, 2], [2, 1]]:
    stuck.add_edge(u, v)
  Quests 1 and 2 each wait on the other, so neither ever reaches 0 prerequisites.
stuck.topological_sort() -> None
`,
  },
  "Lowest Common Ancestor": {
    aliases: { TreeNode: "Camp", lowest_common_ancestor: "shared_base_camp" },
    implementation: `class Camp:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def shared_base_camp(root, p, q):
    """Deepest camp from which both p and q can be reached going downward."""
    # No camp here, or this camp is one of the two targets
    if not root or root == p or root == q:
        return root

    # Search the camps below on each side
    left = shared_base_camp(root.left, p, q)
    right = shared_base_camp(root.right, p, q)

    # Both sides reported a target, so this camp is the shared base
    if left and right:
        return root

    # Pass up whichever side found something (if any)
    return left if left else right

# Expedition map: main camp 3, camp 5 on the left, camp 1 on the right
main_camp = Camp(3)
main_camp.left = Camp(5)
main_camp.right = Camp(1)
main_camp.left.left = Camp(6)
main_camp.left.right = Camp(2)
main_camp.right.left = Camp(0)
main_camp.right.right = Camp(8)
main_camp.left.right.left = Camp(7)
main_camp.left.right.right = Camp(4)

print(shared_base_camp(main_camp, main_camp.left, main_camp.right).val)  # 3
print(shared_base_camp(main_camp, main_camp.left, main_camp.left.right.right).val)  # 5`,
    example: `expedition = Camp(3, Camp(5, Camp(6), Camp(2, Camp(7), Camp(4))), Camp(1, Camp(0), Camp(8)))
camp5 = expedition.left
camp1 = expedition.right
camp4 = expedition.left.right.right
camp7 = expedition.left.right.left
camp6 = expedition.left.left
          3
        /   \\
       5     1
      / \\   / \\
     6   2 0   8
        / \\
       7   4

shared_base_camp(expedition, camp5, camp1).val -> 3
  at camp 3: the left search finds camp 5 and returns it, the right search finds camp 1
  both sides reported a camp, so camp 3 is the shared base

shared_base_camp(expedition, camp5, camp4).val -> 5
  at camp 3: the left search reaches camp 5, which is one of the two targets, and returns it
        at once without scouting below it
  the right search (below camp 1) finds neither target and returns None
  only one side reported a camp, so camp 5 is passed up as the answer
  This is correct because camp 4 lies below camp 5, and a camp counts as reachable from itself.

shared_base_camp(expedition, camp7, camp6).val -> 5
  at camp 5: the left search returns 6; at camp 2 the left search returns 7, so 2 passes 7 up
  camp 5 hears from both sides and returns itself; camp 3 then passes 5 up

  This relies on both camps being on the map. If q is missing,
  the search still returns p:
shared_base_camp(expedition, camp4, Camp(99)).val -> 4
`,
  },
  "Topological Sort": {
    aliases: { topological_sort: "plan_crafting_order" },
    implementation: `def plan_crafting_order(graph):
    """Depth first crafting planner.

    graph maps each step to the steps that must come after it. Returns an order
    where every requirement comes first, or None if the steps form a cycle.
    """
    steps = set(graph) | {v for later in graph.values() for v in later}
    WHITE, GRAY, BLACK = 0, 1, 2  # not seen, on the current path, finished
    color = {step: WHITE for step in steps}
    finished = []

    def visit(u):
        color[u] = GRAY
        for v in graph.get(u, []):
            if color[v] == GRAY:
                return False  # a trail back into the current path: a cycle
            if color[v] == WHITE and not visit(v):
                return False
        color[u] = BLACK
        finished.append(u)  # u finishes only after every step that follows it
        return True

    for step in sorted(steps, key=str):
        if color[step] == WHITE and not visit(step):
            return None
    return finished[::-1]


recipe = {
    "Mine Ore": ["Forge Ingot"],
    "Forge Ingot": ["Craft Blade"],
    "Hunt Rathalos": ["Craft Blade"],
}
print(plan_crafting_order(recipe))  # ['Mine Ore', 'Hunt Rathalos', 'Forge Ingot', 'Craft Blade']
print(plan_crafting_order({"Craft Blade": ["Mine Ore"], "Mine Ore": ["Craft Blade"]}))  # None
`,
    example: `recipe = {"Mine Ore": ["Forge Ingot"], "Forge Ingot": ["Craft Blade"], "Hunt Rathalos": ["Craft Blade"]}
  Mine Ore comes before Forge Ingot, Forge Ingot before Craft Blade,
  and Hunt Rathalos before Craft Blade

  Visiting in name order (Craft Blade, Forge Ingot, Hunt Rathalos, Mine Ore):
  Craft Blade has no later steps, so it finishes first
  Forge Ingot points to Craft Blade (black), then finishes
  Hunt Rathalos points to Craft Blade (black), then finishes
  Mine Ore points to Forge Ingot (black), then finishes
  Finished order: Craft Blade, Forge Ingot, Hunt Rathalos, Mine Ore

plan_crafting_order(recipe) -> ["Mine Ore", "Hunt Rathalos", "Forge Ingot", "Craft Blade"]

  If Craft Blade also had to come before Mine Ore, the search from Craft Blade
  reaches Mine Ore, whose step leads back to Craft Blade, which is still gray.
plan_crafting_order({"Craft Blade": ["Mine Ore"], "Mine Ore": ["Craft Blade"]}) -> None
`,
  },
  "Graph Representation": {
    aliases: {
      GraphMatrix: "ZoneMatrixMap",
      GraphList: "ZoneListMap",
      Edge: "Trail",
      GraphEdgeList: "TrailLogMap",
    },
    implementation: `# Adjacency matrix: a V by V table of trail weights
class ZoneMatrixMap:
    def __init__(self, vertices: int):
        self.vertices = vertices
        # None means no trail, so a trail of weight 0 still counts as a trail
        self.matrix = [[None for _ in range(vertices)] for _ in range(vertices)]

    def add_edge(self, from_vertex: int, to_vertex: int, weight: int = 1) -> None:
        self.matrix[from_vertex][to_vertex] = weight
        self.matrix[to_vertex][from_vertex] = weight  # trails run both ways

    def has_edge(self, from_vertex: int, to_vertex: int) -> bool:
        return self.matrix[from_vertex][to_vertex] is not None

    def get_weight(self, from_vertex: int, to_vertex: int) -> int:
        return self.matrix[from_vertex][to_vertex]

# Adjacency list: each zone keeps its neighboring zones
class ZoneListMap:
    def __init__(self, vertices: int):
        self.vertices = vertices
        self.adj_list = [[] for _ in range(vertices)]

    def add_edge(self, from_vertex: int, to_vertex: int) -> None:
        self.adj_list[from_vertex].append(to_vertex)
        self.adj_list[to_vertex].append(from_vertex)  # trails run both ways

    def get_neighbors(self, vertex: int) -> list[int]:
        return self.adj_list[vertex]

    def has_edge(self, from_vertex: int, to_vertex: int) -> bool:
        return to_vertex in self.adj_list[from_vertex]

# Edge list: a flat log of trail records
from dataclasses import dataclass

@dataclass
class Trail:
    from_vertex: int
    to_vertex: int
    weight: int

class TrailLogMap:
    def __init__(self, vertices: int):
        self.vertices = vertices
        self.edges: list[Trail] = []

    def add_edge(self, from_vertex: int, to_vertex: int, weight: int = 1) -> None:
        self.edges.append(Trail(from_vertex, to_vertex, weight))

    def get_edges(self) -> list[Trail]:
        return self.edges

    def sort_by_weight(self) -> None:
        self.edges.sort(key=lambda edge: edge.weight)
`,
    example: `  The same map of 4 zones recorded three ways.
  Trails (from, to, weight): (0, 1, 3), (1, 2, 5); zone 3 has no trails yet

    0 --3-- 1 --5-- 2      3

trails = [[1, 2, 5], [0, 1, 3]]

zm = ZoneMatrixMap(4)
for u, v, w in trails:
    zm.add_edge(u, v, w)
  1. Adjacency matrix: both [u][v] and [v][u] hold the weight, None means no trail
list(zm.matrix) -> [[None, 3, None, None], [3, None, 5, None], [None, 5, None, None], [None, None, None, None]]
zm.has_edge(0, 1) -> True
  one cell read
zm.get_weight(2, 1) -> 5
zm.has_edge(0, 2) -> False

zl = ZoneListMap(4)
for u, v, w in trails:
    zl.add_edge(u, v)
  2. Adjacency list: weights are not stored, only neighbors
list(zl.adj_list) -> [[1], [2, 0], [1], []]
zl.get_neighbors(1) -> [2, 0]
zl.has_edge(3, 2) -> False

tl = TrailLogMap(4)
for u, v, w in trails:
    tl.add_edge(u, v, w)
triples = lambda ts: [[t.from_vertex, t.to_vertex, t.weight] for t in ts]
  3. Edge list: each trail once, in the order added
triples(tl.get_edges()) -> [[1, 2, 5], [0, 1, 3]]
tl.sort_by_weight()
triples(tl.get_edges()) -> [[0, 1, 3], [1, 2, 5]]
  sorted 3 then 5, ready for Kruskal
`,
  },
  "Inorder Traversal": {
    aliases: {
      TreeNode: "PatrolCamp",
      inorder_traversal: "patrol_left_camp_right",
      inorder_traversal_iterative: "patrol_left_camp_right_iterative",
    },
    implementation: `class PatrolCamp:
    def __init__(self, val=0):
        self.val = val
        self.left = None
        self.right = None

def patrol_left_camp_right(root):
    """Visit every camp: left branch, then the camp, then the right branch.

    Args:
        root: The main camp of the tree.

    Returns:
        A list of camp values in patrol (inorder) order.
    """
    visited = []

    def patrol(camp):
        if not camp:
            return
        patrol(camp.left)
        visited.append(camp.val)
        patrol(camp.right)

    patrol(root)
    return visited

def patrol_left_camp_right_iterative(root):
    """The same patrol with an explicit stack instead of the call stack.

    Args:
        root: The main camp of the tree.

    Returns:
        A list of camp values in patrol (inorder) order.
    """
    visited = []
    stack = []
    current = root

    while current or stack:
        # Walk as far left as possible, stacking camps to return to
        while current:
            stack.append(current)
            current = current.left

        current = stack.pop()
        visited.append(current.val)
        current = current.right

    return visited`,
    example: `main = PatrolCamp(4)
main.left = PatrolCamp(2)
main.right = PatrolCamp(6)
main.left.left = PatrolCamp(1)
main.left.right = PatrolCamp(3)
        4
       / \\
      2   6
     / \\
    1   3

patrol_left_camp_right(main) -> [1, 2, 3, 4, 6]
  patrol(4) calls patrol(2), which calls patrol(1): record 1
  back at 2: record 2, then patrol(3): record 3
  back at 4: record 4, then patrol(6): record 6

patrol_left_camp_right_iterative(main) -> [1, 2, 3, 4, 6]
  push 4, push 2, push 1          stack [4, 2, 1]
  pop 1, record 1; 1 has no right branch
  pop 2, record 2; move to 3, push 3   stack [4, 3]
  pop 3, record 3
  pop 4, record 4; move to 6, push 6   stack [6]
  pop 6, record 6; current and stack are both empty, so stop
  The camps form a binary search tree, so the patrol lists them in sorted order.

side = PatrolCamp(1)
side.left = PatrolCamp(2)
side.right = PatrolCamp(3)
patrol_left_camp_right(side) -> [2, 1, 3]
patrol_left_camp_right(None) -> []
`,
  },
};

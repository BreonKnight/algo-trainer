import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const heavyLightDecompositionPattern: AlgorithmPattern = {
  title: "Heavy Light Decomposition",
  description:
    "A pattern for implementing and using heavy-light decomposition, a technique for efficiently handling queries on trees.",
  timeComplexity: "O(n) preprocessing, O(log^2 n) per path query, O(log n) per point update",
  spaceComplexity: "O(n)",
  pseudocode: `// tree is an adjacency list rooted at node 0; values[v] is the value of node v
HEAVY-LIGHT-DECOMPOSITION(tree, values)
    n ← number of nodes
    parent[0 .. n - 1] ← -1, depth ← 0, size ← 1, heavy ← -1

    // Pass 1: iterative DFS for parent and depth, recording the visit order
    order ← empty list
    stack ← [0]
    mark 0 as seen
    while stack is not empty
        u ← POP(stack)
        append u to order
        for each v in tree[u] not yet seen
            mark v as seen
            parent[v] ← u
            depth[v] ← depth[u] + 1
            PUSH(stack, v)
    // children come after parents in order, so walking it backward finishes subtrees first
    for each u in order, last to first
        p ← parent[u]
        if p ≠ -1
            size[p] ← size[p] + size[u]
            if heavy[p] = -1 or size[u] > size[heavy[p]]
                heavy[p] ← u            // heavy child = child with the biggest subtree

    // Pass 2: number nodes chain by chain, each heavy child right after its parent
    next ← 0
    stack ← [0]
    while stack is not empty
        h ← POP(stack)                  // h starts a new chain
        u ← h
        while u ≠ -1
            head[u] ← h
            pos[u] ← next
            next ← next + 1
            for each v in tree[u] with v ≠ parent[u] and v ≠ heavy[u]
                PUSH(stack, v)          // every light child starts its own chain
            u ← heavy[u]

    // One sum segment tree over the positions, stored bottom up in seg[1 .. 2n - 1]
    for each node v
        seg[n + pos[v]] ← values[v]
    for i ← n - 1 downto 1
        seg[i] ← seg[2i] + seg[2i + 1]

RANGE-SUM(left, right)                  // sum of positions left .. right
    total ← 0
    left ← left + n
    right ← right + n + 1
    while left < right
        if left is odd
            total ← total + seg[left]
            left ← left + 1
        if right is odd
            right ← right - 1
            total ← total + seg[right]
        left ← ⌊left / 2⌋
        right ← ⌊right / 2⌋
    return total

UPDATE(v, value)
    i ← pos[v] + n
    seg[i] ← value
    while i > 1
        i ← ⌊i / 2⌋
        seg[i] ← seg[2i] + seg[2i + 1]

QUERY-PATH(u, v)
    total ← 0
    while head[u] ≠ head[v]             // not on the same chain yet
        if depth[head[u]] < depth[head[v]]
            exchange u and v            // always lift the node whose chain head is deeper
        total ← total + RANGE-SUM(pos[head[u]], pos[u])
        u ← parent[head[u]]
    if depth[u] > depth[v]
        exchange u and v
    return total + RANGE-SUM(pos[u], pos[v])
`,
  keySteps: [
    "Run a DFS from root 0 for parent and depth, then sum subtree sizes in reverse visit order",
    "Pick each node's heavy child: the child with the biggest subtree",
    "Number the nodes chain by chain so each heavy child comes right after its parent; every light child starts a new chain",
    "Build one sum segment tree over those positions, so every chain is a contiguous range",
    "For a path query, repeatedly add the range from the deeper chain head to its node and jump above the head, then add the final range once both nodes share a chain",
  ],
  procedures: {
    "HEAVY-LIGHT-DECOMPOSITION": "HeavyLightDecomposition",
    "RANGE-SUM": "_range_sum",
    UPDATE: "update",
    "QUERY-PATH": "query_path",
  },
  example: `tree = [[1, 2, 3], [0, 4, 5], [0], [0, 6], [1], [1], [3]]
values = [1, 2, 3, 4, 5, 6, 7]
hld = HeavyLightDecomposition(tree, values)
  Tree (root 0), node values equal to node number + 1:
          0
        / | \\
       1  2  3
      / \\     \\
     4   5     6

hld.size -> [7, 3, 1, 2, 1, 1, 1]
hld.heavy -> [1, 4, -1, 6, -1, -1, -1]
  heavy child = the child with the biggest subtree; leaves have none (-1)

  chains, in the order they get positions: [0, 1, 4], [5], [3, 6], [2]
hld.pos -> [0, 1, 6, 4, 2, 3, 5]
hld.head -> [0, 0, 2, 3, 0, 5, 3]

hld.query_path(4, 6) -> 19
  heads 0 and 3 differ; head 3 is deeper, so add positions 4..5 (nodes 3, 6): 4 + 7 = 11
  jump to parent[3] = 0; now 4 and 0 share chain head 0
  add positions 0..2 (nodes 0, 1, 4): 1 + 2 + 5 = 8
  total 11 + 8 = 19

hld.query_path(5, 2) -> 12
  node 5 is its own chain: add 6, jump to 1
  head 2 is deeper than head 0: add node 2 (3), jump to 0
  0 and 1 share a chain: add positions 0..1 (1 + 2)

hld.update(0, 10)
hld.query_path(4, 6) -> 28
`,
  implementation: `class HeavyLightDecomposition:
    """Path sum queries and point updates on a tree in O(log^2 n) each.

    tree is an adjacency list rooted at node 0, and values[v] is node v's value.
    Each node's heavy child is the child with the biggest subtree. Following
    heavy children splits the tree into chains, and any path crosses only
    O(log n) chains. Nodes get positions so every chain is one contiguous
    range of a single segment tree.
    """

    def __init__(self, tree, values):
        n = len(tree)
        self.tree = tree
        self.parent = [-1] * n
        self.depth = [0] * n
        self.size = [1] * n
        self.heavy = [-1] * n
        self.head = [0] * n
        self.pos = [0] * n
        self.n = n

        # Pass 1: parent, depth, subtree size and heavy child (iterative DFS)
        order, stack = [], [0]
        seen = [False] * n
        seen[0] = True
        while stack:
            u = stack.pop()
            order.append(u)
            for v in tree[u]:
                if not seen[v]:
                    seen[v] = True
                    self.parent[v] = u
                    self.depth[v] = self.depth[u] + 1
                    stack.append(v)
        for u in reversed(order):
            p = self.parent[u]
            if p != -1:
                self.size[p] += self.size[u]
                if self.heavy[p] == -1 or self.size[u] > self.size[self.heavy[p]]:
                    self.heavy[p] = u

        # Pass 2: give positions chain by chain, the heavy child right after its parent
        next_pos = 0
        stack = [0]
        while stack:
            chain_head = stack.pop()
            u = chain_head
            while u != -1:
                self.head[u] = chain_head
                self.pos[u] = next_pos
                next_pos += 1
                for v in tree[u]:
                    if v != self.parent[u] and v != self.heavy[u]:
                        stack.append(v)  # Every light child starts a new chain
                u = self.heavy[u]

        # One segment tree (iterative, sums) over the positions
        self.seg = [0] * (2 * n)
        for v in range(n):
            self.seg[n + self.pos[v]] = values[v]
        for i in range(n - 1, 0, -1):
            self.seg[i] = self.seg[2 * i] + self.seg[2 * i + 1]

    def _range_sum(self, left, right):
        total = 0
        left += self.n
        right += self.n + 1
        while left < right:
            if left & 1:
                total += self.seg[left]
                left += 1
            if right & 1:
                right -= 1
                total += self.seg[right]
            left //= 2
            right //= 2
        return total

    def update(self, v, value):
        i = self.pos[v] + self.n
        self.seg[i] = value
        while i > 1:
            i //= 2
            self.seg[i] = self.seg[2 * i] + self.seg[2 * i + 1]

    def query_path(self, u, v):
        total = 0
        # Jump the deeper chain head up until both nodes share a chain
        while self.head[u] != self.head[v]:
            if self.depth[self.head[u]] < self.depth[self.head[v]]:
                u, v = v, u
            total += self._range_sum(self.pos[self.head[u]], self.pos[u])
            u = self.parent[self.head[u]]
        if self.depth[u] > self.depth[v]:
            u, v = v, u
        return total + self._range_sum(self.pos[u], self.pos[v])


#        0
#      / | \\
#     1  2  3
#    / \\     \\
#   4   5     6
tree = [[1, 2, 3], [0, 4, 5], [0], [0, 6], [1], [1], [3]]
values = [1, 2, 3, 4, 5, 6, 7]
hld = HeavyLightDecomposition(tree, values)
print(hld.query_path(4, 6))  # 5 + 2 + 1 + 4 + 7 = 19
hld.update(0, 10)
print(hld.query_path(4, 6))  # 28
`,
  category: "Data Structure",
};

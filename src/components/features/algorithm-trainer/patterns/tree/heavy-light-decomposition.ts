import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const heavyLightDecompositionPattern: AlgorithmPattern = {
  title: "Heavy Light Decomposition",
  description:
    "A pattern for implementing and using heavy-light decomposition, a technique for efficiently handling queries on trees.",
  timeComplexity: "O(n) preprocessing, O(log n) per query",
  spaceComplexity: "O(n)",
  pseudocode: `1. First DFS to calculate subtree sizes and identify heavy edges
2. Second DFS to decompose tree into chains
3. Build segment trees for each chain
4. For path queries:
   a. While nodes are in different chains:
      - Query the segment tree of the deeper chain
      - Move to the parent of the chain's top
   b. When nodes are in same chain:
      - Query the segment tree for the path between them`,
  example: `Tree (root 0), node values equal to node number + 1:
        0
      / | \\
     1  2  3
    / \\     \\
   4   5     6

Step 1: subtree sizes
size = [7, 3, 1, 2, 1, 1, 1]

Step 2: heavy child = the child with the biggest subtree
heavy[0] = 1, heavy[1] = 4, heavy[3] = 6

Step 3: chains (follow heavy children; every light child starts a chain)
[0, 1, 4], [5], [3, 6], [2]
Positions put each chain in one range: pos = [0, 1, 6, 4, 2, 3, 5]

Step 4: query_path(4, 6)
4 and 6 are on different chains; chain [3, 6] has the deeper head,
so add 6 and 3 (7 + 4) and jump to the parent of 3, which is 0.
Now 4 and 0 share chain [0, 1, 4]: add 0, 1, 4 (1 + 2 + 5).
Total: 19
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

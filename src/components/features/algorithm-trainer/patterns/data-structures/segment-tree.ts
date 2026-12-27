import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const segmentTreePattern: AlgorithmPattern = {
  title: "Segment Tree",
  description:
    "A binary tree over an array where each node stores the sum of its range, so range sum queries and point updates both take O(log n). It supports only point updates; changing a whole range at once would need lazy propagation, which this code does not have.",
  timeComplexity: "O(n) build, O(log n) per query and per point update",
  spaceComplexity: "O(n)",
  pseudocode: `// Node v covers A[start .. end]; its children are 2v and 2v + 1; the root is node 1 covering A[0 .. n - 1]
SEGMENT-TREE(A)
    A ← a copy of A                     // updates never change the caller's list
    n ← length(A)
    T[1 .. 4n] ← all 0
    if n > 0
        BUILD(1, 0, n - 1)

BUILD(v, start, end)
    if start = end
        T[v] ← A[start]
        return
    mid ← ⌊(start + end) / 2⌋
    BUILD(2v, start, mid)
    BUILD(2v + 1, mid + 1, end)
    T[v] ← T[2v] + T[2v + 1]

UPDATE(i, value)
    UPDATE-HELPER(1, 0, n - 1, i, value)

UPDATE-HELPER(v, start, end, i, value)
    if start = end                      // reached the leaf for i
        A[i] ← value
        T[v] ← value
        return
    mid ← ⌊(start + end) / 2⌋
    if i ≤ mid
        UPDATE-HELPER(2v, start, mid, i, value)
    else UPDATE-HELPER(2v + 1, mid + 1, end, i, value)
    T[v] ← T[2v] + T[2v + 1]            // recompute sums on the way back up

QUERY(l, r)                             // sum of A[l .. r]
    return QUERY-HELPER(1, 0, n - 1, l, r)

QUERY-HELPER(v, start, end, l, r)
    if r < start or end < l             // no overlap
        return 0
    if l ≤ start and end ≤ r            // node lies fully inside the range
        return T[v]
    mid ← ⌊(start + end) / 2⌋           // partial overlap: ask both children
    return QUERY-HELPER(2v, start, mid, l, r) + QUERY-HELPER(2v + 1, mid + 1, end, l, r)
`,
  example: `st = SegmentTree([1, 3, 5, 7, 9, 11])
st.tree[1:8] -> [36, 9, 27, 4, 5, 16, 11]
  node 1 [0,5] = 36, node 2 [0,2] = 9, node 3 [3,5] = 27
  node 4 [0,1] = 4, node 5 [2,2] = 5, node 6 [3,4] = 16, node 7 [5,5] = 11

st.query(1, 4) -> 24
  node 1 [0,5] partial, split
    node 2 [0,2] partial, split
      node 4 [0,1] partial: node 8 [0,0] is outside (0), node 9 [1,1] is inside (3)
      node 5 [2,2] inside: 5
    node 3 [3,5] partial, split
      node 6 [3,4] inside: 16
      node 7 [5,5] outside: 0
  total 3 + 5 + 16 = 24

st.query(0, 2) -> 9
st.update(2, 10)
  the leaf for index 2 becomes 10, then nodes 5, 2 and 1 are recomputed
st.query(0, 2) -> 14
st.tree[1] -> 41
`,
  implementation: `class SegmentTree:
    def __init__(self, data):
        self.data = list(data)
        self.size = len(data)
        self.tree = [0] * (4 * self.size)
        if self.size:
            self.build(1, 0, self.size - 1)

    def build(self, node, start, end):
        if start == end:
            self.tree[node] = self.data[start]
            return

        mid = (start + end) // 2
        self.build(2 * node, start, mid)
        self.build(2 * node + 1, mid + 1, end)
        self.tree[node] = self.tree[2 * node] + self.tree[2 * node + 1]

    def update(self, i, value):
        self.update_helper(1, 0, self.size - 1, i, value)

    def update_helper(self, node, start, end, i, value):
        if start == end:
            self.data[i] = value
            self.tree[node] = value
            return

        mid = (start + end) // 2
        if i <= mid:
            self.update_helper(2 * node, start, mid, i, value)
        else:
            self.update_helper(2 * node + 1, mid + 1, end, i, value)
        self.tree[node] = self.tree[2 * node] + self.tree[2 * node + 1]

    def query(self, l, r):
        return self.query_helper(1, 0, self.size - 1, l, r)

    def query_helper(self, node, start, end, l, r):
        if r < start or end < l:
            return 0
        if l <= start and end <= r:
            return self.tree[node]

        mid = (start + end) // 2
        left_sum = self.query_helper(2 * node, start, mid, l, r)
        right_sum = self.query_helper(2 * node + 1, mid + 1, end, l, r)
        return left_sum + right_sum`,
  category: "Data Structures",
  keySteps: [
    "Store the tree in an array: node v covers a range and its children are 2v and 2v + 1",
    "Build recursively: a leaf holds one value, an inner node holds the sum of its two children",
    "To update index i, walk down to its leaf, set the value, and recompute sums on the way back up",
    "To query l..r, return 0 for a node with no overlap, its stored sum for a node fully inside, and otherwise the sum of both children",
  ],
  procedures: {
    "SEGMENT-TREE": "SegmentTree",
    BUILD: "build",
    UPDATE: "update",
    "UPDATE-HELPER": "update_helper",
    QUERY: "query",
    "QUERY-HELPER": "query_helper",
  },
};

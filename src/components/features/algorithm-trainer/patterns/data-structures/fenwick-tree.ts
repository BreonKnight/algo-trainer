import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const fenwickTreePattern: AlgorithmPattern = {
  title: "Fenwick Tree",
  description:
    "A Fenwick Tree (or Binary Indexed Tree) is a data structure that can efficiently update elements and calculate prefix sums in a table of numbers.",
  timeComplexity: "O(log n)",
  spaceComplexity: "O(n)",
  pseudocode: `// Indices are 1 based; tree[i] holds the sum of the last (i & -i) values ending at position i
FENWICK-TREE(n)
    tree[0 .. n] ← all 0

UPDATE(i, delta)
    if i < 1 or i > n
        error "position must be between 1 and n"     // at 0, i & -i is 0 and i never moves
    while i ≤ n
        tree[i] ← tree[i] + delta
        i ← i + (i & -i)                 // move to the next range that covers i

QUERY(i)                                // sum of positions 1 .. i
    sum ← 0
    while i > 0
        sum ← sum + tree[i]
        i ← i - (i & -i)                 // drop the lowest set bit
    return sum

RANGE-QUERY(l, r)                       // sum of positions l .. r
    return QUERY(r) - QUERY(l - 1)
`,
  example: `ft = FenwickTree(5)
  values to add at positions 1..5: [3, 2, 5, 1, 4]
ft.update(1, 3)
  touches tree[1], tree[2], tree[4]
ft.update(2, 2)
  touches tree[2], tree[4]
ft.update(3, 5)
  touches tree[3], tree[4]
ft.update(4, 1)
ft.update(5, 4)
ft.tree -> [0, 3, 5, 5, 11, 4]
  tree[2] = 3 + 2, tree[4] = 3 + 2 + 5 + 1, tree[0] is unused

ft.query(3) -> 10
  i = 3 adds tree[3] = 5, then i = 2 adds tree[2] = 5, then i = 0 stops
ft.range_query(2, 4) -> 8
  query(4) - query(1) = 11 - 3

ft.update(3, -5)
  position 3 drops from 5 to 0
ft.query(5) -> 10
`,
  implementation: `class FenwickTree:
    def __init__(self, size):
        self.size = size
        self.tree = [0] * (size + 1)

    def update(self, i, delta):
        # Positions start at 1: position 0 would never move forward (0 & -0 is 0)
        if not 1 <= i <= self.size:
            raise IndexError("position must be between 1 and size")
        while i <= self.size:
            self.tree[i] += delta
            i += i & -i

    def query(self, i):
        sum = 0
        while i > 0:
            sum += self.tree[i]
            i -= i & -i
        return sum

    def range_query(self, l, r):
        return self.query(r) - self.query(l - 1)`,
  category: "Data Structures",
  keySteps: [
    "Keep a 1 based array where tree[i] stores the sum of the last (i & -i) positions ending at i",
    "To add delta at position i, add it to tree[i] and move up with i += i & -i until past n",
    "To get the prefix sum up to i, add tree[i] and move down with i -= i & -i until i is 0",
    "A range sum l..r is query(r) minus query(l - 1)",
  ],
  procedures: {
    "FENWICK-TREE": "FenwickTree",
    UPDATE: "update",
    QUERY: "query",
    "RANGE-QUERY": "range_query",
  },
};

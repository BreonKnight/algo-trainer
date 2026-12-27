import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const bTreePattern: AlgorithmPattern = {
  title: "B Tree",
  description:
    "A B-tree is a self-balancing tree data structure that maintains sorted data and allows searches, sequential access, insertions, and deletions in logarithmic time.",
  timeComplexity: "O(log n)",
  spaceComplexity: "O(n)",
  pseudocode: `class BTreeNode:
    def __init__(self, t, leaf):
        self.t = t  # minimum degree
        self.leaf = leaf
        self.keys = []
        self.children = []

    def search(self, k):
        i = 0
        while i < len(self.keys) and k > self.keys[i]:
            i += 1

        if i < len(self.keys) and self.keys[i] == k:
            return self

        if self.leaf:
            return None

        return self.children[i].search(k)

    def insert(self, k):
        if len(self.keys) == 2 * self.t - 1:
            s = BTreeNode(self.t, False)
            s.children.append(self)
            s.split_child(0, self)
            i = 0
            if s.keys[0] < k:
                i += 1
            s.children[i].insert_non_full(k)
        else:
            self.insert_non_full(k)

    def insert_non_full(self, k):
        i = len(self.keys) - 1

        if self.leaf:
            while i >= 0 and self.keys[i] > k:
                self.keys.insert(i + 1, self.keys[i])
                i -= 1
            self.keys.insert(i + 1, k)
        else:
            while i >= 0 and self.keys[i] > k:
                i -= 1
            if len(self.children[i + 1].keys) == 2 * self.t - 1:
                self.split_child(i + 1, self.children[i + 1])
                if self.keys[i + 1] < k:
                    i += 1
            self.children[i + 1].insert_non_full(k)

    def split_child(self, i, y):
        z = BTreeNode(y.t, y.leaf)
        z.keys = y.keys[y.t:2*y.t-1]
        if not y.leaf:
            z.children = y.children[y.t:2*y.t]
        y.keys = y.keys[:y.t-1]
        y.children = y.children[:y.t]
        self.children.insert(i + 1, z)
        self.keys.insert(i, y.keys[y.t-1])`,
  example: `tree = BTree(2)  # Minimum degree 2: each node holds 1 to 3 keys

Insert 10, 20, 5:  root [5, 10, 20] (full)
Insert 6:          the full root splits; 10 moves up
                   root [10], children [5, 6] and [20]
Insert 12, 30, 7:  [5, 6, 7] and [12, 20, 30]
Insert 17:         [12, 20, 30] is full, so it splits first; 20 moves up
                   root [10, 20], children [5, 6, 7], [12, 17], [30]

tree.search(12) -> (node [12, 17], 0)
tree.search(13) -> None
`,
  implementation: `class BTreeNode:
    def __init__(self, t, leaf):
        self.t = t  # Minimum degree: every node but the root holds t - 1 to 2t - 1 keys
        self.leaf = leaf
        self.keys = []
        self.children = []

    def search(self, k):
        i = 0
        while i < len(self.keys) and k > self.keys[i]:
            i += 1
        if i < len(self.keys) and self.keys[i] == k:
            return self, i
        if self.leaf:
            return None
        return self.children[i].search(k)

    def split_child(self, i, y):
        # y is the full child at index i; its middle key moves up into this node
        t = self.t
        z = BTreeNode(t, y.leaf)
        middle = y.keys[t - 1]
        z.keys = y.keys[t:]
        y.keys = y.keys[: t - 1]
        if not y.leaf:
            z.children = y.children[t:]
            y.children = y.children[:t]
        self.keys.insert(i, middle)
        self.children.insert(i + 1, z)

    def insert_non_full(self, k):
        i = len(self.keys) - 1
        if self.leaf:
            while i >= 0 and self.keys[i] > k:
                i -= 1
            self.keys.insert(i + 1, k)
            return
        while i >= 0 and self.keys[i] > k:
            i -= 1
        i += 1
        if len(self.children[i].keys) == 2 * self.t - 1:
            self.split_child(i, self.children[i])
            if k > self.keys[i]:
                i += 1
        self.children[i].insert_non_full(k)


class BTree:
    def __init__(self, t):
        self.t = t
        self.root = BTreeNode(t, True)

    def search(self, k):
        return self.root.search(k)

    def insert(self, k):
        if len(self.root.keys) == 2 * self.t - 1:
            # A full root splits, which is the only way the tree gets taller
            s = BTreeNode(self.t, False)
            s.children.append(self.root)
            s.split_child(0, self.root)
            self.root = s
        self.root.insert_non_full(k)


tree = BTree(2)
for key in [10, 20, 5, 6, 12, 30, 7, 17]:
    tree.insert(key)
print(tree.root.keys)  # [10, 20]
print([child.keys for child in tree.root.children])  # [[5, 6, 7], [12, 17], [30]]
print(tree.search(12) is not None, tree.search(13) is not None)  # True False
`,
  category: "Data Structures",
  keySteps: [
    "1. Initialize the B-tree with a minimum degree t",
    "2. Implement the search operation to find a key in the tree",
    "3. Implement the insert operation to add a new key to the tree",
    "4. Handle node splitting when a node becomes full",
    "5. Maintain the B-tree properties during operations",
  ],
};

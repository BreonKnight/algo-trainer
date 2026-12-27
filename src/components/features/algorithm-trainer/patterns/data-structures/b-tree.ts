import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const bTreePattern: AlgorithmPattern = {
  title: "B Tree",
  description:
    "A B tree stores sorted keys in wide nodes so the tree stays balanced and shallow; with minimum degree t, every node except the root holds t - 1 to 2t - 1 keys. This code supports search and insert in O(t log_t n) time, splitting full nodes on the way down during insert. It does not implement deletion.",
  timeComplexity:
    "O(t log_t n) for search and insert, where t is the minimum degree: O(log_t n) levels, with up to 2t - 1 keys scanned per node",
  spaceComplexity: "O(n)",
  pseudocode: `// t is the minimum degree: a node holds at most 2t - 1 keys; keys and children are 0 indexed
B-TREE-INSERT(T, k)
    r ← T.root
    if |r.keys| = 2t - 1                // a full root splits, the only way the tree grows taller
        s ← new internal node
        s.children ← [r]
        B-TREE-SPLIT-CHILD(s, 0, r)
        T.root ← s
    B-TREE-INSERT-NONFULL(T.root, k)

B-TREE-INSERT-NONFULL(x, k)
    i ← |x.keys| - 1
    while i ≥ 0 and x.keys[i] > k
        i ← i - 1
    if x.leaf
        insert k into x.keys at position i + 1
        return
    i ← i + 1                           // child that should receive k
    if |x.children[i].keys| = 2t - 1
        B-TREE-SPLIT-CHILD(x, i, x.children[i])
        if k > x.keys[i]                // the promoted key decides which half
            i ← i + 1
    B-TREE-INSERT-NONFULL(x.children[i], k)

// y = x.children[i] is full; its middle key moves up into x
B-TREE-SPLIT-CHILD(x, i, y)
    z ← new node with z.leaf ← y.leaf
    middle ← y.keys[t - 1]
    z.keys ← y.keys[t .. 2t - 2]
    y.keys ← y.keys[0 .. t - 2]
    if not y.leaf
        z.children ← y.children[t .. 2t - 1]
        y.children ← y.children[0 .. t - 1]
    insert middle into x.keys at position i
    insert z into x.children at position i + 1

B-TREE-SEARCH(x, k)
    i ← 0
    while i < |x.keys| and k > x.keys[i]
        i ← i + 1
    if i < |x.keys| and x.keys[i] = k
        return (x, i)
    if x.leaf
        return NIL
    return B-TREE-SEARCH(x.children[i], k)
`,
  example: `tree = BTree(2)
  Minimum degree 2: each node holds 1 to 3 keys
for key in [10, 20, 5]:
    tree.insert(key)
tree.root.keys -> [5, 10, 20]
  the root is now full

tree.insert(6)
  the full root splits before inserting: 10 moves up into a new root
tree.root.keys -> [10]
[child.keys for child in tree.root.children] -> [[5, 6], [20]]

for key in [12, 30, 7]:
    tree.insert(key)
[child.keys for child in tree.root.children] -> [[5, 6, 7], [12, 20, 30]]

tree.insert(17)
  on the way down, the full child [12, 20, 30] splits first and 20 moves up
  17 > 10 and 17 < 20, so it lands in [12]
tree.root.keys -> [10, 20]
[child.keys for child in tree.root.children] -> [[5, 6, 7], [12, 17], [30]]

tree.search(12)[0].keys -> [12, 17]
tree.search(12)[1] -> 0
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
    "If the root is full, split it under a new root so the tree grows one level",
    "Descend from the root toward the leaf where the key belongs",
    "Before stepping into a full child, split it and move its middle key up into the current node",
    "After a split, compare the key with the promoted key to pick the correct half",
    "Insert the key into the leaf in sorted position",
  ],
  procedures: {
    "B-TREE-INSERT": "insert",
    "B-TREE-INSERT-NONFULL": "insert_non_full",
    "B-TREE-SPLIT-CHILD": "split_child",
    "B-TREE-SEARCH": "search",
  },
};

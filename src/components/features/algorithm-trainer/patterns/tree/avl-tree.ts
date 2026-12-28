import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const avlTreePattern: AlgorithmPattern = {
  title: "AVL Tree",
  description:
    "A pattern for implementing and using an AVL tree, a binary search tree that balances itself that maintains O(log n) height.",
  timeComplexity: "O(log n)",
  spaceComplexity: "O(n)",
  pseudocode: `// Every node stores its height; a leaf has height 1 and NIL has height 0
HEIGHT(x)
    if x = NIL
        return 0
    return x.height

BALANCE(x)
    if x = NIL
        return 0
    return HEIGHT(x.left) - HEIGHT(x.right)

UPDATE(x)
    x.height ← 1 + max(HEIGHT(x.left), HEIGHT(x.right))

RIGHT-ROTATE(y)
    x ← y.left
    y.left ← x.right
    x.right ← y
    UPDATE(y)                           // y is now below x, so update it first
    UPDATE(x)
    return x                            // new root of this subtree

LEFT-ROTATE(x)
    y ← x.right
    x.right ← y.left
    y.left ← x
    UPDATE(x)
    UPDATE(y)
    return y

// Returns the root of the subtree after any rotation
REBALANCE(x)
    UPDATE(x)
    b ← BALANCE(x)
    if b > 1                            // left heavy
        if BALANCE(x.left) < 0          // left right case
            x.left ← LEFT-ROTATE(x.left)
        return RIGHT-ROTATE(x)
    if b < -1                           // right heavy
        if BALANCE(x.right) > 0         // right left case
            x.right ← RIGHT-ROTATE(x.right)
        return LEFT-ROTATE(x)
    return x

AVL-INSERT(T, k)
    T.root ← INSERT-AT(T.root, k)

INSERT-AT(x, k)
    if x = NIL
        return NEW-NODE(k)
    if k < x.key
        x.left ← INSERT-AT(x.left, k)
    else if k > x.key
        x.right ← INSERT-AT(x.right, k)
    else
        return x                        // k is already in the tree
    return REBALANCE(x)

AVL-DELETE(T, k)
    T.root ← DELETE-AT(T.root, k)

DELETE-AT(x, k)
    if x = NIL
        return NIL
    if k < x.key
        x.left ← DELETE-AT(x.left, k)
    else if k > x.key
        x.right ← DELETE-AT(x.right, k)
    else
        if x.left = NIL
            return x.right
        if x.right = NIL
            return x.left
        s ← x.right                     // two children: find the next larger key
        while s.left ≠ NIL
            s ← s.left
        x.key ← s.key
        x.right ← DELETE-AT(x.right, s.key)
    return REBALANCE(x)                 // every node on the way back up

AVL-SEARCH(T, k)
    x ← T.root
    while x ≠ NIL and x.key ≠ k
        if k < x.key
            x ← x.left
        else
            x ← x.right
    return x
`,
  keySteps: [
    "Insert and delete work like a plain BST, recursing down and returning the new subtree root",
    "On the way back up, each node on the path recomputes its height from its children",
    "If the balance (left height minus right height) is above 1 or below -1, rotate",
    "A left right or right left shape first rotates the child, then rotates the node itself",
    "Deleting a node with two children copies in the next larger key and deletes that key from the right subtree",
  ],
  procedures: {
    HEIGHT: "height",
    BALANCE: "balance",
    UPDATE: "update",
    "RIGHT-ROTATE": "rotate_right",
    "LEFT-ROTATE": "rotate_left",
    REBALANCE: "rebalance",
    "AVL-INSERT": "insert",
    "INSERT-AT": "_insert",
    "AVL-DELETE": "delete",
    "DELETE-AT": "_delete",
    "AVL-SEARCH": "search",
  },
  example: `tree = AVLTree()
for key in [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]:
    tree.insert(key)
  Inserting in sorted order only ever makes nodes right heavy, so every fix is a single left rotation:
    insert 30   rotate left at 10
    insert 50   rotate left at 30
    insert 60   rotate left at 20
    insert 70   rotate left at 50
    insert 90   rotate left at 70
    insert 100  rotate left at 60
  The tree ends with height 4 instead of a chain of height 10:

              40
           /      \\
         20        80
        /  \\      /  \\
      10   30   60    90
               /  \\     \\
              50  70    100

tree.search(40).key -> 40
tree.balance(tree.root) -> -1  (left height 2, right height 3)
tree.height(tree.root) -> 4

tree.delete(40)
  40 has two children, so the next larger key 50 is copied into the root
  and 50 is deleted from the right subtree; no node goes out of balance
tree.search(40) -> None
tree.search(50).height -> 4  (50 is now the root)
tree.inorder() -> [10, 20, 30, 50, 60, 70, 80, 90, 100]

zigzag = AVLTree()
for key in [30, 10, 20]:
    zigzag.insert(key)
  After 20 is added, 30 is left heavy and its left child 10 leans right
  (left right case): rotate left at 10, then rotate right at 30
zigzag.inorder() -> [10, 20, 30]
zigzag.search(20).height -> 2  (20 is the new root with children 10 and 30)
`,
  implementation: `class Node:
    def __init__(self, key):
        self.key = key
        self.left = None
        self.right = None
        self.height = 1  # A leaf has height 1


class AVLTree:
    def __init__(self):
        self.root = None

    # Height and balance are read from the stored heights, so each is O(1)
    def height(self, node):
        return node.height if node else 0

    def balance(self, node):
        return self.height(node.left) - self.height(node.right) if node else 0

    def update(self, node):
        node.height = 1 + max(self.height(node.left), self.height(node.right))

    def rotate_right(self, y):
        x = y.left
        y.left = x.right
        x.right = y
        self.update(y)
        self.update(x)
        return x

    def rotate_left(self, x):
        y = x.right
        x.right = y.left
        y.left = x
        self.update(x)
        self.update(y)
        return y

    def rebalance(self, node):
        self.update(node)
        balance = self.balance(node)
        if balance > 1:  # Left heavy
            if self.balance(node.left) < 0:  # Left right case
                node.left = self.rotate_left(node.left)
            return self.rotate_right(node)  # Left left case
        if balance < -1:  # Right heavy
            if self.balance(node.right) > 0:  # Right left case
                node.right = self.rotate_right(node.right)
            return self.rotate_left(node)  # Right right case
        return node

    def insert(self, key):
        self.root = self._insert(self.root, key)

    def _insert(self, node, key):
        if node is None:
            return Node(key)
        if key < node.key:
            node.left = self._insert(node.left, key)
        elif key > node.key:
            node.right = self._insert(node.right, key)
        else:
            return node  # The key is already in the tree
        return self.rebalance(node)

    def delete(self, key):
        self.root = self._delete(self.root, key)

    def _delete(self, node, key):
        if node is None:
            return None
        if key < node.key:
            node.left = self._delete(node.left, key)
        elif key > node.key:
            node.right = self._delete(node.right, key)
        else:
            if node.left is None:
                return node.right
            if node.right is None:
                return node.left
            # Two children: copy the next larger key here, then delete it below
            successor = node.right
            while successor.left:
                successor = successor.left
            node.key = successor.key
            node.right = self._delete(node.right, successor.key)
        # Every node on the way back up may need rebalancing
        return self.rebalance(node)

    def search(self, key):
        node = self.root
        while node and node.key != key:
            node = node.left if key < node.key else node.right
        return node

    def inorder(self):
        result = []

        def walk(node):
            if node:
                walk(node.left)
                result.append(node.key)
                walk(node.right)

        walk(self.root)
        return result


tree = AVLTree()
for key in [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]:
    tree.insert(key)
print(tree.root.key)  # 40
print(tree.root.height)  # 4
tree.delete(40)
print(tree.inorder())  # [10, 20, 30, 50, 60, 70, 80, 90, 100]
`,
  category: "Data Structure",
};

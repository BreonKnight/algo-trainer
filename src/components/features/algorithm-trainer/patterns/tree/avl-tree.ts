import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const avlTreePattern: AlgorithmPattern = {
  title: "AVL Tree",
  description:
    "A pattern for implementing and using an AVL tree, a self-balancing binary search tree that maintains O(log n) height.",
  timeComplexity: "O(log n)",
  spaceComplexity: "O(n)",
  pseudocode: `
    # AVL Tree Operations
    # Insert: O(log n)
    # Delete: O(log n)
    # Search: O(log n)
    # Get Height: O(1)
    # Get Balance: O(1)
    # Get Min: O(log n)
    # Get Max: O(log n)
    # Inorder Traversal: O(n)
    # Preorder Traversal: O(n)
    # Postorder Traversal: O(n)
    # Level Order Traversal: O(n)
    # Is Balanced: O(n)
    # Is BST: O(n)
    # Is AVL: O(n)
    # Is Complete: O(n)
    # Is Full: O(n)
    # Is Perfect: O(n)
    # Is Degenerate: O(n)
    # Is Skewed: O(n)
    # Is Heap: O(n)
  `,
  example: `tree = AVLTree()
for key in [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]:
    tree.insert(key)

Inserting 10, 20, 30 in order makes 10 right heavy, so it rotates left
and 20 becomes the root. Later inserts rotate the same way, and the tree
ends up balanced with height 4 instead of a chain of height 10:

              40
           /      \\
         20        80
        /  \\      /  \\
      10   30   60    90
               /  \\     \\
              50  70    100

tree.root.key -> 40
tree.delete(40) -> 50 (the next larger key) takes its place
tree.inorder() -> [10, 20, 30, 50, 60, 70, 80, 90, 100]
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

import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const binarySearchTreePattern: AlgorithmPattern = {
  title: "Binary Search Tree",
  description:
    "A binary search tree keeps every value in a node's left subtree smaller than the node and every value in its right subtree greater than or equal to it, so search, insert, and delete each follow one path down from the root. This class supports insert, search, min, max, and delete. It does not rebalance, so inserting values in sorted order makes a path of n nodes and each operation O(n).",
  timeComplexity: "Average: O(log n) for insert/delete/search, Worst: O(n)",
  spaceComplexity: "O(n) for n nodes",
  category: "Data Structure",
  pseudocode: `// Each node holds a value and left and right children.
// Smaller values go left; equal or larger values go right.
INSERT(T, v)
    if T.root = NIL
        T.root ← NEW-NODE(v)
        return
    INSERT-AT(T.root, v)

INSERT-AT(x, v)
    if v < x.value
        if x.left = NIL
            x.left ← NEW-NODE(v)
        else
            INSERT-AT(x.left, v)
    else
        if x.right = NIL
            x.right ← NEW-NODE(v)
        else
            INSERT-AT(x.right, v)

SEARCH(T, v)
    return SEARCH-AT(T.root, v)

SEARCH-AT(x, v)
    if x = NIL or x.value = v
        return x                        // the node, or NIL when v is absent
    if v < x.value
        return SEARCH-AT(x.left, v)
    return SEARCH-AT(x.right, v)

MIN(T)
    if T.root = NIL
        return NIL
    x ← T.root
    while x.left ≠ NIL
        x ← x.left
    return x.value

MAX(T)
    if T.root = NIL
        return NIL
    x ← T.root
    while x.right ≠ NIL
        x ← x.right
    return x.value

DELETE(T, v)
    T.root ← DELETE-AT(T.root, v)

// Returns the root of the subtree after v is removed from it
DELETE-AT(x, v)
    if x = NIL
        return NIL                      // v is not in the tree
    if v < x.value
        x.left ← DELETE-AT(x.left, v)
    else if v > x.value
        x.right ← DELETE-AT(x.right, v)
    else
        if x.left = NIL
            return x.right
        else if x.right = NIL
            return x.left
        s ← MIN-VALUE-NODE(x.right)     // in order successor
        x.value ← s.value
        x.right ← DELETE-AT(x.right, s.value)
    return x

MIN-VALUE-NODE(x)
    while x.left ≠ NIL
        x ← x.left
    return x
`,
  keySteps: [
    "Insert walks down from the root, going left when the value is smaller and right otherwise, and hangs a new node at the first empty spot",
    "Search follows the same left or right choice and returns the node, or None when it reaches an empty spot",
    "The minimum is the leftmost node and the maximum is the rightmost node",
    "Deleting a node with at most one child replaces it with that child",
    "Deleting a node with two children copies in the smallest value of its right subtree, then deletes that value from the right subtree",
  ],
  procedures: {
    INSERT: "insert",
    "INSERT-AT": "_insert",
    SEARCH: "search",
    "SEARCH-AT": "_search",
    MIN: "min",
    MAX: "max",
    DELETE: "delete",
    "DELETE-AT": "_delete",
    "MIN-VALUE-NODE": "_min_value_node",
  },
  example: `bst = BST()
for v in [5, 3, 7, 1, 4, 9, 6]:
    bst.insert(v)
        5
      /   \\
     3     7
    / \\   / \\
   1   4 6   9

bst.search(4).value -> 4
bst.search(8) -> None  (the search goes 5, 7, 9 and finds the left child of 9 empty)
bst.min() -> 1
bst.max() -> 9

bst.delete(5)
  5 has two children: its successor is 6, the leftmost node of the right subtree
  6 is copied into the root, then 6 is deleted from the right subtree
        6
      /   \\
     3     7
    / \\     \\
   1   4     9
bst.search(6).value -> 6
bst.delete(1)
  1 is a leaf, so it is replaced by its empty right child
bst.delete(7)
  7 has no left child, so 9 takes its place
        6
      /   \\
     3     9
      \\
       4
bst.min() -> 3
bst.max() -> 9
`,
  implementation: `class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

class BST:
    def __init__(self):
        self.root = None
    
    def insert(self, value):
        if not self.root:
            self.root = Node(value)
            return
            
        def _insert(node, value):
            if value < node.value:
                if node.left is None:
                    node.left = Node(value)
                else:
                    _insert(node.left, value)
            else:
                if node.right is None:
                    node.right = Node(value)
                else:
                    _insert(node.right, value)
                    
        _insert(self.root, value)
    
    def search(self, value):
        def _search(node, value):
            if node is None or node.value == value:
                return node
            if value < node.value:
                return _search(node.left, value)
            return _search(node.right, value)
            
        return _search(self.root, value)
    
    def min(self):
        if not self.root:
            return None
        
        node = self.root
        while node.left:
            node = node.left
        return node.value
    
    def max(self):
        if not self.root:
            return None
        
        node = self.root
        while node.right:
            node = node.right
        return node.value
    
    def delete(self, value):
        def _min_value_node(node):
            current = node
            while current.left:
                current = current.left
            return current
        
        def _delete(node, value):
            if not node:
                return node
                
            if value < node.value:
                node.left = _delete(node.left, value)
            elif value > node.value:
                node.right = _delete(node.right, value)
            else:
                if not node.left:
                    return node.right
                elif not node.right:
                    return node.left
                    
                temp = _min_value_node(node.right)
                node.value = temp.value
                node.right = _delete(node.right, temp.value)
                
            return node
            
        self.root = _delete(self.root, value)`,
};

import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const inorderTraversalPattern: AlgorithmPattern = {
  category: "tree",
  title: "Inorder Traversal",
  description:
    "A pattern for traversing a binary tree in inorder fashion (left subtree, root, right subtree). This traversal is useful for visiting nodes in sorted order in a binary search tree.",
  timeComplexity: "O(n)",
  spaceComplexity: "O(h) where h is the height of the tree",
  pseudocode: `// Recursive: left subtree, then the node, then the right subtree
INORDER-TRAVERSAL(root)
    result ← []
    INORDER(root, result)
    return result

INORDER(x, result)
    if x = NIL
        return
    INORDER(x.left, result)
    append x.val to result
    INORDER(x.right, result)

// Iterative: an explicit stack holds the nodes still waiting to be visited
INORDER-TRAVERSAL-ITERATIVE(root)
    result ← []
    S ← empty stack
    current ← root
    while current ≠ NIL or S is not empty
        while current ≠ NIL             // go as far left as possible
            PUSH(S, current)
            current ← current.left
        current ← POP(S)
        append current.val to result
        current ← current.right
    return result
`,
  keySteps: [
    "Inorder visits the left subtree, then the node, then the right subtree",
    "The recursive version appends each value to a shared result list between its two recursive calls",
    "The iterative version pushes nodes while walking left until it falls off the tree",
    "It then pops a node, appends its value, and moves to that node's right child",
    "The loop ends when there is no current node and the stack is empty",
  ],
  procedures: {
    "INORDER-TRAVERSAL": "inorder_traversal",
    INORDER: "inorder",
    "INORDER-TRAVERSAL-ITERATIVE": "inorder_traversal_iterative",
  },
  example: `root = TreeNode(1)
root.left = TreeNode(2)
root.right = TreeNode(3)
root.left.left = TreeNode(4)
root.left.right = TreeNode(5)
        1
       / \\
      2   3
     / \\
    4   5

inorder_traversal(root) -> [4, 2, 5, 1, 3]
  inorder(1) calls inorder(2), which calls inorder(4): append 4
  back at 2: append 2, then inorder(5): append 5
  back at 1: append 1, then inorder(3): append 3

inorder_traversal_iterative(root) -> [4, 2, 5, 1, 3]
  push 1, push 2, push 4          stack [1, 2, 4]
  pop 4, append 4; 4 has no right child
  pop 2, append 2; move to 5, push 5   stack [1, 5]
  pop 5, append 5
  pop 1, append 1; move to 3, push 3   stack [3]
  pop 3, append 3; current and stack are both empty, so stop

  On a binary search tree, inorder gives the keys in sorted order:
bst = TreeNode(5)
bst.left = TreeNode(3)
bst.right = TreeNode(8)
bst.left.left = TreeNode(1)
bst.left.right = TreeNode(4)
inorder_traversal(bst) -> [1, 3, 4, 5, 8]
inorder_traversal(None) -> []
`,
  implementation: `class TreeNode:
    def __init__(self, val=0):
        self.val = val
        self.left = None
        self.right = None

def inorder_traversal(root):
    """Perform inorder traversal of a binary tree.
    
    Args:
        root: The root node of the binary tree.
        
    Returns:
        A list containing the values of nodes in inorder traversal order.
    """
    result = []
    
    def inorder(node):
        if not node:
            return
        inorder(node.left)
        result.append(node.val)
        inorder(node.right)
    
    inorder(root)
    return result

def inorder_traversal_iterative(root):
    """Perform inorder traversal of a binary tree using iteration.
    
    Args:
        root: The root node of the binary tree.
        
    Returns:
        A list containing the values of nodes in inorder traversal order.
    """
    result = []
    stack = []
    current = root
    
    while current or stack:
        while current:
            stack.append(current)
            current = current.left
        
        current = stack.pop()
        result.append(current.val)
        current = current.right
    
    return result`,
  tips: [
    "On a binary search tree, inorder visits values in sorted order.",
    "To check that a tree is a valid BST, confirm that each inorder value is greater than the one before it.",
    "The recursive version uses O(h) stack space and can hit Python's default recursion limit (about 1000) on a deep, skewed tree; the iterative version avoids that.",
    "In the iterative version, push the whole left chain onto the stack, pop a node and record it, then move to its right child.",
    "An inorder sequence alone cannot rebuild a tree; you also need the preorder or postorder sequence.",
  ],
};

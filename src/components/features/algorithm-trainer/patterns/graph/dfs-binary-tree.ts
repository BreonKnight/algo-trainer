import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const dfsBinaryTreePattern: AlgorithmPattern = {
  title: "DFS on Binary Tree",
  description:
    "Apply Depth-First Search on a binary tree structure to traverse or search through nodes in pre-order, in-order, or post-order.",
  timeComplexity: "O(N)",
  spaceComplexity:
    "O(N) for the visited set and the three output lists, plus O(H) for the recursion stack, where N is the number of nodes and H is the height of the tree",
  pseudocode: `// One recursive walk records all three depth first orders at once
DFS-BINARY-TREE(root)
    preorder ← empty list
    inorder ← empty list
    postorder ← empty list
    visited ← ∅
    DFS(root)
    return (preorder, inorder, postorder)

DFS(node)
    if node = NIL or node ∈ visited
        return
    visited ← visited ∪ {node}
    append node.val to preorder        // before the children
    DFS(node.left)
    append node.val to inorder         // between the children
    DFS(node.right)
    append node.val to postorder       // after the children
`,
  keySteps: [
    "Stop at an empty child (or a node already visited)",
    "Record the node in preorder before visiting its children",
    "Visit the left subtree, then record the node in inorder",
    "Visit the right subtree, then record the node in postorder",
    "Return all three lists in a dictionary",
  ],
  procedures: {
    "DFS-BINARY-TREE": "dfs_binary_tree",
    DFS: "dfs",
  },
  example: `root = TreeNode(1, TreeNode(2, TreeNode(4), TreeNode(5)), TreeNode(3, TreeNode(6), TreeNode(7)))
         1
       /   \\
      2     3
     / \\   / \\
    4   5 6   7

orders = dfs_binary_tree(root)
  At 1: preorder gets 1, then the walk goes into 2, then 4.
  4 has no children, so it lands in all three lists at once.
  Back at 2: inorder gets 2, then the walk goes to 5, and so on.
orders.get("preorder") -> [1, 2, 4, 5, 3, 6, 7]
orders.get("inorder") -> [4, 2, 5, 1, 6, 3, 7]
orders.get("postorder") -> [4, 5, 2, 6, 7, 3, 1]
`,
  implementation: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def dfs_binary_tree(root):
    visited = set()
    preorder = []
    inorder = []
    postorder = []
    
    def dfs(node):
        if not node or node in visited:
            return
        
        # Pre-order: Process before children
        visited.add(node)
        preorder.append(node.val)
        
        # Process left subtree
        dfs(node.left)
        
        # In-order: Process between children
        inorder.append(node.val)
        
        # Process right subtree
        dfs(node.right)
        
        # Post-order: Process after children
        postorder.append(node.val)
    
    dfs(root)
    return {
        'preorder': preorder,
        'inorder': inorder,
        'postorder': postorder
    }`,
  category: "Graph",
};

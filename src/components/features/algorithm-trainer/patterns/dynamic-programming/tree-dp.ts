import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const treeDPPattern: AlgorithmPattern = {
  title: "Tree (Dynamic Programming)",
  description:
    "A dynamic programming technique for solving problems on trees by processing nodes in a post-order traversal and combining results from subtrees.",
  timeComplexity: "O(n) where n is number of nodes",
  spaceComplexity:
    "O(h) for the recursion stack, where h is the tree height; O(n) for a skewed tree",
  pseudocode: `// Largest sum of any path in a binary tree; a path may start and end at any nodes
MAX-PATH-SUM(root)
    max_sum ← -∞
    DFS(root)
    return max_sum

// Returns the best sum of a path that starts at node and goes down one side
DFS(node)
    if node = NIL
        return 0
    left ← max(0, DFS(node.left))       // a negative gain is dropped
    right ← max(0, DFS(node.right))
    max_sum ← max(max_sum, node.val + left + right)    // best path that bends at node
    return node.val + max(left, right)  // a path going up may use only one side
`,
  example: `root = TreeNode(1, TreeNode(2, TreeNode(4), TreeNode(5)), TreeNode(3))
max_path_sum(root) -> 11
          1
         / \\
        2   3
       / \\
      4   5
  Post order: each node gets its children's best downward gains first.
    dfs(4) = 4, dfs(5) = 5
    node 2: left gain 4, right gain 5
            path through 2 = 4 + 2 + 5 = 11 (best so far)
            returns 2 + max(4, 5) = 7
    dfs(3) = 3, path through 3 = 3
    node 1: left gain 7, right gain 3
            path through 1 = 7 + 1 + 3 = 11 (ties the best, so max_sum stays 11)
            returns 1 + 7 = 8
  Best path: 4 -> 2 -> 5 (or 5 -> 2 -> 1 -> 3)

tree = TreeNode(-10, TreeNode(9), TreeNode(20, TreeNode(15), TreeNode(7)))
max_path_sum(tree) -> 42
  node 20: path 15 + 20 + 7 = 42, returns 35
  node -10: path 9 + (-10) + 35 = 34, which does not beat 42
  The best path 15 -> 20 -> 7 never touches the root.

max_path_sum(TreeNode(-3)) -> -3
  max_sum starts at -∞, so a single negative node is still a valid answer.
`,
  implementation: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def max_path_sum(root):
    max_sum = float('-inf')
    
    def dfs(node):
        nonlocal max_sum
        if not node:
            return 0
        
        left = max(0, dfs(node.left))
        right = max(0, dfs(node.right))
        
        # Update maximum path sum
        max_sum = max(max_sum, node.val + left + right)
        
        # Return maximum path sum from this node
        return node.val + max(left, right)
    
    dfs(root)
    return max_sum`,
  category: "Dynamic Programming",
  keySteps: [
    "Visit the tree in post order so each node sees its children's answers first",
    "DFS(node) returns the best sum of a downward path that starts at node",
    "Clamp each child's gain at 0, so a negative branch is simply not used",
    "At each node, update the global best with node.val + left + right, the path that bends there",
    "Return node.val plus the larger single side to the parent",
  ],
  procedures: {
    "MAX-PATH-SUM": "max_path_sum",
    DFS: "dfs",
  },
};

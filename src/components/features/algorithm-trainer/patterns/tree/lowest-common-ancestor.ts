import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const lowestCommonAncestorPattern: AlgorithmPattern = {
  title: "Lowest Common Ancestor",
  description:
    "Finds the lowest common ancestor (LCA) of two nodes p and q in a binary tree: the deepest node that has both as descendants, where a node counts as a descendant of itself. The recursive search compares nodes by identity and assumes both nodes are in the tree; if only one is present it returns that node, and if neither is it returns None.",
  timeComplexity: "O(n)",
  spaceComplexity: "O(h) where h is the height of the tree",
  category: "Trees",
  pseudocode: `// p and q are nodes that are both in the tree.
// Returns the lowest node that has both p and q below it (a node counts as its own ancestor).
LOWEST-COMMON-ANCESTOR(x, p, q)
    if x = NIL or x = p or x = q
        return x                        // NIL, or the target found here
    left ← LOWEST-COMMON-ANCESTOR(x.left, p, q)
    right ← LOWEST-COMMON-ANCESTOR(x.right, p, q)
    if left ≠ NIL and right ≠ NIL
        return x                        // p and q are on different sides of x
    if left ≠ NIL
        return left                     // pass up whatever one side found
    return right
`,
  example: `t = TreeNode(3, TreeNode(5, TreeNode(6), TreeNode(2, TreeNode(7), TreeNode(4))), TreeNode(1, TreeNode(0), TreeNode(8)))
n5 = t.left
n1 = t.right
n4 = t.left.right.right
n7 = t.left.right.left
n6 = t.left.left
          3
        /   \\
       5     1
      / \\   / \\
     6   2 0   8
        / \\
       7   4

lowest_common_ancestor(t, n5, n1).val -> 3
  at 3: the left call finds 5 and returns it, the right call finds 1 and returns it
  both sides returned a node, so 3 is the answer

lowest_common_ancestor(t, n5, n4).val -> 5
  at 3: the left call reaches 5, which is one of the two targets, and returns 5
        at once without looking below it
  the right call (subtree 1) finds neither target and returns None
  only one side returned a node, so 5 is passed up as the answer
  This is correct because 4 lies under 5, and a node counts as its own ancestor.

lowest_common_ancestor(t, n7, n6).val -> 5
  at 5: the left call returns 6; at 2 the left call returns 7, so 2 passes 7 up
  5 gets a node from both sides and returns itself; 3 then passes 5 up

  This relies on both nodes being in the tree. If q is missing,
  the search still returns p:
lowest_common_ancestor(t, n4, TreeNode(99)).val -> 4
`,
  implementation: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def lowest_common_ancestor(root, p, q):
    # Base case: if root is null or matches either p or q
    if not root or root == p or root == q:
        return root
    
    # Recursively find LCA in left and right subtrees
    left = lowest_common_ancestor(root.left, p, q)
    right = lowest_common_ancestor(root.right, p, q)
    
    # If both sides found a node, the current root is the LCA
    if left and right:
        return root
    
    # Return whichever side found a node (if any)
    return left if left else right

# Example usage
# Construct the example tree
root = TreeNode(3)
root.left = TreeNode(5)
root.right = TreeNode(1)
root.left.left = TreeNode(6)
root.left.right = TreeNode(2)
root.right.left = TreeNode(0)
root.right.right = TreeNode(8)
root.left.right.left = TreeNode(7)
root.left.right.right = TreeNode(4)

# Find LCA of nodes 5 and 1
p = root.left  # node 5
q = root.right  # node 1
lca = lowest_common_ancestor(root, p, q)
print(f"LCA of {p.val} and {q.val} is {lca.val}")  # Output: 3

# Find LCA of nodes 5 and 4
p = root.left  # node 5
q = root.left.right.right  # node 4
lca = lowest_common_ancestor(root, p, q)
print(f"LCA of {p.val} and {q.val} is {lca.val}")  # Output: 5`,
  keySteps: [
    "If the current node is empty, or is p or q, return it as is",
    "Otherwise search the left subtree and the right subtree",
    "If both sides return a node, p and q split here, so the current node is the LCA",
    "If only one side returns a node, pass that node up; it is either a target or an LCA found lower down",
  ],
  procedures: {
    "LOWEST-COMMON-ANCESTOR": "lowest_common_ancestor",
  },
};

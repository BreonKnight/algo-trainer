import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const zigzagTraversalPattern: AlgorithmPattern = {
  title: "Zigzag Traversal",
  description:
    "A level-order traversal of a binary tree where nodes are visited in alternating directions (left-to-right, then right-to-left).",
  timeComplexity: "O(n)",
  spaceComplexity: "O(n)",
  pseudocode: `// Level order with a queue; every other level is built right to left
ZIGZAG-TRAVERSAL(root)
    if root = NIL
        return []
    result ← []
    Q ← [root]
    left_to_right ← TRUE
    while Q is not empty
        size ← |Q|                      // nodes on this level
        level ← empty deque             // adds at either end in O(1)
        repeat size times
            node ← DEQUEUE(Q)
            if left_to_right
                append node.val to the end of level
            else
                insert node.val at the front of level
            if node.left ≠ NIL
                ENQUEUE(Q, node.left)
            if node.right ≠ NIL
                ENQUEUE(Q, node.right)
        append level to result
        left_to_right ← not left_to_right
    return result
`,
  keySteps: [
    "Return an empty list for an empty tree; otherwise start a queue with the root and a left to right flag",
    "Record the queue length so one pass of the loop handles exactly one level",
    "Dequeue each node, adding its value to the end of the level list, or to the front when the flag is off",
    "Always enqueue the left child before the right child, so the queue itself stays in left to right order",
    "Append the level to the result and flip the flag",
  ],
  procedures: {
    "ZIGZAG-TRAVERSAL": "zigzag_traversal",
  },
  example: `root = TreeNode(3, TreeNode(9), TreeNode(20, TreeNode(15), TreeNode(7)))
      3
     / \\
    9   20
       /  \\
      15   7

zigzag_traversal(root) -> [[3], [20, 9], [15, 7]]
  level 0, left to right: queue [3]       level [3]
  level 1, right to left: queue [9, 20]   9 then 20 go to the front, level [20, 9]
  level 2, left to right: queue [15, 7]   level [15, 7]

zigzag_traversal(None) -> []
`,
  implementation: `from collections import deque

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def zigzag_traversal(root):
    if not root:
        return []
    
    result = []
    queue = deque([root])
    left_to_right = True
    
    while queue:
        level_size = len(queue)
        current_level = deque()
        
        for _ in range(level_size):
            node = queue.popleft()
            if left_to_right:
                current_level.append(node.val)
            else:
                current_level.appendleft(node.val)
            
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        
        result.append(list(current_level))
        left_to_right = not left_to_right
    
    return result`,
  category: "data-structure",
};

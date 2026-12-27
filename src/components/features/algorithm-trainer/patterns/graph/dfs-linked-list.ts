import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const dfsLinkedListPattern: AlgorithmPattern = {
  title: "DFS on Linked List",
  description:
    "Walks a singly linked list recursively from the head and returns the node values in order. Nothing branches in a linked list, so this is the same linear walk as the BFS version; the visited set stops it on a cycle, and each node adds a stack frame, so a list longer than Python's recursion limit (about 1000) raises RecursionError.",
  timeComplexity: "O(N)",
  spaceComplexity: "O(N) for recursion stack",
  pseudocode: `// A list has one successor per node, so DFS follows next until NIL.
// The visited set stops the walk if a node repeats.
DFS-LINKED-LIST(head)
    visited ← ∅
    result ← empty list
    DFS(head)
    return result

DFS(node)
    if node = NIL or node ∈ visited
        return
    visited ← visited ∪ {node}
    append node.val to result
    DFS(node.next)
`,
  keySteps: [
    "Stop when the node is empty or already visited",
    "Mark the node visited and record its value",
    "Recurse on node.next",
    "Return the recorded values",
  ],
  procedures: {
    "DFS-LINKED-LIST": "dfs_linked_list",
    DFS: "dfs",
  },
  example: `head = ListNode(1, ListNode(2, ListNode(3, ListNode(4, ListNode(5)))))
  1 -> 2 -> 3 -> 4 -> 5

  DFS(1) records 1 and calls DFS(2), which records 2, and so on
  DFS(5) records 5 and calls DFS(None), which returns at once

dfs_linked_list(head) -> [1, 2, 3, 4, 5]

head.next.next.next.next.next = head.next
  Now 5 points back to 2, forming a loop. The visited set stops the walk at 2.
dfs_linked_list(head) -> [1, 2, 3, 4, 5]
`,
  implementation: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def dfs_linked_list(head):
    visited = set()
    result = []
    
    def dfs(node):
        if not node or node in visited:
            return
        
        visited.add(node)
        result.append(node.val)
        dfs(node.next)
    
    dfs(head)
    return result`,
  category: "Graph",
};

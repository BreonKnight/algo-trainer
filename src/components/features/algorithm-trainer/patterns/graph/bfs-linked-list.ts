import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const bfsLinkedListPattern: AlgorithmPattern = {
  title: "BFS on Linked List",
  description:
    "Walks a singly linked list from the head with a queue and returns the node values in order. Each node has at most one next node, so the queue never holds more than one node and this is a plain linear walk; the visited set stops it from looping forever on a cyclic list.",
  timeComplexity: "O(N)",
  spaceComplexity: "O(n) for the visited set and the result list",
  pseudocode: `// A list has one successor per node, so BFS walks it front to back.
// The visited set guards against a node being processed twice.
BFS-LINKED-LIST(head)
    if head = NIL
        return empty list
    result ← empty list
    visited ← ∅
    Q ← ∅
    ENQUEUE(Q, head)
    while Q ≠ ∅
        node ← DEQUEUE(Q)
        if node ∈ visited
            continue
        visited ← visited ∪ {node}
        append node.val to result
        if node.next ≠ NIL
            ENQUEUE(Q, node.next)
    return result
`,
  keySteps: [
    "Return an empty list for an empty list head",
    "Put the head in a queue",
    "Dequeue a node; skip it if already visited, otherwise mark it and record its value",
    "Enqueue node.next when it exists, and repeat until the queue is empty",
  ],
  procedures: {
    "BFS-LINKED-LIST": "bfs_linked_list",
  },
  example: `head = ListNode(1, ListNode(2, ListNode(3, ListNode(4, ListNode(5)))))
  1 -> 2 -> 3 -> 4 -> 5

  dequeue 1: record 1, enqueue 2
  dequeue 2: record 2, enqueue 3
  dequeue 3: record 3, enqueue 4
  dequeue 4: record 4, enqueue 5
  dequeue 5: record 5, no next node

bfs_linked_list(head) -> [1, 2, 3, 4, 5]
bfs_linked_list(None) -> []
`,
  implementation: `from collections import deque

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def bfs_linked_list(head):
    if not head:
        return []
    
    result = []
    visited = set()
    queue = deque([head])
    
    while queue:
        node = queue.popleft()
        if node in visited:
            continue
        
        visited.add(node)
        result.append(node.val)
        
        if node.next:
            queue.append(node.next)
    
    return result`,
  category: "Graph",
};

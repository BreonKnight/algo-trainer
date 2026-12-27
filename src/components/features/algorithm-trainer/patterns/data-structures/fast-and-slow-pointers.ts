import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const fastAndSlowPointersPattern: AlgorithmPattern = {
  title: "Fast and Slow Pointers",
  description:
    "A technique using two pointers moving at different speeds to detect cycles or find middle elements.",
  timeComplexity: "O(n)",
  spaceComplexity: "O(1)",
  pseudocode: `// slow moves one node per step, fast moves two
HAS-CYCLE(head)
    slow ← head
    fast ← head
    while fast ≠ NIL and fast.next ≠ NIL
        slow ← slow.next
        fast ← fast.next.next
        if slow = fast                  // same node, not just the same value
            return TRUE                 // fast caught up from behind: a cycle
    return FALSE                        // fast ran off the end

FIND-MIDDLE(head)
    if head = NIL
        return NIL
    slow ← head
    fast ← head
    while fast ≠ NIL and fast.next ≠ NIL
        slow ← slow.next
        fast ← fast.next.next
    return slow                         // the second middle when the length is even
`,
  keySteps: [
    "Start both pointers at the head",
    "Each step moves slow one node and fast two nodes, while fast and fast.next exist",
    "For cycle detection, return True as soon as both pointers are on the same node; return False if fast reaches the end",
    "For the middle, stop when fast reaches the end; slow is then at the middle (the second middle for an even length)",
  ],
  procedures: {
    "HAS-CYCLE": "has_cycle",
    "FIND-MIDDLE": "find_middle",
  },
  example: `items = LinkedList()
for value in [1, 2, 3, 4, 5]:
    items.append(value)

find_middle(items.head).data -> 3
  (slow, fast): (1, 1) -> (2, 3) -> (3, 5), and fast.next is None, so stop

even = LinkedList()
for value in [1, 2, 3, 4]:
    even.append(value)
find_middle(even.head).data -> 3  (slow, fast): (1, 1) -> (2, 3) -> (3, None)
has_cycle(even.head) -> False

  Now make 5 point back to 2:
items.head.next.next.next.next.next = items.head.next
has_cycle(items.head) -> True
  (slow, fast): (1, 1) -> (2, 3) -> (3, 5) -> (4, 3) -> (5, 5), and both are on node 5
  Do not call find_middle on a list with a cycle: fast never reaches the end.
`,
  implementation: `class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None
    
    def append(self, data):
        new_node = Node(data)
        if not self.head:
            self.head = new_node
            return
        current = self.head
        while current.next:
            current = current.next
        current.next = new_node

def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False

def find_middle(head):
    if not head:
        return None
    slow = head
    fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow`,
  category: "data-structures",
};

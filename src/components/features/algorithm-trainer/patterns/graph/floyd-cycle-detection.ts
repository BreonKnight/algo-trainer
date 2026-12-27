import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const floydCycleDetectionPattern: AlgorithmPattern = {
  title: "Floyd Cycle Detection",
  description:
    "Floyd's algorithm finds a cycle in a linked list, or in any sequence where each value leads to the next, with two pointers and no extra memory. Phase 1 moves a slow pointer one step and a fast pointer two steps; they meet only if there is a cycle. Phase 2 finds where the cycle starts: put one pointer back at the head and move both one step at a time, and they meet at the first node of the cycle. The Fast and Slow Pointers page covers phase 1 together with finding the middle of a list.",
  timeComplexity: "O(n)",
  spaceComplexity: "O(1)",
  category: "Graph",
  pseudocode: `// Phase 1: fast gains one step per turn, so inside a cycle it catches slow
HAS-CYCLE(head)
    slow ← head
    fast ← head
    while fast ≠ NIL and fast.next ≠ NIL
        slow ← slow.next
        fast ← fast.next.next
        if slow = fast
            return TRUE
    return FALSE

// Phase 2: the cycle start is as far from head as it is from the meeting point
FIND-CYCLE-START(head)
    slow ← head
    fast ← head
    while fast ≠ NIL and fast.next ≠ NIL
        slow ← slow.next
        fast ← fast.next.next
        if slow = fast
            slow ← head
            while slow ≠ fast
                slow ← slow.next
                fast ← fast.next
            return slow
    return NIL                              // fast ran off the end: no cycle
`,
  example: `nodes = [ListNode(v) for v in range(1, 6)]
for a, b in zip(nodes, nodes[1:]):
    a.next = b
nodes[4].next = nodes[2]
head = nodes[0]
  List: 1 -> 2 -> 3 -> 4 -> 5 -> back to 3

has_cycle(head) -> True
  Phase 1 (slow, fast):
  start   (1, 1)
  step 1  (2, 3)
  step 2  (3, 5)
  step 3  (4, 4)   they meet at 4

find_cycle_start(head).val -> 3
  Phase 2: slow goes back to 1, fast stays at 4
  (1, 4), then (2, 5), then (3, 3): they meet at 3

straight = ListNode(1, ListNode(2, ListNode(3)))
has_cycle(straight) -> False
find_cycle_start(straight) -> None
`,
  implementation: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def has_cycle(head):
    """Phase 1: the fast pointer gains one step a turn, so it meets slow inside a cycle."""
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False


def find_cycle_start(head):
    """Phase 2: return the node where the cycle begins, or None if there is no cycle."""
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            # From the meeting point and from head, the cycle start is the same
            # number of steps away, so move both one step at a time until they meet
            slow = head
            while slow is not fast:
                slow = slow.next
                fast = fast.next
            return slow
    return None


# 1 -> 2 -> 3 -> 4 -> 5 -> back to 3
nodes = [ListNode(v) for v in range(1, 6)]
for a, b in zip(nodes, nodes[1:]):
    a.next = b
nodes[-1].next = nodes[2]
print(has_cycle(nodes[0]), find_cycle_start(nodes[0]).val)  # True 3`,
  keySteps: [
    "Start slow and fast at the head",
    "Move slow one step and fast two steps per turn",
    "If fast reaches the end there is no cycle; if they meet there is one",
    "To find the start, reset slow to the head and move both one step at a time",
    "The node where they meet again is the first node of the cycle",
  ],
  procedures: {
    "HAS-CYCLE": "has_cycle",
    "FIND-CYCLE-START": "find_cycle_start",
  },
};

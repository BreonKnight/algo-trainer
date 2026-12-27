import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const floydCycleDetectionPattern: AlgorithmPattern = {
  title: "Floyd Cycle Detection",
  description:
    "Floyd's algorithm finds a cycle in a linked list, or in any sequence where each value leads to the next, with two pointers and no extra memory. Phase 1 moves a slow pointer one step and a fast pointer two steps; they meet only if there is a cycle. Phase 2 finds where the cycle starts: put one pointer back at the head and move both one step at a time, and they meet at the first node of the cycle. The Fast and Slow Pointers page covers phase 1 together with finding the middle of a list.",
  timeComplexity: "O(n)",
  spaceComplexity: "O(1)",
  category: "Graph",
  pseudocode: `slow = fast = head
while fast and fast.next:
    slow = slow.next
    fast = fast.next.next
    if slow is fast:            # Phase 1: they met inside the cycle
        slow = head
        while slow is not fast: # Phase 2: walk both one step at a time
            slow = slow.next
            fast = fast.next
        return slow             # The first node of the cycle
return None                     # fast reached the end: no cycle`,
  example: `List: 1 -> 2 -> 3 -> 4 -> 5 -> back to 3

Phase 1 (slow, fast):
start (1, 1)
step 1 (2, 3)
step 2 (3, 5)
step 3 (4, 4) -> they meet at 4

Phase 2: slow goes back to 1, fast stays at 4
(1, 4) -> (2, 5) -> (3, 3) -> they meet at 3

has_cycle(head) -> True, find_cycle_start(head).val -> 3`,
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
    "Move slow one step and fast two steps until they meet or fast reaches the end",
    "If they meet, there is a cycle",
    "Move one pointer back to the head",
    "Move both one step at a time; they meet at the start of the cycle",
  ],
};

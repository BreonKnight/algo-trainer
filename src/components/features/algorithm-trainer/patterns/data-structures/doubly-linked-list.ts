import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const doublyLinkedListPattern: AlgorithmPattern = {
  category: "data-structures",
  title: "Doubly Linked List",
  description:
    "A doubly linked list is a linear data structure where each node contains a data field and two pointers: one pointing to the next node and another pointing to the previous node. This allows for bidirectional traversal of the list.",
  timeComplexity: "O(1) for insertion/deletion at head/tail, O(n) for search",
  spaceComplexity: "O(n)",
  pseudocode: `// Each node holds data, next and prev; the list keeps head, tail and size
INSERT-AT-HEAD(L, data)
    x ← new node with x.data = data, x.next = NIL, x.prev = NIL
    if L.head = NIL
        L.head ← x
        L.tail ← x
    else
        x.next ← L.head
        L.head.prev ← x
        L.head ← x
    L.size ← L.size + 1

INSERT-AT-TAIL(L, data)
    x ← new node with x.data = data, x.next = NIL, x.prev = NIL
    if L.tail = NIL
        L.head ← x
        L.tail ← x
    else
        x.prev ← L.tail
        L.tail.next ← x
        L.tail ← x
    L.size ← L.size + 1

DELETE-AT-HEAD(L)
    if L.head = NIL
        return NIL
    data ← L.head.data
    L.head ← L.head.next
    if L.head ≠ NIL
        L.head.prev ← NIL
    else
        L.tail ← NIL                        // the list is now empty
    L.size ← L.size - 1
    return data

DELETE-AT-TAIL(L)
    if L.tail = NIL
        return NIL
    data ← L.tail.data
    L.tail ← L.tail.prev
    if L.tail ≠ NIL
        L.tail.next ← NIL
    else
        L.head ← NIL                        // the list is now empty
    L.size ← L.size - 1
    return data

SEARCH(L, data)
    cur ← L.head
    while cur ≠ NIL
        if cur.data = data
            return true
        cur ← cur.next
    return false
`,
  keySteps: [
    "Each node points to both its next and previous node; the list keeps head, tail and size",
    "Inserting at the head or tail links the new node to the old end and moves that end pointer in O(1)",
    "The first insert into an empty list sets both head and tail to the new node",
    "Deleting at an end moves that end pointer inward and clears the new end's outward link, returning the removed data",
    "Removing the last node sets both head and tail to NIL; deleting from an empty list returns NIL",
  ],
  procedures: {
    "INSERT-AT-HEAD": "insert_at_head",
    "INSERT-AT-TAIL": "insert_at_tail",
    "DELETE-AT-HEAD": "delete_at_head",
    "DELETE-AT-TAIL": "delete_at_tail",
    SEARCH: "search",
  },
  example: `dll = DoublyLinkedList()
forward = lambda node: [node.data] + forward(node.next) if node else []
backward = lambda node: [node.data] + backward(node.prev) if node else []
  forward follows next pointers from a node; backward follows prev pointers.
dll.insert_at_head(1)
dll.insert_at_tail(2)
dll.insert_at_tail(3)
dll.insert_at_head(0)
forward(dll.head) -> [0, 1, 2, 3]
backward(dll.tail) -> [3, 2, 1, 0]
  NIL <- 0 <-> 1 <-> 2 <-> 3 -> NIL, size = 4
dll.search(2) -> True
dll.search(4) -> False
dll.delete_at_head() -> 0
dll.delete_at_tail() -> 3
forward(dll.head) -> [1, 2]
  the new head's prev and the new tail's next are set to NIL
dll.delete_at_head() -> 1
dll.delete_at_head() -> 2
dll.delete_at_tail() -> None
  the list is empty, so head and tail are both NIL and size is 0
`,
  implementation: `class Node:\n    def __init__(self, data):\n        self.data = data\n        self.next = None\n        self.prev = None\n\nclass DoublyLinkedList:\n    def __init__(self):\n        self.head = None\n        self.tail = None\n        self.size = 0\n\n    def insert_at_head(self, data):\n        new_node = Node(data)\n        if not self.head:\n            self.head = self.tail = new_node\n        else:\n            new_node.next = self.head\n            self.head.prev = new_node\n            self.head = new_node\n        self.size += 1\n\n    def insert_at_tail(self, data):\n        new_node = Node(data)\n        if not self.tail:\n            self.head = self.tail = new_node\n        else:\n            new_node.prev = self.tail\n            self.tail.next = new_node\n            self.tail = new_node\n        self.size += 1\n\n    def delete_at_head(self):\n        if not self.head:\n            return None\n        data = self.head.data\n        self.head = self.head.next\n        if self.head:\n            self.head.prev = None\n        else:\n            self.tail = None\n        self.size -= 1\n        return data\n\n    def delete_at_tail(self):\n        if not self.tail:\n            return None\n        data = self.tail.data\n        self.tail = self.tail.prev\n        if self.tail:\n            self.tail.next = None\n        else:\n            self.head = None\n        self.size -= 1\n        return data\n\n    def search(self, data):\n        current = self.head\n        while current:\n            if current.data == data:\n                return True\n            current = current.next\n        return False`,
};

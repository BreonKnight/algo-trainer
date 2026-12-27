import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const linkedListPattern: AlgorithmPattern = {
  title: "Linked List Implementation",
  description:
    "Implementation of a linear data structure where each element points to the next element in the sequence.",
  timeComplexity:
    "Access: O(n). prepend: O(1). append, insert at a position and delete by value: O(n), because each walks the list first; the relinking itself is O(1)",
  category: "Data Structures",
  spaceComplexity: "O(n) for n elements",
  pseudocode: `// Each node holds data and next; L.head is the first node, NIL when the list is empty
APPEND(L, data)
    x ← new node with x.data = data and x.next = NIL
    if L.head = NIL
        L.head ← x
        return
    cur ← L.head
    while cur.next ≠ NIL                    // walk to the last node
        cur ← cur.next
    cur.next ← x

PREPEND(L, data)
    x ← new node with x.data = data
    x.next ← L.head
    L.head ← x

// Removes the first node whose data equals data; does nothing if none does
DELETE(L, data)
    if L.head = NIL
        return
    if L.head.data = data
        L.head ← L.head.next
        return
    cur ← L.head
    while cur.next ≠ NIL
        if cur.next.data = data
            cur.next ← cur.next.next         // unlink the matching node
            return
        cur ← cur.next

// Positions start at 0; a position past the end of the list is ignored
INSERT(L, data, position)
    if position = 0
        PREPEND(L, data)
        return
    x ← new node with x.data = data
    cur ← L.head
    repeat position - 1 times               // stop at the node before the position
        if cur = NIL
            return
        cur ← cur.next
    if cur ≠ NIL
        x.next ← cur.next
        cur.next ← x
`,
  keySteps: [
    "Each node stores its data and a pointer to the next node; the list keeps only the head",
    "APPEND walks from the head to the last node and links the new node after it",
    "PREPEND points the new node at the old head and makes it the head",
    "DELETE unlinks the first node with matching data by pointing its predecessor past it",
    "INSERT walks to the node before the position and links the new node in; a position past the end is ignored",
  ],
  procedures: {
    APPEND: "append",
    PREPEND: "prepend",
    DELETE: "delete",
    INSERT: "insert",
  },
  example: `ll = LinkedList()
walk = lambda node: [node.data] + walk(node.next) if node else []
  walk(node) collects the data from node to the end of the list.
ll.append(1)
ll.append(2)
ll.prepend(0)
walk(ll.head) -> [0, 1, 2]
  0 -> 1 -> 2 -> NIL
ll.delete(1)
walk(ll.head) -> [0, 2]
  the node before 1 now points past it: 0 -> 2 -> NIL
ll.insert(1, 1)
walk(ll.head) -> [0, 1, 2]
  cur stops at position 0, and the new node goes after it
ll.insert(9, 5)
walk(ll.head) -> [0, 1, 2]
  position 5 is past the end, so nothing changes
ll.delete(7)
walk(ll.head) -> [0, 1, 2]
  no node holds 7, so nothing changes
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
    
    def prepend(self, data):
        new_node = Node(data)
        new_node.next = self.head
        self.head = new_node
        
    def delete(self, data):
        if not self.head:
            return
        
        if self.head.data == data:
            self.head = self.head.next
            return
        
        current = self.head
        while current.next:
            if current.next.data == data:
                current.next = current.next.next
                return
            current = current.next
    
    def insert(self, data, position):
        if position == 0:
            self.prepend(data)
            return
        
        new_node = Node(data)
        current = self.head
        for i in range(position - 1):
            if not current:
                return
            current = current.next
        
        if current:
            new_node.next = current.next
            current.next = new_node
`,
};

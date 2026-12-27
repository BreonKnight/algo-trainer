import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const circularLinkedListPattern: AlgorithmPattern = {
  title: "Circular Linked List Implementation",
  description:
    "Implementation of a linked list where the last element points back to the first element, forming a circle.",
  timeComplexity:
    "Append, prepend, delete: O(n) each, since there is no tail pointer and each one walks the list; traverse: O(n)",
  spaceComplexity: "O(n) for n elements",
  pseudocode: `// The last node points back to L.head instead of NIL
APPEND(L, data)
    x ← new node with x.data = data
    if L.head = NIL
        L.head ← x
        x.next ← L.head                     // a single node points to itself
        return
    cur ← L.head
    while cur.next ≠ L.head                 // walk to the last node
        cur ← cur.next
    cur.next ← x
    x.next ← L.head

PREPEND(L, data)
    x ← new node with x.data = data
    if L.head = NIL
        L.head ← x
        x.next ← L.head
        return
    cur ← L.head
    while cur.next ≠ L.head
        cur ← cur.next
    x.next ← L.head
    cur.next ← x                            // the last node must point at the new head
    L.head ← x

// Removes the first node whose data equals data
DELETE(L, data)
    if L.head = NIL
        return
    if L.head.data = data
        if L.head.next = L.head
            L.head ← NIL                    // it was the only node
            return
        cur ← L.head
        while cur.next ≠ L.head
            cur ← cur.next
        cur.next ← L.head.next
        L.head ← L.head.next
        return
    cur ← L.head
    while cur.next ≠ L.head
        if cur.next.data = data
            cur.next ← cur.next.next
            return
        cur ← cur.next

TRAVERSE(L)
    if L.head = NIL
        return
    cur ← L.head
    repeat
        print cur.data
        cur ← cur.next
    until cur = L.head                      // stop on returning to the head, not at NIL
`,
  keySteps: [
    "The last node points back to the head, and a single node points to itself",
    "APPEND walks to the node whose next is the head and links the new node between it and the head",
    "PREPEND does the same walk so the last node can point at the new head",
    "Deleting the head relinks the last node to the new head; deleting the only node empties the list",
    "TRAVERSE stops when it returns to the head, since no node points to NIL",
  ],
  procedures: {
    APPEND: "append",
    PREPEND: "prepend",
    DELETE: "delete",
    TRAVERSE: "traverse",
  },
  example: `items = CircularLinkedList()
ring = lambda node, head: [node.data] + (ring(node.next, head) if node.next is not head else [])
  ring(head, head) collects the data once around the circle.
items.append(1)
items.append(2)
items.prepend(0)
ring(items.head, items.head) -> [0, 1, 2]
  0 -> 1 -> 2 -> back to 0
items.delete(1)
ring(items.head, items.head) -> [0, 2]
  0 -> 2 -> back to 0
items.delete(0)
ring(items.head, items.head) -> [2]
  deleting the head moves the head forward and relinks the last node,
  so 2 now points to itself
items.traverse()
  prints 2, then stops when it is back at the head
items.delete(2)
items.traverse()
  head is NIL now, so traverse prints nothing
`,
  implementation: `class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class CircularLinkedList:
    def __init__(self):
        self.head = None
    
    def append(self, data):
        new_node = Node(data)
        if not self.head:
            self.head = new_node
            new_node.next = self.head
            return
        
        current = self.head
        while current.next != self.head:
            current = current.next
        current.next = new_node
        new_node.next = self.head
    
    def prepend(self, data):
        new_node = Node(data)
        if not self.head:
            self.head = new_node
            new_node.next = self.head
            return
        
        current = self.head
        while current.next != self.head:
            current = current.next
        new_node.next = self.head
        current.next = new_node
        self.head = new_node
    
    def delete(self, data):
        if not self.head:
            return
        
        if self.head.data == data:
            if self.head.next == self.head:
                self.head = None
                return
            current = self.head
            while current.next != self.head:
                current = current.next
            current.next = self.head.next
            self.head = self.head.next
            return
        
        current = self.head
        while current.next != self.head:
            if current.next.data == data:
                current.next = current.next.next
                return
            current = current.next
    
    def traverse(self):
        if not self.head:
            return
        
        current = self.head
        while True:
            print(current.data)
            current = current.next
            if current == self.head:
                break`,
  category: "Data Structures",
};

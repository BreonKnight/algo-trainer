import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const queueImplementationPattern: AlgorithmPattern = {
  title: "Queue Data Structure Implementation",
  description:
    "Implementation of a First-In-First-Out (FIFO) data structure that supports enqueue and dequeue operations.",
  timeComplexity: "Enqueue/Dequeue: O(1)",
  category: "Data Structures",
  spaceComplexity: "O(n) for n elements",
  pseudocode: `// Q.items is a double ended queue: add at the back, remove from the front, both in O(1)
QUEUE(Q)
    Q.items ← empty deque

ENQUEUE(Q, x)
    append x to the back of Q.items

DEQUEUE(Q)
    if QUEUE-EMPTY(Q)
        error "Queue is empty"
    remove the front element of Q.items and return it

FRONT(Q)
    if QUEUE-EMPTY(Q)
        error "Queue is empty"
    return the front element of Q.items

QUEUE-EMPTY(Q)
    return length(Q.items) = 0

SIZE(Q)
    return length(Q.items)
`,
  keySteps: [
    "Keep the items in a deque so both ends can be changed in O(1)",
    "ENQUEUE appends the item to the back",
    "DEQUEUE removes and returns the front item, raising an error when the queue is empty",
    "FRONT returns the front item without removing it",
    "The order is first in, first out",
  ],
  procedures: {
    QUEUE: "Queue",
    ENQUEUE: "enqueue",
    DEQUEUE: "dequeue",
    FRONT: "front",
    "QUEUE-EMPTY": "isEmpty",
    SIZE: "size",
  },
  example: `queue = Queue()
queue.isEmpty() -> True
queue.enqueue(1)
queue.enqueue(2)
queue.enqueue(3)
  items = [1, 2, 3], front is 1
queue.dequeue() -> 1
  items = [2, 3]
queue.front() -> 2
  front reads the first item without removing it
queue.size() -> 2
queue.dequeue() -> 2
queue.dequeue() -> 3
queue.isEmpty() -> True
  one more dequeue() would raise IndexError("Queue is empty")
`,
  implementation: `from collections import deque

class Queue:
    def __init__(self):
        self.items = deque()
    
    def enqueue(self, item):
        self.items.append(item)
    
    def dequeue(self):
        if not self.isEmpty():
            return self.items.popleft()
        raise IndexError("Queue is empty")
    
    def front(self):
        if not self.isEmpty():
            return self.items[0]
        raise IndexError("Queue is empty")
    
    def isEmpty(self):
        return len(self.items) == 0
    
    def size(self):
        return len(self.items)`,
};

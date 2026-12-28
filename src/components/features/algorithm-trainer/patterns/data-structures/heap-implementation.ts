import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const heapImplementationPattern: AlgorithmPattern = {
  title: "Binary Heap Implementation",
  category: "Data Structures",
  description:
    "Implementation of a complete binary tree that satisfies the heap property (a min heap or a max heap), commonly used for priority queues.",
  timeComplexity: "Insert/Delete: O(log n), Get Min/Max: O(1)",
  spaceComplexity: "O(n) for n elements",
  pseudocode: `// Min heap stored in a 0 indexed array A: every parent is ≤ its children
PARENT(i)
    return ⌊(i - 1) / 2⌋

LEFT-CHILD(i)
    return 2i + 1

RIGHT-CHILD(i)
    return 2i + 2

INSERT(A, key)
    append key to A
    BUBBLE-UP(A, |A| - 1)

// Move A[i] up while it is smaller than its parent
BUBBLE-UP(A, i)
    p ← PARENT(i)
    if i > 0 and A[i] < A[p]
        exchange A[i] with A[p]
        BUBBLE-UP(A, p)

EXTRACT-MIN(A)
    if A is empty
        return NIL
    min ← A[0]
    A[0] ← A[|A| - 1]                   // move the last element to the root
    remove the last element of A
    if A is not empty
        BUBBLE-DOWN(A, 0)
    return min

// Move A[i] down, swapping with its smaller child, until both children are larger
BUBBLE-DOWN(A, i)
    smallest ← i
    l ← LEFT-CHILD(i)
    r ← RIGHT-CHILD(i)
    if l < |A| and A[l] < A[smallest]
        smallest ← l
    if r < |A| and A[r] < A[smallest]
        smallest ← r
    if smallest ≠ i
        exchange A[i] with A[smallest]
        BUBBLE-DOWN(A, smallest)

PEEK(A)
    if A is empty
        return NIL
    return A[0]
`,
  keySteps: [
    "Store the heap in an array: the children of index i are 2i + 1 and 2i + 2, and its parent is (i - 1) // 2",
    "Insert appends the key at the end and bubbles it up while it is smaller than its parent",
    "Extract min saves the root, moves the last element to the root, and bubbles it down",
    "Bubbling down swaps with the smaller child until neither child is smaller",
    "Peek reads the root; peek and extract min return None on an empty heap",
  ],
  procedures: {
    PARENT: "parent",
    "LEFT-CHILD": "leftChild",
    "RIGHT-CHILD": "rightChild",
    INSERT: "insert",
    "BUBBLE-UP": "_bubbleUp",
    "EXTRACT-MIN": "extractMin",
    "BUBBLE-DOWN": "_bubbleDown",
    PEEK: "peek",
  },
  example: `heap = MinHeap()
heap.insert(5)
heap.insert(3)
  3 is smaller than its parent 5, so they swap: [3, 5]
heap.insert(7)
  7 is larger than its parent 3, so it stays: [3, 5, 7]
heap.insert(1)
  1 lands at index 3, swaps with 5 (index 1), then with 3 (index 0)

     1
   /   \\
  3     7
 /
5

heap.peek() -> 1
heap.extractMin() -> 1
  5 moves to the root, then swaps with its smaller child 3: [3, 5, 7]
heap.extractMin() -> 3
  7 moves to the root, then swaps with 5: [5, 7]
heap.extractMin() -> 5
heap.extractMin() -> 7
heap.extractMin() -> None  (the heap is empty)
heap.peek() -> None
`,
  implementation: `class MinHeap:
    def __init__(self):
        self.heap = []
    
    def parent(self, i):
        return (i - 1) // 2
    
    def leftChild(self, i):
        return 2 * i + 1
    
    def rightChild(self, i):
        return 2 * i + 2
    
    def swap(self, i, j):
        self.heap[i], self.heap[j] = self.heap[j], self.heap[i]
    
    def insert(self, key):
        self.heap.append(key)
        self._bubbleUp(len(self.heap) - 1)
    
    def _bubbleUp(self, i):
        parent = self.parent(i)
        if i > 0 and self.heap[i] < self.heap[parent]:
            self.swap(i, parent)
            self._bubbleUp(parent)
    
    def extractMin(self):
        if not self.heap:
            return None
        
        min_val = self.heap[0]
        self.heap[0] = self.heap[-1]
        self.heap.pop()
        
        if self.heap:
            self._bubbleDown(0)
        
        return min_val
    
    def _bubbleDown(self, i):
        min_idx = i
        left = self.leftChild(i)
        right = self.rightChild(i)
        
        if left < len(self.heap) and self.heap[left] < self.heap[min_idx]:
            min_idx = left
        
        if right < len(self.heap) and self.heap[right] < self.heap[min_idx]:
            min_idx = right
        
        if min_idx != i:
            self.swap(i, min_idx)
            self._bubbleDown(min_idx)
    
    def peek(self):
        return self.heap[0] if self.heap else None`,
};

import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const stackImplementationPattern: AlgorithmPattern = {
  title: "Stack Data Structure Implementation",
  description:
    "Implementation of a Last-In-First-Out (LIFO) data structure that supports push and pop operations.",
  timeComplexity: "Push/Pop: O(1)",
  spaceComplexity: "O(n) for n elements",
  pseudocode: `// S.items is a growable array; its last element is the top of the stack
STACK(S)
    S.items ← empty array

PUSH(S, x)
    append x to the end of S.items

POP(S)
    if STACK-EMPTY(S)
        error "Stack is empty"
    remove the last element of S.items and return it

PEEK(S)
    if STACK-EMPTY(S)
        error "Stack is empty"
    return the last element of S.items

STACK-EMPTY(S)
    return length(S.items) = 0

SIZE(S)
    return length(S.items)
`,
  keySteps: [
    "Keep the items in a growable array whose last element is the top",
    "PUSH appends to the end in O(1) amortized time",
    "POP removes and returns the last element, raising an error when the stack is empty",
    "PEEK returns the last element without removing it",
    "The order is last in, first out",
  ],
  procedures: {
    STACK: "Stack",
    PUSH: "push",
    POP: "pop",
    PEEK: "peek",
    "STACK-EMPTY": "isEmpty",
    SIZE: "size",
  },
  example: `stack = Stack()
stack.isEmpty() -> True
stack.push(1)
stack.push(2)
stack.push(3)
  items = [1, 2, 3], and 3 is on top
stack.pop() -> 3
  items = [1, 2]
stack.peek() -> 2
  peek reads the top without removing it
stack.size() -> 2
stack.pop() -> 2
stack.pop() -> 1
stack.isEmpty() -> True
  one more pop() would raise IndexError("Stack is empty")
`,
  implementation: `class Stack:
    def __init__(self):
        self.items = []
    
    def push(self, item):
        self.items.append(item)
    
    def pop(self):
        if not self.isEmpty():
            return self.items.pop()
        raise IndexError("Stack is empty")
    
    def peek(self):
        if not self.isEmpty():
            return self.items[-1]
        raise IndexError("Stack is empty")
    
    def isEmpty(self):
        return len(self.items) == 0
    
    def size(self):
        return len(self.items)`,
  category: "Data Structures",
};

import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const stackSortPattern: AlgorithmPattern = {
  title: "Stack Sort Algorithm",
  description:
    "A sorting algorithm that uses two stacks to sort an array. It works by pushing elements onto a stack and then popping them off in sorted order. The algorithm is not efficient for large datasets but demonstrates the use of stack data structure for sorting.",
  timeComplexity: "O(n²)",
  spaceComplexity: "O(n)",
  pseudocode: `// Sort with two stacks; output keeps its smallest value on top
STACK-SORT(A)
    input ← empty stack
    output ← empty stack
    for each x in A
        PUSH(input, x)
    while input is not empty
        temp ← POP(input)
        while output is not empty and TOP(output) < temp
            PUSH(input, POP(output))      // smaller values go back to input
        PUSH(output, temp)
    result ← empty list
    while output is not empty
        append POP(output) to result      // pops come out smallest first
    return result
`,
  keySteps: [
    "Push every element onto the input stack",
    "Pop one value from input as temp",
    "While the top of output is smaller than temp, move it back onto input",
    "Push temp onto output, so output stays ordered with its smallest value on top",
    "When input is empty, pop output into the result to get ascending order",
  ],
  procedures: {
    "STACK-SORT": "stack_sort",
  },
  example: `stack_sort([5, 2, 8, 1, 9]) -> [1, 2, 5, 8, 9]
  input = [5, 2, 8, 1, 9] (top is on the right), output = []

  The output stack is kept in order, largest at the bottom. Pop from input.
  While the top of output is smaller, move it back to input, then push.

  pop 9                     input [5, 2, 8, 1]  output [9]
  pop 1                     input [5, 2, 8]     output [9, 1]
  pop 8, move 1 back        input [5, 2, 1]     output [9, 8]
  pop 1                     input [5, 2]        output [9, 8, 1]
  pop 2, move 1 back        input [5, 1]        output [9, 8, 2]
  pop 1                     input [5]           output [9, 8, 2, 1]
  pop 5, move 1 and 2 back  input [1, 2]        output [9, 8, 5]
  pop 2                     input [1]           output [9, 8, 5, 2]
  pop 1                     input []            output [9, 8, 5, 2, 1]

  Popping output now gives ascending order.

stack_sort([]) -> []
`,
  implementation: `class Stack:
    def __init__(self):
        self.items = []
    
    def push(self, item):
        self.items.append(item)
    
    def pop(self):
        if not self.is_empty():
            return self.items.pop()
        return None
    
    def peek(self):
        if not self.is_empty():
            return self.items[-1]
        return None
    
    def is_empty(self):
        return len(self.items) == 0

def stack_sort(arr):
    # Create two stacks
    input_stack = Stack()
    output_stack = Stack()
    
    # Push all elements to input stack
    for num in arr:
        input_stack.push(num)
    
    # Sort elements using stacks
    while not input_stack.is_empty():
        # Pop element from input stack
        temp = input_stack.pop()
        
        # Move smaller elements back to the input stack, so the
        # output stack keeps its smallest element on top
        while not output_stack.is_empty() and output_stack.peek() < temp:
            input_stack.push(output_stack.pop())
        
        # Push temp to output stack
        output_stack.push(temp)
    
    # Popping the output stack now gives the elements in ascending order
    result = []
    while not output_stack.is_empty():
        result.append(output_stack.pop())
    
    return result`,
  category: "Sorting",
  keyPoints: [
    "Uses stack data structure",
    "Not efficient for large datasets",
    "Demonstrates stack operations",
    "Educational algorithm",
  ],
  commonUseCases: [
    "Educational purposes",
    "Small data sets",
    "Demonstrating stack operations",
    "Interview questions",
  ],
  relatedPatterns: ["Stack", "Insertion Sort", "Bubble Sort"],
  tips: [
    "The output stack keeps its smallest element on top, so popping it at the end gives ascending order.",
    "Elements moved back to the input stack get pushed again later, so the worst case is O(n²) moves.",
    "It uses only push, pop, peek and is_empty, so it works with any stack that offers those operations.",
    "It returns a new list and leaves the input list unchanged.",
    "Outside of practice, Python's sorted() at O(n log n) is the better choice.",
  ],
};

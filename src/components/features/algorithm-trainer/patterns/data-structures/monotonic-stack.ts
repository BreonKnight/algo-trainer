import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const monotonicStackPattern: AlgorithmPattern = {
  title: "Monotonic Stack Pattern",
  description:
    "Keeps a stack of indices whose values stay in sorted order, popping from the top whenever a new value would break that order, so each index is pushed and popped once and the whole pass is O(n). next_greater_element pops only on a strictly greater value, so its stack is non increasing and equal values stay; previous_smaller_element pops on greater or equal, so its stack is strictly increasing. Both return -1 where no such element exists.",
  timeComplexity: "O(n) amortized for n elements",
  category: "Data Structures",
  spaceComplexity: "O(n) for stack",
  pseudocode: `// S holds indices whose values have not found their answer yet
NEXT-GREATER-ELEMENT(A)
    n ← length(A)
    result[0 ‥ n - 1] ← -1
    S ← empty stack
    for i ← 0 to n - 1
        while S is not empty and A[i] > A[TOP(S)]
            idx ← POP(S)
            result[idx] ← A[i]                     // A[i] is the first greater value after idx
        PUSH(S, i)
    return result                                   // indices left on S keep -1

PREVIOUS-SMALLER-ELEMENT(A)
    n ← length(A)
    result[0 ‥ n - 1] ← -1
    S ← empty stack
    for i ← 0 to n - 1
        while S is not empty and A[TOP(S)] ≥ A[i]
            POP(S)                                  // not smaller, so useless for later indices too
        if S is not empty
            result[i] ← A[TOP(S)]
        PUSH(S, i)
    return result
`,
  keySteps: [
    "Scan left to right, keeping a stack of indices",
    "Next greater: while the current value is greater than the top's value, pop the top and record the current value as its answer",
    "Previous smaller: pop every top whose value is at least the current value; the remaining top is the answer",
    "Push the current index after the pops",
    "Each index is pushed and popped at most once, so the scan is O(n)",
  ],
  procedures: {
    "NEXT-GREATER-ELEMENT": "next_greater_element",
    "PREVIOUS-SMALLER-ELEMENT": "previous_smaller_element",
  },
  example: `next_greater_element([4, 5, 2, 10, 8]) -> [5, 10, 10, -1, -1]
  The stack stores indices; values shown in brackets.
  i=0  A=4   stack [0](4)
  i=1  A=5   pop 0, result[0] = 5          stack [1](5)
  i=2  A=2   stack [1, 2](5, 2)
  i=3  A=10  pop 2 and 1, result[2] = result[1] = 10
             stack [3](10)
  i=4  A=8   stack [3, 4](10, 8)
  Indices 3 and 4 stay on the stack, so they keep -1.

previous_smaller_element([4, 5, 2, 10, 8]) -> [-1, 4, -1, 2, 2]
  i=1  top is 4 < 5, so result[1] = 4
  i=2  pop 5 and 4 (both ≥ 2), stack empty, result[2] = -1
  i=4  pop 10 (≥ 8), top is 2, result[4] = 2
`,
  implementation: `def next_greater_element(arr):
    n = len(arr)
    result = [-1] * n
    stack = []
    
    for i in range(n):
        while stack and arr[i] > arr[stack[-1]]:
            idx = stack.pop()
            result[idx] = arr[i]
        stack.append(i)
    
    return result

def previous_smaller_element(arr):
    n = len(arr)
    result = [-1] * n
    stack = []
    
    for i in range(n):
        while stack and arr[stack[-1]] >= arr[i]:
            stack.pop()
        if stack:
            result[i] = arr[stack[-1]]
        stack.append(i)
    
    return result`,
};

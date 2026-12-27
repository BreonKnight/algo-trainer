import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const monotonicQueuePattern: AlgorithmPattern = {
  title: "Monotonic Queue Pattern",
  description:
    "A queue that maintains its elements in a strictly increasing or decreasing order, commonly used for sliding window maximum/minimum problems.",
  timeComplexity: "O(n) for n elements",
  category: "Data Structures",
  spaceComplexity: "O(k) where k is window size",
  pseudocode: `// Q holds indices; their values decrease from front to back, so the front is the window maximum
SLIDING-WINDOW-MAXIMUM(A, k)
    result ← empty list
    Q ← empty deque
    for i ← 0 to length(A) - 1
        while Q is not empty and Q.front ≤ i - k
            remove the front of Q                   // index has left the window
        while Q is not empty and A[i] ≥ A[Q.back]
            remove the back of Q                    // can never be a maximum again
        add i to the back of Q
        if i ≥ k - 1
            append A[Q.front] to result
    return result

// Same scan with the comparison flipped: values increase from front to back
SLIDING-WINDOW-MINIMUM(A, k)
    result ← empty list
    Q ← empty deque
    for i ← 0 to length(A) - 1
        while Q is not empty and Q.front ≤ i - k
            remove the front of Q
        while Q is not empty and A[i] ≤ A[Q.back]
            remove the back of Q
        add i to the back of Q
        if i ≥ k - 1
            append A[Q.front] to result
    return result
`,
  keySteps: [
    "Keep a deque of indices whose values decrease from front to back",
    "At each index, drop the front while it is outside the window (index \u2264 i - k)",
    "Drop from the back every index whose value is not greater than the new value, then append the new index",
    "Once the first window is full (i \u2265 k - 1), the front index holds the window maximum",
    "For the minimum, flip the comparison so values increase from front to back",
  ],
  procedures: {
    "SLIDING-WINDOW-MAXIMUM": "sliding_window_maximum",
    "SLIDING-WINDOW-MINIMUM": "sliding_window_minimum",
  },
  example: `sliding_window_maximum([1, 3, -1, -3, 5, 3, 6, 7], 3) -> [3, 3, 5, 5, 6, 7]
  The deque stores indices; values shown in brackets.
  i=0  A=1   deque [0](1)                    window not full yet
  i=1  A=3   pop back 0      deque [1](3)    window not full yet
  i=2  A=-1  deque [1, 2](3, -1)             output 3
  i=3  A=-3  deque [1, 2, 3](3, -1, -3)      output 3
  i=4  A=5   index 1 expires, pop back 3 and 2
             deque [4](5)                    output 5
  i=5  A=3   deque [4, 5](5, 3)              output 5
  i=6  A=6   pop back 5 and 4  deque [6](6)  output 6
  i=7  A=7   pop back 6        deque [7](7)  output 7
sliding_window_minimum([1, 3, -1, -3, 5, 3, 6, 7], 3) -> [-1, -3, -3, -3, 3, 3]
`,
  implementation: `from collections import deque

def sliding_window_maximum(arr, k):
    result = []
    window = deque()  # stores indices
    
    for i in range(len(arr)):
        # Remove elements outside window
        while window and window[0] <= i - k:
            window.popleft()
        
        # Remove smaller elements
        while window and arr[i] >= arr[window[-1]]:
            window.pop()
        
        window.append(i)
        
        # Add to result if window is complete
        if i >= k - 1:
            result.append(arr[window[0]])
    
    return result

def sliding_window_minimum(arr, k):
    result = []
    window = deque()  # stores indices
    
    for i in range(len(arr)):
        # Remove elements outside window
        while window and window[0] <= i - k:
            window.popleft()
        
        # Remove larger elements
        while window and arr[i] <= arr[window[-1]]:
            window.pop()
        
        window.append(i)
        
        # Add to result if window is complete
        if i >= k - 1:
            result.append(arr[window[0]])
    
    return result`,
};

import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/pattern-types";

export const fibonacciSearchPattern: AlgorithmPattern = {
  title: "Fibonacci Search",
  description:
    "A divide and conquer algorithm that uses Fibonacci numbers to search a sorted array. It divides the array into unequal parts using Fibonacci numbers and performs comparisons to find the target element.",
  timeComplexity: "O(log n)",
  spaceComplexity: "O(1)",
  category: "Searching",
  pseudocode: `// A is sorted; fib_m2, fib_m1, fib_m are three consecutive Fibonacci numbers
FIBONACCI-SEARCH(A, x)
    n ← length(A)
    fib_m2 ← 0
    fib_m1 ← 1
    fib_m ← fib_m2 + fib_m1
    while fib_m < n                     // smallest Fibonacci number ≥ n
        fib_m2 ← fib_m1
        fib_m1 ← fib_m
        fib_m ← fib_m2 + fib_m1
    offset ← -1                         // everything up to offset is eliminated
    while fib_m > 1
        i ← min(offset + fib_m2, n - 1)
        if A[i] < x                     // drop the front: step down one Fibonacci number
            fib_m ← fib_m1
            fib_m1 ← fib_m2
            fib_m2 ← fib_m - fib_m1
            offset ← i
        else if A[i] > x                // drop the back: step down two Fibonacci numbers
            fib_m ← fib_m2
            fib_m1 ← fib_m1 - fib_m2
            fib_m2 ← fib_m - fib_m1
        else
            return i
    if fib_m1 = 1 and offset + 1 < n and A[offset + 1] = x
        return offset + 1               // one element left to compare
    return -1
`,
  example: `arr = [10, 22, 35, 40, 45, 50, 80, 82, 85, 90, 100]
  target = 85, n = 11
  Fibonacci numbers grow to fib_m = 13 (smallest >= 11), fib_m1 = 8, fib_m2 = 5; offset = -1
  i = min(-1 + 5, 10) = 4: arr[4] = 45 < 85, offset = 4, (fib_m, fib_m1, fib_m2) = (8, 5, 3)
  i = min(4 + 3, 10) = 7: arr[7] = 82 < 85, offset = 7, (fib_m, fib_m1, fib_m2) = (5, 3, 2)
  i = min(7 + 2, 10) = 9: arr[9] = 90 > 85, (fib_m, fib_m1, fib_m2) = (2, 1, 1)
  i = min(7 + 1, 10) = 8: arr[8] = 85, found
fibonacci_search(arr, 85) -> 8
fibonacci_search(arr, 10) -> 0
fibonacci_search(arr, 36) -> -1  (probes 4, 1, 2, 3, then the loop ends with no match)
`,
  implementation: `def fibonacci_search(arr, target):
    n = len(arr)
    
    # Initialize Fibonacci numbers
    fibMMinus2 = 0  # (m-2)'th Fibonacci number
    fibMMinus1 = 1  # (m-1)'th Fibonacci number
    fibM = fibMMinus2 + fibMMinus1  # m'th Fibonacci number
    
    # Find the smallest Fibonacci number >= n
    while fibM < n:
        fibMMinus2 = fibMMinus1
        fibMMinus1 = fibM
        fibM = fibMMinus2 + fibMMinus1
    
    # Marks the eliminated range from front
    offset = -1
    
    # While there are elements to be inspected
    while fibM > 1:
        # Check if fibMMinus2 is a valid location
        i = min(offset + fibMMinus2, n - 1)
        
        # If target is greater than the value at index i
        if arr[i] < target:
            fibM = fibMMinus1
            fibMMinus1 = fibMMinus2
            fibMMinus2 = fibM - fibMMinus1
            offset = i
        
        # If target is less than the value at index i
        elif arr[i] > target:
            fibM = fibMMinus2
            fibMMinus1 = fibMMinus1 - fibMMinus2
            fibMMinus2 = fibM - fibMMinus1
        
        # Element found
        else:
            return i
    
    # Compare the last element with target
    if fibMMinus1 == 1 and offset + 1 < n and arr[offset + 1] == target:
        return offset + 1
    
    # Element not found
    return -1

# Example usage
arr = [10, 22, 35, 40, 45, 50, 80, 82, 85, 90, 100]
target = 85
result = fibonacci_search(arr, target)
print(f"Element found at index: {result}")  # Output: 8`,
  keySteps: [
    "Find the smallest Fibonacci number fib_m that is at least n, keeping the two before it",
    "Compare the target with A[i], where i = min(offset + fib_m2, n - 1)",
    "If A[i] is smaller, move offset to i and step the Fibonacci numbers down by one",
    "If A[i] is larger, step the Fibonacci numbers down by two; if equal, return i",
    "When fib_m reaches 1, compare the single remaining element at offset + 1",
  ],
  procedures: {
    "FIBONACCI-SEARCH": "fibonacci_search",
  },
  testData: [
    {
      input: {
        arr: [10, 22, 35, 40, 45, 50, 80, 82, 85, 90, 100],
        target: 85,
      },
      expected: 8,
      description: "Element found in the middle of the array",
    },
    {
      input: {
        arr: [1, 2, 3, 4, 5],
        target: 1,
      },
      expected: 0,
      description: "Element found at the beginning of a small array",
    },
    {
      input: {
        arr: [1, 2, 3, 4, 5],
        target: 5,
      },
      expected: 4,
      description: "Element found at the end of a small array",
    },
    {
      input: {
        arr: [1, 2, 3, 4, 5],
        target: 6,
      },
      expected: -1,
      description: "Element not found in a small array",
    },
    {
      input: {
        arr: [1],
        target: 1,
      },
      expected: 0,
      description: "Element found in an array with one element",
    },
    {
      input: {
        arr: [1],
        target: 2,
      },
      expected: -1,
      description: "Element not found in an array with one element",
    },
    {
      input: {
        arr: [],
        target: 5,
      },
      expected: -1,
      description: "Empty array",
    },
    {
      input: {
        arr: [1, 1, 1, 1, 1],
        target: 1,
      },
      expected: 0,
      description: "Array with duplicate elements",
    },
    {
      input: {
        arr: [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29],
        target: 15,
      },
      expected: 7,
      description: "Element found in a larger array",
    },
  ],
  explanation: `
Fibonacci Search is a divide and conquer algorithm that uses Fibonacci numbers to search a sorted array. It works by dividing the array into unequal parts using Fibonacci numbers, which are a sequence where each number is the sum of the two preceding ones.

The algorithm works as follows:
1. Find the smallest Fibonacci number greater than or equal to the array length
2. Use Fibonacci numbers to divide the array into unequal parts
3. Compare the target element with the element at the calculated index
4. Adjust the search range based on the comparison
5. Repeat until the element is found or the search range is exhausted

Time Complexity: O(log n)
- The algorithm divides the array into unequal parts using Fibonacci numbers
- Each iteration reduces the search range by approximately 1/φ (where φ is the golden ratio)
- This results in a logarithmic time complexity

Space Complexity: O(1)
- The algorithm uses a constant amount of additional space
- No recursion or additional data structures are used

Advantages:
- Works well for arrays that are too large to fit in cache
- Can be more efficient than binary search in some cases
- No division or multiplication operations are used

Limitations:
- Requires the array to be sorted
- More complex to implement than binary search
- Not as widely used as binary search

Use Cases:
- Searching in large sorted arrays
- When the array is too large to fit in cache
- When avoiding division operations is beneficial
  `,
};

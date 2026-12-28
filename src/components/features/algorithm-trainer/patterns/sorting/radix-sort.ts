import { BasePattern, PatternCategory } from "@/lib/patterns/types";

export const radixSortPattern: BasePattern = {
  title: "Radix Sort",
  description:
    "A sorting algorithm that does not compare elements. It sorts data with integer keys by grouping keys by the individual digits which share the same significant position and value.",
  timeComplexity:
    "O(d * (n + b)) where d is the number of digits in the largest absolute value, n is the number of elements, and b is the base (10 here)",
  spaceComplexity: "O(n + b) for the output list and the b counting buckets",
  category: "Sorting" as PatternCategory,
  difficulty: "Medium",
  pseudocode: `// Least significant digit first, on integers
RADIX-SORT(A)
    if A is empty
        return A
    if some element of A is negative
        N ← RADIX-SORT(absolute values of the negatives)
        P ← RADIX-SORT(the elements that are 0 or greater)
        A ← the negatives of N in reverse order, then P
        return A
    max_num ← max(A)
    exp ← 1
    while ⌊max_num / exp⌋ > 0
        COUNTING-SORT(A, exp)
        exp ← exp × 10
    return A

// Stable counting sort on the digit ⌊A[i] / exp⌋ mod 10
COUNTING-SORT(A, exp)
    n ← length(A)
    count[0..9] ← 0
    for i ← 0 to n - 1
        d ← ⌊A[i] / exp⌋ mod 10
        count[d] ← count[d] + 1
    for d ← 1 to 9
        count[d] ← count[d] + count[d - 1]    // count[d] is now the end of digit d's block
    for i ← n - 1 downto 0                    // right to left keeps it stable
        d ← ⌊A[i] / exp⌋ mod 10
        output[count[d] - 1] ← A[i]
        count[d] ← count[d] - 1
    copy output into A
`,
  example: `radix_sort([170, 45, 75, 90, 802, 24, 2, 66]) -> [2, 24, 45, 66, 75, 90, 170, 802]
  max_num = 802 has 3 digits, so there are 3 passes.

  exp = 1 (ones digit):     [170, 90, 802, 2, 24, 45, 75, 66]
  exp = 10 (tens digit):    [802, 2, 24, 45, 66, 170, 75, 90]
  exp = 100 (hundreds):     [2, 24, 45, 66, 75, 90, 170, 802]

  In the tens pass, 802 and 2 both have tens digit 0, and 802 stays ahead
  of 2 because the ones pass put it there and the pass is stable.

arr = [170, 45, 75, 90]
counting_sort(arr, 1)
list(arr) -> [170, 90, 45, 75]
`,
  implementation: `def counting_sort(arr, exp):
    n = len(arr)
    output = [0] * n
    count = [0] * 10
    
    # Store count of occurrences in count[]
    for i in range(n):
        index = arr[i] // exp
        count[index % 10] += 1
    
    # Change count[i] so that count[i] now contains actual
    # position of this digit in output[]
    for i in range(1, 10):
        count[i] += count[i - 1]
    
    # Build the output array
    i = n - 1
    while i >= 0:
        index = arr[i] // exp
        output[count[index % 10] - 1] = arr[i]
        count[index % 10] -= 1
        i -= 1
    
    # Copy the output array to arr[]
    for i in range(n):
        arr[i] = output[i]

def radix_sort(arr):
    if not arr:
        return arr
    # Digits only work for non negative numbers, so sort the negatives by
    # their absolute value and put them, reversed, in front
    if any(x < 0 for x in arr):
        negatives = radix_sort([-x for x in arr if x < 0])
        positives = radix_sort([x for x in arr if x >= 0])
        arr[:] = [-x for x in reversed(negatives)] + positives
        return arr
    # Find the maximum number to know number of digits
    max_num = max(arr)
    
    # Do counting sort for every digit
    exp = 1
    while max_num // exp > 0:
        counting_sort(arr, exp)
        exp *= 10
    
    return arr

# Example usage
arr = [170, 45, 75, 90, 802, 24, 2, 66]
sorted_arr = radix_sort(arr)
print(sorted_arr)  # [2, 24, 45, 66, 75, 90, 170, 802]`,
  keySteps: [
    "Find the maximum to know how many digit passes are needed",
    "Start with exp = 1 (the ones digit)",
    "Run a stable counting sort keyed on the digit (value // exp) % 10",
    "Multiply exp by 10 and repeat while max // exp > 0",
    "Stability means each pass keeps the order set by the lower digits",
  ],
  procedures: {
    "RADIX-SORT": "radix_sort",
    "COUNTING-SORT": "counting_sort",
  },
};

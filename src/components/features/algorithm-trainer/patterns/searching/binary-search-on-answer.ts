import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const binarySearchOnAnswerPattern: AlgorithmPattern = {
  title: "Binary Search on Answer Algorithm",
  description:
    "A problem-solving pattern that uses binary search to find an answer in a range of possible values, typically used when the answer space is monotonic.",
  timeComplexity:
    "O(C * log R), where R = max_val - min_val + 1 is the size of the answer range and C is the cost of one check call",
  spaceComplexity: "O(1)",
  pseudocode: `// check is False up to some value and True from then on.
// Return the first x in [low, high] where check(x) is True
BINARY-SEARCH-ANSWER(low, high, check)
    left ← low
    right ← high
    while left < right
        mid ← ⌊(left + right) / 2⌋
        if check(mid)
            right ← mid                 // mid works; the answer is mid or smaller
        else
            left ← mid + 1              // mid fails; the answer is larger
    return left
`,
  keySteps: [
    "Pick the range of possible answers [low, high]",
    "Write a check that is False below the answer and True from the answer on",
    "Test the middle value: if it passes, keep it as the new right end; if not, move left past it",
    "Stop when left meets right; that value is the smallest one that passes",
  ],
  procedures: {
    "BINARY-SEARCH-ANSWER": "binary_search_answer",
  },
  example: `  Problem: the integer square root of 16, the smallest x with x * x >= 16
  left = 1, right = 16: mid = 8, 64 >= 16 is True, right = 8
  left = 1, right = 8:  mid = 4, 16 >= 16 is True, right = 4
  left = 1, right = 4:  mid = 2, 4 >= 16 is False, left = 3
  left = 3, right = 4:  mid = 3, 9 >= 16 is False, left = 4
  left = 4 = right, stop
binary_search_answer(1, 16, lambda x: x * x >= 16) -> 4
  The check is False for 1, 2, 3 and True from 4 on; the search finds where it flips.
`,
  implementation: `def binary_search_answer(min_val, max_val, check):
    # check(x) must be False up to some point and True from then on.
    # This returns the first x in [min_val, max_val] where it is True
    left, right = min_val, max_val
    while left < right:
        mid = (left + right) // 2
        if check(mid):
            right = mid
        else:
            left = mid + 1
    
    return left`,
  category: "Searching",
};

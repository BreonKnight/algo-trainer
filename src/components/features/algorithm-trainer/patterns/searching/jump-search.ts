import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const jumpSearchPattern: AlgorithmPattern = {
  title: "Jump Search",
  description:
    "A search algorithm for sorted arrays that jumps ahead by fixed steps and then performs linear search in the identified block.",
  timeComplexity: "O(√n)",
  spaceComplexity: "O(1)",
  pseudocode: `// A is sorted; jump ahead in blocks of ⌊√n⌋, then scan one block
JUMP-SEARCH(A, x)
    n ← length(A)
    if n = 0
        return -1
    step ← ⌊√n⌋
    prev ← 0
    while A[min(step, n) - 1] < x       // last element of the current block
        prev ← step
        step ← step + ⌊√n⌋
        if prev ≥ n
            return -1                   // x is larger than every element
    while A[prev] < x                   // linear scan inside the block
        prev ← prev + 1
        if prev = min(step, n)
            return -1
    if A[prev] = x
        return prev
    return -1
`,
  keySteps: [
    "Use a block size of floor(sqrt(n))",
    "Jump block by block while the last element of the block is smaller than the target",
    "Return -1 if the jumps run past the end of the array",
    "Scan forward inside the block until an element is not smaller than the target",
    "Return that index if it holds the target, otherwise -1",
  ],
  procedures: {
    "JUMP-SEARCH": "jump_search",
  },
  example: `arr = [1, 2, 3, 4, 5, 6, 7, 8, 9]
  n = 9, so step = 3
  arr[2] = 3 < 5, jump: prev = 3, step = 6
  arr[5] = 6 is not < 5, so 5 must be in the block arr[3..5]
  scan: arr[3] = 4 < 5, prev = 4; arr[4] = 5, stop
jump_search(arr, 5) -> 4
jump_search(arr, 20) -> -1  (prev reaches 9 after three jumps)

odds = [1, 3, 5, 7, 9, 11, 13, 15, 17]
  arr[2] = 5 < 8, jump to the block arr[3..5]; arr[5] = 11 is not < 8
  scan: arr[3] = 7 < 8, prev = 4; arr[4] = 9 ≠ 8
jump_search(odds, 8) -> -1
jump_search(list(range(1, 1001)), 500) -> 499
`,
  implementation: `from typing import List
import math

def jump_search(arr: List[int], target: int) -> int:
    """
    Jump search implementation.
    
    Args:
        arr: Sorted array of integers
        target: Value to search for
    
    Returns:
        Index of target if found, -1 otherwise
    """
    n = len(arr)
    if n == 0:
        return -1
    step = int(math.sqrt(n))
    prev = 0
    
    # Find the block where target might be present
    while arr[min(step, n) - 1] < target:
        prev = step
        step += int(math.sqrt(n))
        if prev >= n:
            return -1
    
    # Perform linear search in the identified block
    while arr[prev] < target:
        prev += 1
        if prev == min(step, n):
            return -1
    
    # If target is found
    if arr[prev] == target:
        return prev
    
    return -1  # Target not found`,
  category: "Searching",
};

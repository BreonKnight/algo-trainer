import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const sparseTablePattern: AlgorithmPattern = {
  title: "Sparse Table",
  description:
    "A Sparse Table is a data structure that allows efficient range queries on static arrays. It precomputes answers for ranges of length 2^k and uses these to answer queries in O(1) time. It's particularly useful for Range Minimum/Maximum Query (RMQ) problems.",
  timeComplexity: "O(n log n) for preprocessing, O(1) for queries",
  spaceComplexity: "O(n log n)",
  category: "data-structures",
  pseudocode: `// st[i][j] = minimum of the 2^j values starting at A[i]
SPARSE-TABLE(A)
    n ← length(A)
    k ← ⌊log₂ n⌋
    st[0 .. n - 1][0 .. k] ← all 0
    for i ← 0 to n - 1
        st[i][0] ← A[i]                 // blocks of length 1
    for j ← 1 to k
        for i ← 0 to n - 2^j
            // a block of length 2^j is two blocks of length 2^(j - 1)
            st[i][j] ← min(st[i][j - 1], st[i + 2^(j - 1)][j - 1])
    return st

// Minimum of A[left .. right] in O(1)
QUERY(st, left, right)
    k ← ⌊log₂(right - left + 1)⌋
    // two blocks of length 2^k that together cover the range (they may overlap)
    return min(st[left][k], st[right - 2^k + 1][k])
`,
  implementation: `def sparse_table(arr):
    n = len(arr)
    k = (n).bit_length() - 1
    
    # Initialize sparse table
    st = [[0] * (k + 1) for _ in range(n)]
    
    # Fill first column with original array
    for i in range(n):
        st[i][0] = arr[i]
    
    # Fill remaining columns
    for j in range(1, k + 1):
        for i in range(n - (1 << j) + 1):
            st[i][j] = min(st[i][j-1], st[i + (1 << (j-1))][j-1])
    
    return st

def query(st, left, right):
    length = right - left + 1
    k = (length).bit_length() - 1
    return min(st[left][k], st[right - (1 << k) + 1][k])

# Example usage:
# arr = [1, 3, 2, 5, 4, 6]
# st = sparse_table(arr)
# print(query(st, 1, 3))  # Output: 2`,
  example: `arr = [1, 3, 2, 5, 4, 6]
st = sparse_table(arr)
st -> [[1, 1, 1], [3, 2, 2], [2, 2, 2], [5, 4, 0], [4, 4, 0], [6, 0, 0]]
  column 0 is the array, column 1 holds minimums of length 2, column 2 of length 4
  cells whose block would run past the end are never filled and stay 0

query(st, 1, 3) -> 2
  length 3, so k = 1: min(st[1][1], st[2][1]) = min(2, 2)
query(st, 0, 5) -> 1
  length 6, so k = 2: min(st[0][2], st[2][2]) = min(1, 2)
query(st, 2, 2) -> 2
  length 1, so k = 0: st[2][0]
query(st, 3, 5) -> 4
`,
  keySteps: [
    "Column 0 of the table is the array itself",
    "Column j holds the minimum of each block of length 2^j, built from two blocks of length 2^(j - 1) in column j - 1",
    "For a query, take k as the largest power of two not longer than the range",
    "Return the smaller of the block starting at left and the block ending at right; overlap is fine for minimum",
  ],
  procedures: {
    "SPARSE-TABLE": "sparse_table",
    QUERY: "query",
  },
  keyPoints: [
    "Efficient for static arrays where values don't change",
    "O(1) query time after O(n log n) preprocessing",
    "Can be used for various range queries (min, max, gcd, etc.)",
    "Space complexity is O(n log n)",
  ],
  commonUseCases: [
    "Range Minimum/Maximum Query (RMQ)",
    "Range GCD queries",
    "Static array range queries",
    "Lowest Common Ancestor (LCA) in trees",
  ],
  relatedPatterns: ["Segment Tree", "Binary Lifting", "Range Queries"],
  tips: [
    "Use bitwise operations for efficient power of 2 calculations",
    "Consider using a different data structure if the array is dynamic",
    "Precompute log values for faster query processing",
  ],
};

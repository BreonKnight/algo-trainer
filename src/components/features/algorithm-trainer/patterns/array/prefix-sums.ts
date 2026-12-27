import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const prefixSumsPattern: AlgorithmPattern = {
  title: "Prefix Sums",
  description:
    "Prefix Sums is a technique that precomputes cumulative sums of array elements to efficiently answer range sum queries.",
  timeComplexity: "O(n)",
  spaceComplexity: "O(n)",
  category: "Array",
  difficulty: "Easy",
  keyPoints: [
    "Precomputes cumulative sums for efficient range queries",
    "Transforms O(n) range sum queries into O(1) operations",
    "Useful for problems involving subarray sums",
    "Can be extended to 2D arrays for matrix range queries",
  ],
  commonUseCases: [
    "Finding sum of any subarray in O(1) time",
    "Finding subarrays with target sum",
    "Counting subarrays with specific properties",
    "2D range queries in matrices",
  ],
  pseudocode: `// prefix[i] holds the sum of the first i elements, so prefix[0] = 0
PREFIX-SUMS(A)
    n ← length(A)
    let prefix[0‥n] be a new array filled with 0
    for i ← 0 to n - 1
        prefix[i + 1] ← prefix[i] + A[i]
    return prefix

// Use: the sum of A[l‥r] is prefix[r + 1] - prefix[l]
`,
  keySteps: [
    "Make an array one longer than the input, with prefix[0] = 0",
    "Fill it left to right: prefix[i + 1] = prefix[i] + A[i]",
    "Return the prefix array",
    "Any range sum A[l..r] is then prefix[r + 1] - prefix[l], one subtraction",
  ],
  procedures: {
    "PREFIX-SUMS": "prefix_sums",
  },
  example: `arr = [1, 2, 3, 4, 5]
prefix_sums(arr) -> [0, 1, 3, 6, 10, 15]
  prefix[1] = 0 + 1, prefix[2] = 1 + 2, prefix[3] = 3 + 3, prefix[4] = 6 + 4, prefix[5] = 10 + 5

p = prefix_sums(arr)
  Sum of arr[1..3] = 2 + 3 + 4 is prefix[4] - prefix[1]
int(p[4] - p[1]) -> 9
`,
  implementation: `def prefix_sums(arr):
    n = len(arr)
    prefix_sums = [0] * (n + 1)
    for i in range(n):
        prefix_sums[i + 1] = prefix_sums[i] + arr[i]
    return prefix_sums
`,
  relatedPatterns: ["Sliding Window", "Two Pointers", "Binary Search"],
  tips: [
    "Initialize prefix array with size n+1 for easier indexing",
    "Remember to handle edge cases (empty array, single element)",
    "Consider using 0-based or 1-based indexing consistently",
    "For 2D arrays, compute both row and column prefix sums",
  ],
};

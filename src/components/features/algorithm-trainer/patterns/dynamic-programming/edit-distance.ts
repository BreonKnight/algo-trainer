import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const editDistancePattern: AlgorithmPattern = {
  title: "Edit Distance",
  description:
    "Edit Distance (Levenshtein Distance) is a measure of similarity between two strings by calculating the minimum number of edits of one character (insertions, deletions, or substitutions) required to change one string into another. This is a classic dynamic programming problem.",
  timeComplexity: "O(m*n) where m and n are the lengths of the input strings",
  spaceComplexity: "O(m*n) for the DP table",
  category: "dynamic-programming",
  pseudocode: `// dp[i][j] = fewest edits that turn word1[0..i-1] into word2[0..j-1]
EDIT-DISTANCE(word1, word2)
    m ← length(word1)
    n ← length(word2)
    for i ← 0 to m
        dp[i][0] ← i                    // delete all i characters
    for j ← 0 to n
        dp[0][j] ← j                    // insert all j characters
    for i ← 1 to m
        for j ← 1 to n
            if word1[i - 1] = word2[j - 1]
                dp[i][j] ← dp[i - 1][j - 1]
            else
                dp[i][j] ← 1 + min(dp[i - 1][j],        // deletion
                                   dp[i][j - 1],        // insertion
                                   dp[i - 1][j - 1])    // substitution
    return dp[m][n]
`,
  implementation: `def edit_distance(word1, word2):
    m, n = len(word1), len(word2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    
    # Base cases
    for i in range(m + 1):
        dp[i][0] = i
    for j in range(n + 1):
        dp[0][j] = j
    
    # Fill DP table
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if word1[i-1] == word2[j-1]:
                dp[i][j] = dp[i-1][j-1]
            else:
                dp[i][j] = 1 + min(
                    dp[i-1][j],    # deletion
                    dp[i][j-1],    # insertion
                    dp[i-1][j-1]   # substitution
                )
    
    return dp[m][n]

# Example usage:
# word1 = "horse"
# word2 = "ros"
# print(edit_distance(word1, word2))  # Output: 3`,
  example: `edit_distance("horse", "ros") -> 3
  dp table (rows: "", h, o, r, s, e; columns: "", r, o, s)
          ""  r  o  s
      ""   0  1  2  3
      h    1  1  2  3
      o    2  2  1  2
      r    3  2  2  2
      s    4  3  3  2
      e    5  4  4  3
  One path of 3 edits: horse -> rorse (replace h with r) -> rose (delete r) -> ros (delete e)

edit_distance("intention", "intention") -> 0
  Every character matches, so the diagonal stays 0.

edit_distance("", "hello") -> 5
  Only the first row is used: five insertions.
`,
  keySteps: [
    "Build a table dp of size (m + 1) by (n + 1), where dp[i][j] is the cost for the first i and j characters",
    "Fill the first column with i (deletions) and the first row with j (insertions)",
    "When the characters match, copy the diagonal value dp[i - 1][j - 1]",
    "Otherwise take 1 plus the smallest of delete (above), insert (left) and substitute (diagonal)",
    "Return dp[m][n]",
  ],
  procedures: {
    "EDIT-DISTANCE": "edit_distance",
  },
  keyPoints: [
    "Can be used for spell checking and DNA sequence alignment",
    "Three basic operations: insertion, deletion, and substitution",
    "Can be optimized to use O(n) space instead of O(m*n)",
    "Useful for fuzzy string matching and similarity measures",
  ],
  commonUseCases: [
    "Spell checking and correction",
    "DNA sequence alignment",
    "Plagiarism detection",
    "Fuzzy string matching",
    "Text similarity analysis",
  ],
  relatedPatterns: ["Longest Common Subsequence", "String Matching", "Dynamic Programming"],
  tips: [
    "Consider space optimization for large strings",
    "Can be modified to track the actual operations performed",
    "Useful for implementing 'Did you mean?' suggestions",
  ],
};

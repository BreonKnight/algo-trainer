import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const palindromePartitioningPattern: AlgorithmPattern = {
  title: "Palindrome Partitioning",
  description:
    "Palindrome partitioning is a technique to partition a string into substrings where each substring is a palindrome. This is often used in dynamic programming problems to find the minimum number of cuts needed to partition a string into palindromes.",
  timeComplexity: "O(n²) where n is the length of the string",
  spaceComplexity: "O(n²) for storing the DP table",
  category: "dynamic-programming",
  pseudocode: `// Fewest cuts so that every piece of s is a palindrome
PALINDROME-PARTITIONING(s)
    n ← length(s)
    if n = 0
        return 0                        // nothing to cut
    // pal[i][j] = true when s[i..j] is a palindrome
    pal[0..n-1][0..n-1] ← false
    for i ← 0 to n - 1
        pal[i][i] ← true
    for i ← 0 to n - 2
        if s[i] = s[i + 1]
            pal[i][i + 1] ← true
    for length ← 3 to n
        for i ← 0 to n - length
            j ← i + length - 1
            if s[i] = s[j] and pal[i + 1][j - 1]
                pal[i][j] ← true

    // cuts[i] = fewest cuts for the prefix s[0..i]
    for i ← 0 to n - 1
        if pal[0][i]
            cuts[i] ← 0                 // the whole prefix is a palindrome
        else
            cuts[i] ← i                 // worst case: cut between every character
            for j ← 0 to i - 1
                if pal[j + 1][i]
                    cuts[i] ← min(cuts[i], cuts[j] + 1)
    return cuts[n - 1]
`,
  implementation: `def palindrome_partitioning(s):
    n = len(s)
    if n == 0:
        return 0
    # dp[i][j] represents if substring s[i...j] is a palindrome
    dp = [[False] * n for _ in range(n)]
    
    # Initialize dp table for single characters
    for i in range(n):
        dp[i][i] = True
    
    # Check for substrings of length 2
    for i in range(n-1):
        if s[i] == s[i+1]:
            dp[i][i+1] = True
    
    # Check for substrings of length > 2
    for length in range(3, n+1):
        for i in range(n-length+1):
            j = i + length - 1
            if s[i] == s[j] and dp[i+1][j-1]:
                dp[i][j] = True
    
    # Find minimum cuts
    cuts = [0] * n
    for i in range(n):
        if dp[0][i]:
            cuts[i] = 0
        else:
            cuts[i] = i
            for j in range(i):
                if dp[j+1][i]:
                    cuts[i] = min(cuts[i], cuts[j] + 1)
    
    return cuts[n-1]

# Example usage:
# s = "aab"
# print(palindrome_partitioning(s))  # Output: 1`,
  example: `palindrome_partitioning("aab") -> 1
  Palindromes longer than one character: "aa" (s[0..1])
  cuts = [0, 0, 1]
    i=0: "a" is a palindrome, 0 cuts
    i=1: "aa" is a palindrome, 0 cuts
    i=2: "aab" is not; the last piece "b" gives cuts[1] + 1 = 1
  One cut: "aa" | "b"

palindrome_partitioning("aba") -> 0
  The whole string is a palindrome.

palindrome_partitioning("abc") -> 2
  No palindrome longer than one character, so cut between every letter.

palindrome_partitioning("abccbd") -> 2
  Palindromes found: "cc" (s[2..3]) and "bccb" (s[1..4])
  cuts = [0, 1, 2, 2, 1, 2], giving "a" | "bccb" | "d"
`,
  keySteps: [
    "Fill a table pal[i][j] that says whether s[i..j] is a palindrome: length 1, then length 2, then longer",
    "A longer substring is a palindrome when its end characters match and its inside is a palindrome",
    "cuts[i] is 0 when the prefix s[0..i] is itself a palindrome",
    "Otherwise try every last piece s[j+1..i] that is a palindrome and take cuts[j] + 1 at its smallest",
    "Return cuts[n - 1]",
  ],
  procedures: {
    "PALINDROME-PARTITIONING": "palindrome_partitioning",
  },
  keyPoints: [
    "Uses dynamic programming to efficiently solve the problem",
    "Time complexity is O(n²) where n is the length of the string",
    "Space complexity is O(n²) for storing the DP table",
    "Can be extended to find all possible palindrome partitions",
  ],
  commonUseCases: [
    "Finding minimum cuts to partition a string into palindromes",
    "Checking if a string can be partitioned into palindromes",
    "Finding all possible palindrome partitions of a string",
  ],
  relatedPatterns: ["Dynamic Programming", "String Operations", "Palindrome"],
  tips: [
    "Consider edge cases like empty strings and single characters",
    "Use a DP table to avoid recalculating palindrome checks",
    "Optimize space complexity by using a 1D array for cuts",
  ],
};

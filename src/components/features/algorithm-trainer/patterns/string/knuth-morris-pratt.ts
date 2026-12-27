import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const knuthMorrisPrattPattern: AlgorithmPattern = {
  title: "Knuth-Morris-Pratt",
  description:
    "A string matching algorithm that uses pattern preprocessing to achieve linear time complexity. It builds a prefix table (lps array) to avoid unnecessary character comparisons by utilizing information about the pattern itself.",
  timeComplexity: "O(n + m) where n is text length and m is pattern length",
  spaceComplexity: "O(m)",
  category: "String",
  pseudocode: `// lps[i] = length of the longest proper prefix of pattern[0..i] that is also its suffix
COMPUTE-LPS(pattern)
    m ← length(pattern)
    lps[0..m-1] ← 0
    length ← 0                          // length of the current matching prefix
    i ← 1
    while i < m
        if pattern[i] = pattern[length]
            length ← length + 1
            lps[i] ← length
            i ← i + 1
        else if length ≠ 0
            length ← lps[length - 1]    // fall back to a shorter border; i stays
        else
            lps[i] ← 0
            i ← i + 1
    return lps

// Returns the index of the first match, or -1
KMP-SEARCH(text, pattern)
    if pattern is empty
        return 0                        // the empty pattern matches at index 0
    if text is empty
        return -1
    lps ← COMPUTE-LPS(pattern)
    i ← 0                               // index in text, never moves back
    j ← 0                               // index in pattern
    while i < length(text)
        if pattern[j] = text[i]
            i ← i + 1
            j ← j + 1
            if j = length(pattern)
                return i - j
        else if j ≠ 0
            j ← lps[j - 1]              // keep the matched border, retry text[i]
        else
            i ← i + 1
    return -1
`,
  example: `compute_lps("ABABCABAB") -> [0, 0, 1, 2, 0, 1, 2, 3, 4]
  pattern: A B A B C A B A B
  lps:     0 0 1 2 0 1 2 3 4
  lps[8] = 4: "ABAB" is both a prefix and a suffix of the whole pattern

kmp_search("ABABDABACDABABCABAB", "ABABCABAB") -> 10
  i = 0..3 match "ABAB"; i = 4: D vs C mismatch, j = lps[3] = 2
  i = 4: D vs A, j = lps[1] = 0; D vs A with j = 0, i = 5
  i = 5..7 match "ABA"; i = 8: C vs B mismatch, j = lps[2] = 1
  i = 8: C vs B, j = lps[0] = 0; C vs A, i = 9
  i = 9: D vs A, i = 10
  i = 10..18 match all 9 characters, return 19 - 9 = 10
  The text index i never moves backwards, so the search is O(n + m).

kmp_search("AAAA", "B") -> -1
kmp_search("", "A") -> -1
`,
  implementation: `def compute_lps(pattern):
    lps = [0] * len(pattern)
    length = 0  # length of the previous longest prefix suffix
    i = 1
    
    while i < len(pattern):
        if pattern[i] == pattern[length]:
            length += 1
            lps[i] = length
            i += 1
        else:
            if length != 0:
                length = lps[length - 1]
            else:
                lps[i] = 0
                i += 1
    
    return lps

def kmp_search(text, pattern):
    # An empty pattern matches at index 0, as str.find does
    if not pattern:
        return 0
    if not text:
        return -1
    
    lps = compute_lps(pattern)
    i = 0  # index for text
    j = 0  # index for pattern
    
    while i < len(text):
        if pattern[j] == text[i]:
            i += 1
            j += 1
            
            if j == len(pattern):
                return i - j  # Pattern found
        else:
            if j != 0:
                j = lps[j - 1]
            else:
                i += 1
    
    return -1  # Pattern not found

# Example usage
text = "ABABDABACDABABCABAB"
pattern = "ABABCABAB"
result = kmp_search(text, pattern)
if result != -1:
    print(f"Pattern found at index {result}")
else:
    print("Pattern not found")`,
  keySteps: [
    "Build lps: for each prefix of the pattern, the length of its longest proper prefix that is also a suffix",
    "Scan the text with i and the pattern with j; on a match advance both",
    "On a mismatch with j > 0, set j = lps[j - 1] and compare the same text character again",
    "On a mismatch with j = 0, advance i",
    "Return i - j as soon as j reaches the pattern length, or -1 at the end",
  ],
  procedures: {
    "COMPUTE-LPS": "compute_lps",
    "KMP-SEARCH": "kmp_search",
  },
};

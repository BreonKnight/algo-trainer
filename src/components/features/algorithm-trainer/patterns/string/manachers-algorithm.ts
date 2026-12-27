import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const manachersAlgorithmPattern: AlgorithmPattern = {
  title: "Manacher's Algorithm",
  description:
    'Computes, in O(n) time, the radius of the longest palindrome centered at each character and at each gap between characters. find_palindromes lists those longest palindromes, one per center and without duplicates; it does not list every palindromic substring (for "abba" it returns "abba" but not "bb").',
  timeComplexity:
    'O(n) for manacher, which computes every radius. find_palindromes also slices out each center\'s palindrome, which can total O(n^2) characters (for example in "aaaa")',
  spaceComplexity: "O(n)",
  category: "String",
  pseudocode: `// "#" between letters makes every palindrome odd length in t
// p[i] = radius of the palindrome centered at t[i]; [.., right] is the rightmost one found
MANACHER(s)
    t ← "#" + s with "#" between letters + "#"
    n ← length(t)
    p[0..n-1] ← 0
    center ← 0
    right ← 0
    for i ← 0 to n - 1
        if i < right
            mirror ← 2 · center - i
            p[i] ← min(right - i, p[mirror])     // reuse the mirror's radius
        a ← i + p[i] + 1
        b ← i - p[i] - 1
        while a < n and b ≥ 0 and t[a] = t[b]
            p[i] ← p[i] + 1
            a ← a + 1
            b ← b - 1
        if i + p[i] > right
            center ← i
            right ← i + p[i]
    return p

// The longest palindrome at each center, each listed once
FIND-PALINDROMES(s)
    p ← MANACHER(s)
    palindromes ← empty list
    seen ← empty set
    for i ← 0 to length(p) - 1
        if p[i] > 0
            start ← ⌊(i - p[i]) / 2⌋              // radius in t equals length in s
            palindrome ← s[start..start + p[i] - 1]
            if palindrome is not in seen          // a set lookup, not a scan of the list
                add palindrome to seen
                append palindrome to palindromes
    return palindromes
`,
  keySteps: [
    'Put "#" around and between the letters so every palindrome in t has odd length',
    "Track the center and right edge of the palindrome that reaches furthest right",
    "For i inside that palindrome, start p[i] at min(right - i, p[mirror])",
    "Expand around i while the characters on both sides match",
    "A radius p[i] in t is a palindrome of length p[i] in s starting at (i - p[i]) // 2",
  ],
  procedures: {
    MANACHER: "manacher",
    "FIND-PALINDROMES": "find_palindromes",
  },
  example: `manacher("ababa") -> [0, 1, 0, 3, 0, 5, 0, 3, 0, 1, 0]

  t = "#a#b#a#b#a#"
  index:  0  1  2  3  4  5  6  7  8  9  10
  t:      #  a  #  b  #  a  #  b  #  a  #
  p:      0  1  0  3  0  5  0  3  0  1  0

  p[5] = 5: the whole string "ababa" is centered at t[5].
  At i = 7, i < right = 10, so p[7] starts at min(10 - 7, p[3]) = 3
  and the next comparison (t[11] is past the end) stops it.

find_palindromes("ababa") -> ["a", "aba", "ababa"]
  Only the longest palindrome at each center is kept, so "b" and "bab"
  (centered at t[3] and t[7], whose longest is "aba") are not listed.

find_palindromes("abba") -> ["a", "b", "abba"]
  "abba" comes from p[4] = 4 at the "#" between the two b's, an even length palindrome.
`,
  implementation: `def manacher(s):
    # Transform string
    t = '#' + '#'.join(s) + '#'
    n = len(t)
    p = [0] * n  # palindrome radii
    
    center = right = 0
    
    for i in range(n):
        if i < right:
            # Use previously computed values
            mirror = 2 * center - i
            p[i] = min(right - i, p[mirror])
        
        # Expand around center i
        a = i + (p[i] + 1)
        b = i - (p[i] + 1)
        while a < n and b >= 0 and t[a] == t[b]:
            p[i] += 1
            a += 1
            b -= 1
        
        # Update center and right boundary
        if i + p[i] > right:
            center = i
            right = i + p[i]
    
    return p

def find_palindromes(s):
    p = manacher(s)
    palindromes = []
    seen = set()
    
    for i in range(len(p)):
        # In the transformed string, the palindrome centered at i has
        # radius p[i]; in the original string it has length p[i] and
        # starts at (i - p[i]) // 2. Even i is a gap between two letters,
        # so those centers give the even length palindromes.
        if p[i] > 0:
            start = (i - p[i]) // 2
            palindrome = s[start:start + p[i]]
            if palindrome not in seen:
                seen.add(palindrome)
                palindromes.append(palindrome)

    return palindromes`,
};

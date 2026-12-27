import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const stringHashingPattern: AlgorithmPattern = {
  title: "String Hashing",
  description:
    "String hashing is a technique to convert strings into numbers for efficient string comparison and pattern matching. It uses polynomial rolling hash function to generate hash values.",
  timeComplexity: "O(n) for preprocessing, O(1) for comparison",
  spaceComplexity: "O(n)",
  category: "string",
  pseudocode: `// Polynomial prefix hashes: hash[i] is the hash of s[0..i-1]
STRING-HASH(s)
    n ← length(s)
    base ← 911382629
    mod ← 10^18 + 3
    power[0] ← 1
    hash[0] ← 0
    for i ← 1 to n
        power[i] ← power[i - 1] · base mod mod
    for i ← 0 to n - 1
        hash[i + 1] ← (hash[i] · base + code(s[i])) mod mod

// Hash of s[l..r-1] (r is exclusive) in O(1)
GET-HASH(l, r)
    return (hash[r] - hash[l] · power[r - l]) mod mod

// Equal hashes mean the substrings are equal, except for a rare collision
COMPARE(other, l1, r1, l2, r2)
    return GET-HASH(l1, r1) = other.GET-HASH(l2, r2)
`,
  keySteps: [
    "Precompute power[i] = base^i mod mod",
    "Precompute prefix hashes: hash[i + 1] = hash[i] * base + code(s[i]), mod mod",
    "Get the hash of s[l:r] in O(1) as hash[r] - hash[l] * power[r - l], mod mod",
    "Compare two substrings by comparing their hashes",
    "Equal hashes almost always mean equal strings; a large prime modulus keeps collisions rare",
  ],
  procedures: {
    "STRING-HASH": "StringHash",
    "GET-HASH": "get_hash",
    COMPARE: "compare",
  },
  implementation: `class StringHash:
    def __init__(self, s):
        self.s = s
        self.n = len(s)
        self.base = 911382629  # Large prime number
        self.mod = 10**18 + 3  # Large prime number
        self.power = [1] * (self.n + 1)
        self.hash = [0] * (self.n + 1)
        
        # Precompute powers
        for i in range(1, self.n + 1):
            self.power[i] = (self.power[i-1] * self.base) % self.mod
            
        # Precompute hash values
        for i in range(self.n):
            self.hash[i+1] = (self.hash[i] * self.base + ord(self.s[i])) % self.mod
    
    def get_hash(self, l, r):
        # Returns hash of substring s[l:r]
        return (self.hash[r] - self.hash[l] * self.power[r-l]) % self.mod
    
    def compare(self, other_hash, l1, r1, l2, r2):
        # Compare substrings using their hashes
        hash1 = self.get_hash(l1, r1)
        hash2 = other_hash.get_hash(l2, r2)
        return hash1 == hash2

# Example usage:
# s1 = "hello"
# s2 = "hello"
# hash1 = StringHash(s1)
# hash2 = StringHash(s2)
# print(hash1.compare(hash2, 0, 5, 0, 5))  # True
# print(hash1.get_hash(0, 3))  # Hash of "hel"`,
  example: `h = StringHash("abc")
list(h.hash) -> [0, 97, 88404115111, 569974844281806678]
  hash[1] = code("a") = 97
  hash[2] = 97 * base + code("b") = 88404115111
h.get_hash(1, 3) -> 89315497741
  This is the hash of "bc": 98 * base + 99, computed from two prefixes
  as hash[3] - hash[1] * power[2], reduced mod 10^18 + 3.

s1 = StringHash("hello")
s2 = StringHash("hello")
s1.compare(s2, 0, 5, 0, 5) -> True

s = StringHash("abcabc")
s.compare(s, 0, 3, 3, 6) -> True  (both are "abc", compared in O(1))
s.compare(s, 0, 2, 1, 3) -> False  ("ab" vs "bc")

text = StringHash("abababab")
pattern = StringHash("aba")
starts = [i for i in range(8 - 3 + 1) if text.compare(pattern, i, i + 3, 0, 3)]
list(starts) -> [0, 2, 4]
  Every start of "aba" in "abababab", one O(1) hash check per position.
`,
};

import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const rabinKarpPattern: AlgorithmPattern = {
  title: "Rabin-Karp",
  description:
    "A string matching algorithm that uses hashing to find patterns in text. It uses a rolling hash function to efficiently compute hash values for substrings and compares them with the pattern's hash. This approach allows for average-case linear time complexity.",
  timeComplexity: "Average: O(n + m), Worst: O(nm) where n is text length and m is pattern length",
  spaceComplexity: "O(1)",
  category: "String",
  pseudocode: `// Returns the index of the first match, or -1
RABIN-KARP(text, pattern)
    d ← 256                             // alphabet size
    q ← 101                             // prime modulus
    m ← length(pattern)
    n ← length(text)
    if m > n
        return -1
    h ← d^(m - 1) mod q                 // weight of the leftmost character
    p ← 0
    t ← 0
    for i ← 0 to m - 1
        p ← (d · p + code(pattern[i])) mod q
        t ← (d · t + code(text[i])) mod q
    for i ← 0 to n - m
        if p = t                        // equal hashes may be a collision
            if text[i..i+m-1] = pattern, compared letter by letter
                return i
        if i < n - m                    // roll the hash to the next window
            t ← (d · (t - code(text[i]) · h) + code(text[i + m])) mod q
            if t < 0
                t ← t + q
    return -1
`,
  example: `rabin_karp("GEEKS FOR GEEKS", "GEEK") -> 0  (it returns the first match)
  d = 256 (alphabet size), q = 101 (prime modulus)

  hash(s) = (s[0] * d^3 + s[1] * d^2 + s[2] * d + s[3]) mod q, computed left to right
  hash("GEEK") = 27

  window 0 "GEEK": hash 27 == 27, compare the letters: equal, return 0

  If it kept going, each next hash comes from the previous one in O(1):
  t = (d * (t - code(left letter) * d^3) + code(new letter)) mod q
    window 1 "EEKS": 46
    window 2 "EKS ": 46   (a different string with the same hash; equal hashes
                           are only a hint, which is why the letters are compared)
    ...
    window 10 "GEEK": 27, a second match that is never reached

rabin_karp("FOR GEEKS", "GEEK") -> 4
rabin_karp("GEEKS", "FOR") -> -1
rabin_karp("AB", "ABC") -> -1  (pattern longer than text)
`,
  implementation: `def rabin_karp(text, pattern):
    d = 256  # Number of characters in input alphabet
    q = 101  # A prime number
    
    M = len(pattern)
    N = len(text)
    p = 0  # Hash value for pattern
    t = 0  # Hash value for text window
    h = 1

    if M > N:
        return -1
    
    # Calculate h = d^(M-1) % q
    for i in range(M-1):
        h = (h * d) % q
    
    # Calculate hash value of pattern and first window of text
    for i in range(M):
        p = (d * p + ord(pattern[i])) % q
        t = (d * t + ord(text[i])) % q
    
    # Slide the pattern over text one by one
    for i in range(N - M + 1):
        # Check hash values
        if p == t:
            # Check characters one by one
            for j in range(M):
                if text[i + j] != pattern[j]:
                    break
            else:
                return i  # Pattern found
        
        # Calculate hash value for next window
        if i < N - M:
            t = (d * (t - ord(text[i]) * h) + ord(text[i + M])) % q
            # Handle negative t
            if t < 0:
                t = t + q
    
    return -1  # Pattern not found

# Example usage
text = "GEEKS FOR GEEKS"
pattern = "GEEK"
result = rabin_karp(text, pattern)
if result != -1:
    print(f"Pattern found at index {result}")
else:
    print("Pattern not found")`,
  keySteps: [
    "Return -1 if the pattern is longer than the text",
    "Precompute h = d^(m - 1) mod q, the weight of the leftmost character",
    "Hash the pattern and the first window of the text",
    "At each window, if the hashes are equal, compare the letters and return the index on a real match",
    "Roll the hash: remove the left character, shift, add the next character, and fix a negative result",
  ],
  procedures: {
    "RABIN-KARP": "rabin_karp",
  },
};

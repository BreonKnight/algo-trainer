import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/pattern-types";

export const chineseRemainderTheoremPattern: AlgorithmPattern = {
  title: "Chinese Remainder Theorem",
  description:
    "A theorem that gives a unique solution to simultaneous congruences with pairwise coprime moduli. It's useful for solving systems of linear congruences.",
  timeComplexity:
    "O(n log M) to combine the congruences, plus O(n²) gcd calls to check that the moduli are pairwise coprime, where n is the number of congruences and M is the product of moduli",
  spaceComplexity:
    "O(log M), where M is the product of the moduli (the recursion depth of extended_euclidean and the size of M)",
  pseudocode: `// Solves x ≡ r[i] (mod m[i]) for pairwise coprime moduli
CHINESE-REMAINDER-THEOREM(r, m)
    for every pair i < j
        if gcd(m[i], m[j]) ≠ 1
            error "moduli must be pairwise coprime"
    n ← length(r)
    M ← product of all m[i]
    result ← 0
    for i ← 0 to n - 1
        Mi ← M / m[i]
        (g, x, y) ← EXTENDED-EUCLIDEAN(Mi, m[i])    // x is an inverse of Mi mod m[i]
        result ← result + r[i] · Mi · x
    return ((result mod M) + M) mod M              // x may be negative

EXTENDED-EUCLIDEAN(a, b)
    if b = 0
        return (a, 1, 0)
    (g, x1, y1) ← EXTENDED-EUCLIDEAN(b, a mod b)
    return (g, y1, x1 - ⌊a / b⌋ · y1)
`,
  keySteps: [
    "Check that every pair of moduli is coprime, and raise an error if not",
    "Multiply all moduli to get M",
    "For each congruence, let Mi = M / m[i]",
    "Use the extended Euclidean algorithm to get x with Mi * x \u2261 1 (mod m[i])",
    "Add r[i] * Mi * x to the running result",
    "Reduce the result into the range 0..M-1",
  ],
  procedures: {
    "CHINESE-REMAINDER-THEOREM": "chinese_remainder_theorem",
    "EXTENDED-EUCLIDEAN": "extended_euclidean",
  },
  example: `chinese_remainder_theorem([2, 3, 2], [3, 5, 7]) -> 23
  Solve x ≡ 2 (mod 3), x ≡ 3 (mod 5), x ≡ 2 (mod 7). M = 3 * 5 * 7 = 105

  m[i]   Mi = M / m[i]   x from EXTENDED-EUCLIDEAN(Mi, m[i])   r[i] * Mi * x
   3         35              -1                                  2 * 35 * (-1) = -70
   5         21               1                                  3 * 21 * 1    =  63
   7         15               1                                  2 * 15 * 1    =  30

  result = -70 + 63 + 30 = 23, and 23 mod 105 = 23
  Check: 23 = 7*3 + 2 = 4*5 + 3 = 3*7 + 2

extended_euclidean(35, 3) -> (1, -1, 12)
  The moduli must be pairwise coprime. 4 and 6 share the factor 2, so
  chinese_remainder_theorem([1, 3], [4, 6]) raises ValueError.
`,
  implementation: `from typing import List, Tuple

def extended_euclidean(a: int, b: int) -> Tuple[int, int, int]:
    """
    Compute the greatest common divisor and coefficients for the equation ax + by = gcd(a, b).
    
    Args:
        a: First number
        b: Second number
    
    Returns:
        Tuple containing (gcd, x, y) where x and y are coefficients
    """
    if b == 0:
        return a, 1, 0
    gcd, x1, y1 = extended_euclidean(b, a % b)
    x = y1
    y = x1 - (a // b) * y1
    return gcd, x, y

def chinese_remainder_theorem(remainders: List[int], moduli: List[int]) -> int:
    """
    Solve a system of linear congruences using the Chinese Remainder Theorem.
    
    Args:
        remainders: List of remainders
        moduli: List of pairwise coprime moduli
    
    Returns:
        Solution to the system of congruences
    """
    # The formula only works when every pair of moduli shares no factor
    for i in range(len(moduli)):
        for j in range(i + 1, len(moduli)):
            if extended_euclidean(moduli[i], moduli[j])[0] != 1:
                raise ValueError("moduli must be pairwise coprime")

    n = len(remainders)
    M = 1
    for m in moduli:
        M *= m
    
    result = 0
    for i in range(n):
        Mi = M // moduli[i]
        _, x, _ = extended_euclidean(Mi, moduli[i])
        result += remainders[i] * Mi * x
    
    return ((result % M) + M) % M

# Example usage
remainders = [2, 3, 2]  # x ≡ 2 mod 3, x ≡ 3 mod 5, x ≡ 2 mod 7
moduli = [3, 5, 7]
result = chinese_remainder_theorem(remainders, moduli)
print(f"Solution: {result}")  # 23`,
  category: "Number Theory",
};

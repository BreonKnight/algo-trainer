import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/pattern-types";

export const extendedEuclideanPattern: AlgorithmPattern = {
  title: "Extended Euclidean",
  description:
    "An extension of the Euclidean algorithm that computes the greatest common divisor (GCD) of two integers and finds integers x and y such that ax + by = gcd(a, b).",
  timeComplexity: "O(log min(a, b))",
  spaceComplexity: "O(log min(a, b)) for the recursion stack",
  difficulty: "Medium",
  pseudocode: `// Returns (g, x, y) with g = gcd(a, b) and a·x + b·y = g
EXTENDED-EUCLIDEAN(a, b)
    if b = 0
        return (a, 1, 0)                // a·1 + 0·0 = a
    (g, x1, y1) ← EXTENDED-EUCLIDEAN(b, a mod b)
    x ← y1
    y ← x1 - ⌊a / b⌋ · y1
    return (g, x, y)

// x with a·x ≡ 1 (mod m); exists only when gcd(a, m) = 1
MODULAR-INVERSE(a, m)
    (g, x, y) ← EXTENDED-EUCLIDEAN(a, m)
    if g ≠ 1
        error "a and m are not coprime"
    return x mod m                      // shift x into 0..m-1
`,
  keySteps: [
    "Base case: when b = 0, the gcd is a, with x = 1 and y = 0",
    "Otherwise recurse on (b, a mod b), exactly like plain Euclid",
    "On the way back, set x = y1 and y = x1 - (a // b) * y1",
    "The result satisfies a*x + b*y = gcd(a, b)",
    "For a modular inverse, require gcd 1 and return x mod m",
  ],
  procedures: {
    "EXTENDED-EUCLIDEAN": "extended_euclidean",
    "MODULAR-INVERSE": "modular_inverse",
  },
  example: `extended_euclidean(35, 15) -> (5, 1, -2)

  Going down (as in plain Euclid):
    (35, 15) -> (15, 5) -> (5, 0): b is 0, return (5, 1, 0)

  Coming back up, x = y1 and y = x1 - (a // b) * y1:
    (15, 5):  x = 0, y = 1 - 3 * 0 = 1       gives (5, 0, 1)     15*0 + 5*1 = 5
    (35, 15): x = 1, y = 0 - 2 * 1 = -2      gives (5, 1, -2)    35*1 + 15*(-2) = 5

extended_euclidean(15, 5) -> (5, 0, 1)
modular_inverse(3, 11) -> 4  (because 3 * 4 = 12, which is 1 mod 11)
  modular_inverse(6, 9) raises ValueError, since gcd(6, 9) = 3.
`,
  implementation: `def extended_euclidean(a: int, b: int) -> tuple[int, int, int]:
    """
    Extended Euclidean Algorithm to find GCD and coefficients.
    
    Args:
        a: First integer
        b: Second integer
    
    Returns:
        Tuple containing (gcd, x, y) where:
        - gcd: Greatest common divisor of a and b
        - x, y: Coefficients such that ax + by = gcd(a, b)
    """
    if b == 0:
        return a, 1, 0
    
    gcd, x1, y1 = extended_euclidean(b, a % b)
    x = y1
    y = x1 - (a // b) * y1
    
    return gcd, x, y

def modular_inverse(a: int, m: int) -> int:
    """
    Find the modular multiplicative inverse of a modulo m.
    
    Args:
        a: Integer to find inverse for
        m: Modulus
    
    Returns:
        Modular inverse of a modulo m
    Raises:
        ValueError: If a and m are not coprime
    """
    gcd, x, y = extended_euclidean(a, m)
    if gcd != 1:
        raise ValueError(f"{a} and {m} are not coprime")
    return x % m

# Example usage
a, b = 35, 15
gcd, x, y = extended_euclidean(a, b)
print(f"GCD of {a} and {b}: {gcd}")
print(f"Coefficients: {x} and {y}")
print(f"Verification: {a}*{x} + {b}*{y} = {a*x + b*y}")

# Find modular inverse
a, m = 3, 11
try:
    inv = modular_inverse(a, m)
    print(f"Modular inverse of {a} modulo {m}: {inv}")
    print(f"Verification: {a} * {inv} mod {m} = {(a * inv) % m}")
except ValueError as e:
    print(e)`,
  category: "Number Theory",
};

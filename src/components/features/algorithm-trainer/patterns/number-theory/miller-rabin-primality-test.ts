import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/pattern-types";

export const millerRabinPrimalityTestPattern: AlgorithmPattern = {
  title: "Miller-Rabin Primality Test",
  description:
    "A probabilistic primality test that determines whether a given number is probably prime or definitely composite. It's more efficient than deterministic tests for large numbers.",
  timeComplexity: "O(k log³ n), where k is the number of rounds",
  spaceComplexity: "O(1)",
  difficulty: "Hard",
  pseudocode: `// false means n is certainly composite; true means n is probably prime
MILLER-RABIN-TEST(n, k)
    if n ≤ 1
        return false
    if n ≤ 3
        return true
    if n mod 2 = 0
        return false
    d ← n - 1
    s ← 0
    while d mod 2 = 0                   // write n - 1 = 2^s · d with d odd
        d ← d / 2
        s ← s + 1
    repeat k times
        a ← random integer in [2, n - 2]
        x ← a^d mod n
        if x = 1 or x = n - 1
            continue                    // this a says nothing against n
        repeat s - 1 times
            x ← x² mod n
            if x = n - 1
                break                   // this round passes
            if x = 1
                return false            // 1 reached without passing n - 1
        if the loop ended without reaching n - 1
            return false                // a is a witness: n is composite
    return true

// Square and multiply: (base^exp) mod mod
MOD-EXP(base, exp, mod)
    result ← 1 mod mod                  // 0 when mod is 1
    base ← base mod mod
    while exp > 0
        if exp is odd
            result ← result · base mod mod
        exp ← ⌊exp / 2⌋
        base ← base · base mod mod
    return result
`,
  example: `random.seed(0)
miller_rabin_test(17, 5) -> True
  n - 1 = 16 = 2^4 * 1, so d = 1 and s = 4. Every round passes; for example:
    a = 2: x = 2, then squares 4, 16 = n - 1, the round passes
    a = 3: x = 3, then squares 9, 13, 16 = n - 1, the round passes
  A prime passes every round, whatever a is picked.

miller_rabin_test(561, 5) -> False  (561 = 3 * 11 * 17, a Carmichael number)
  n - 1 = 560 = 2^4 * 35, so d = 35 and s = 4
  a = 2: x = 2^35 mod 561 = 263, then squares 166, 67, 1
  x reached 1 without passing n - 1 = 560, so 561 is composite.

miller_rabin_test(1, 5) -> False
miller_rabin_test(3, 5) -> True
miller_rabin_test(4, 5) -> False
mod_exp(2, 10, 1000) -> 24
`,
  implementation: `import random
from typing import List, Tuple

def miller_rabin_test(n: int, k: int) -> bool:
    """
    Perform the Miller-Rabin primality test on a number.
    
    Args:
        n: Number to test for primality
        k: Number of rounds of testing
    
    Returns:
        True if n is probably prime, False if n is definitely composite
    """
    # Handle edge cases
    if n <= 1:
        return False
    if n <= 3:
        return True
    if n % 2 == 0:
        return False
    
    # Find d such that n-1 = 2^s * d
    d = n - 1
    s = 0
    while d % 2 == 0:
        d //= 2
        s += 1
    
    # Test k times
    for _ in range(k):
        a = random.randint(2, n - 2)
        x = pow(a, d, n)
        
        if x == 1 or x == n - 1:
            continue
        
        for _ in range(s - 1):
            x = pow(x, 2, n)
            if x == n - 1:
                break
            if x == 1:
                return False
        else:
            return False
    
    return True

def mod_exp(base: int, exp: int, mod: int) -> int:
    """
    Compute (base^exp) % mod efficiently using modular exponentiation.
    
    Args:
        base: Base number
        exp: Exponent
        mod: Modulus
    
    Returns:
        (base^exp) % mod
    """
    result = 1 % mod
    base = base % mod
    
    while exp > 0:
        if exp % 2 == 1:
            result = (result * base) % mod
        exp = exp // 2
        base = (base * base) % mod
    
    return result

# Example usage
n = 17  # Known prime
k = 5
is_prime = miller_rabin_test(n, k)
print(f"Is {n} prime? {is_prime}")  # True

n = 561  # Carmichael number
is_prime = miller_rabin_test(n, k)
print(f"Is {n} prime? {is_prime}")  # False`,
  category: "Number Theory",
  keySteps: [
    "Handle n <= 3 and even n directly",
    "Write n - 1 as 2^s * d with d odd",
    "Each round, pick a random a in [2, n - 2] and compute x = a^d mod n",
    "The round passes if x is 1 or n - 1, or if squaring x up to s - 1 times reaches n - 1",
    "Reaching 1 first, or never reaching n - 1, proves n composite; after k passing rounds n is probably prime",
  ],
  procedures: {
    "MILLER-RABIN-TEST": "miller_rabin_test",
    "MOD-EXP": "mod_exp",
  },
};

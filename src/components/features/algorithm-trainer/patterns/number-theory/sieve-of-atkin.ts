import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/pattern-types";

export const sieveOfAtkinPattern: AlgorithmPattern = {
  title: "Sieve of Atkin",
  description:
    "Finds all primes up to n by flipping a candidate each time it solves one of three quadratic forms, then clearing multiples of squares. This version loops over every (x, y) pair up to sqrt(n), so it runs in O(n) and is slower in Python than a plain Sieve of Eratosthenes. sieve_of_atkin_optimized uses residues mod 60 but does the same amount of work.",
  timeComplexity: "O(n)",
  spaceComplexity: "O(n)",
  difficulty: "Hard",
  pseudocode: `// A number is flipped once per solution of a quadratic form; odd flip counts are candidates
SIEVE-OF-ATKIN(n)
    if n < 2
        return []
    sieve[0..n] ← false
    r ← ⌊√n⌋
    for x ← 1 to r
        for y ← 1 to r
            z ← 4x² + y²
            if z ≤ n and z mod 12 ∈ {1, 5}
                sieve[z] ← not sieve[z]
            z ← 3x² + y²
            if z ≤ n and z mod 12 = 7
                sieve[z] ← not sieve[z]
            z ← 3x² - y²
            if x > y and z ≤ n and z mod 12 = 11
                sieve[z] ← not sieve[z]
    for x ← 5 to r                      // remove multiples of prime squares
        if sieve[x]
            for y ← x² to n step x²
                sieve[y] ← false
    for p in {2, 3}                     // the forms never produce 2 or 3
        if p ≤ n
            sieve[p] ← true
    return every i with sieve[i]

// Same flips and square removal, but the residues are taken mod 60
// and the final list keeps only numbers on the mod 60 wheel
SIEVE-OF-ATKIN-OPTIMIZED(n)
    same as SIEVE-OF-ATKIN with these residue sets:
        4x² + y²: z mod 60 ∈ {1, 13, 17, 29, 37, 41, 49, 53}
        3x² + y²: z mod 60 ∈ {7, 19, 31, 43}
        3x² - y²: z mod 60 ∈ {11, 23, 47, 59}
    primes ← the numbers 2, 3 and 5 that are at most n
    for i ← 7 to n
        if sieve[i] and i mod 60 is in the wheel {1, 7, 11, 13, ..., 59}
            append i to primes
    return primes
`,
  keySteps: [
    "Start with every number marked not prime",
    "For each x, y up to sqrt(n), flip z = 4x\u00b2 + y\u00b2, 3x\u00b2 + y\u00b2 or 3x\u00b2 - y\u00b2 when z mod 12 is in that form's residue set",
    "Numbers flipped an odd number of times are candidates",
    "For each candidate x from 5 to sqrt(n), cross out every multiple of x\u00b2",
    "Set 2 and 3 by hand when they are at most n, and collect the numbers still marked",
  ],
  procedures: {
    "SIEVE-OF-ATKIN": "sieve_of_atkin",
    "SIEVE-OF-ATKIN-OPTIMIZED": "sieve_of_atkin_optimized",
  },
  example: `sieve_of_atkin(50) -> [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]

  r = floor(sqrt(50)) = 7. For every pair (x, y) with 1 <= x, y <= 7, flip z when:
    4x² + y² = z and z % 12 is 1 or 5
    3x² + y² = z and z % 12 is 7
    3x² - y² = z (x > y) and z % 12 is 11
  Up to 50 each of these is flipped exactly once:
    5, 7, 11, 13, 17, 19, 23, 25, 29, 31, 37, 41, 43, 47
  25 is not prime. sieve[5] is set, so the square step crosses out 25 and 50.
  sieve[7] is set, so it crosses out 49 (already false).
  2 and 3 are set by hand at the end.

sieve_of_atkin_optimized(50) -> [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]
`,
  implementation: `def sieve_of_atkin(n: int) -> list[int]:
    """
    Find all prime numbers up to a given limit using the Sieve of Atkin algorithm.
    
    Args:
        n: Upper limit to find primes up to
    
    Returns:
        List of prime numbers up to n
    """
    # Initialize sieve array
    if n < 2:
        return []
    sieve = [False] * (n + 1)
    
    # Preliminary work
    sqrt_n = int(n ** 0.5)
    for x in range(1, sqrt_n + 1):
        for y in range(1, sqrt_n + 1):
            # Case 1: 4x² + y² = n
            z = 4 * x * x + y * y
            if z <= n and (z % 12 == 1 or z % 12 == 5):
                sieve[z] = not sieve[z]
            
            # Case 2: 3x² + y² = n
            z = 3 * x * x + y * y
            if z <= n and z % 12 == 7:
                sieve[z] = not sieve[z]
            
            # Case 3: 3x² - y² = n
            z = 3 * x * x - y * y
            if x > y and z <= n and z % 12 == 11:
                sieve[z] = not sieve[z]
    
    # Mark all multiples of squares as not prime
    for x in range(5, sqrt_n + 1):
        if sieve[x]:
            for y in range(x * x, n + 1, x * x):
                sieve[y] = False
    
    # Add primes 2 and 3
    # 2 and 3 divide 12, so the residue tests above never mark them
    for p in (2, 3):
        if p <= n:
            sieve[p] = True
    
    # Generate list of primes
    primes = [i for i, is_prime in enumerate(sieve) if is_prime]
    return primes

def sieve_of_atkin_optimized(n: int) -> list[int]:
    """
    Optimized version of the Sieve of Atkin algorithm using wheel factorization.
    
    Args:
        n: Upper limit to find primes up to
    
    Returns:
        List of prime numbers up to n
    """
    # Initialize sieve array
    if n < 2:
        return []
    sieve = [False] * (n + 1)
    
    # Wheel factorization using mod 60
    wheel = [1, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 49, 53, 59]
    wheel_size = len(wheel)
    
    # Preliminary work
    sqrt_n = int(n ** 0.5)
    for x in range(1, sqrt_n + 1):
        for y in range(1, sqrt_n + 1):
            # Case 1: 4x² + y² = n
            z = 4 * x * x + y * y
            if z <= n and z % 60 in [1, 13, 17, 29, 37, 41, 49, 53]:
                sieve[z] = not sieve[z]
            
            # Case 2: 3x² + y² = n
            z = 3 * x * x + y * y
            if z <= n and z % 60 in [7, 19, 31, 43]:
                sieve[z] = not sieve[z]
            
            # Case 3: 3x² - y² = n
            z = 3 * x * x - y * y
            if x > y and z <= n and z % 60 in [11, 23, 47, 59]:
                sieve[z] = not sieve[z]
    
    # Mark all multiples of squares as not prime
    for x in range(5, sqrt_n + 1):
        if sieve[x]:
            for y in range(x * x, n + 1, x * x):
                sieve[y] = False
    
    # Add primes 2, 3, and 5
    # 2, 3 and 5 divide 60, so the residue tests above never mark them
    for p in (2, 3, 5):
        if p <= n:
            sieve[p] = True
    
    # Generate list of primes
    primes = [p for p in (2, 3, 5) if p <= n]
    for i in range(7, n + 1):
        if sieve[i] and i % 60 in wheel:
            primes.append(i)
    
    return primes

# Example usage
n = 100
primes = sieve_of_atkin(n)
print(f"Primes up to {n}: {primes}")  # [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]

# Using optimized version
optimized_primes = sieve_of_atkin_optimized(n)
print(f"Optimized primes up to {n}: {optimized_primes}")`,
  category: "Number Theory",
};

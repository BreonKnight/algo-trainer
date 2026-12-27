import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const sieveOfSundaramPattern: AlgorithmPattern = {
  title: "Sieve of Sundaram",
  description:
    "Finds all primes up to n by crossing out the numbers i + j + 2ij, which are exactly the i values whose odd number 2i + 1 is composite.",
  timeComplexity: "O(n log n)",
  spaceComplexity: "O(n)",
  pseudocode: `// Index i stands for the odd number 2i + 1. If i = a + b + 2ab, then
// 2i + 1 = (2a + 1)(2b + 1) is composite; the survivors give the odd primes.
SIEVE-OF-SUNDARAM(n)
    if n < 2
        return empty list
    k ← ⌊(n - 1) / 2⌋
    is_prime[0..k] ← true
    for i ← 1 to k
        j ← i
        while i + j + 2ij ≤ k
            is_prime[i + j + 2ij] ← false
            j ← j + 1
    primes ← [2]                        // 2 is the only even prime
    for i ← 1 to k
        if is_prime[i]
            append 2i + 1 to primes
    return primes
`,
  keySteps: [
    "Return an empty list when n < 2",
    "Let k = (n - 1) // 2; index i stands for the odd number 2i + 1",
    "For every 1 <= i <= j, cross out i + j + 2ij while it is at most k",
    "Each index i that survives gives the odd prime 2i + 1",
    "Start the result with 2, the only even prime",
  ],
  procedures: {
    "SIEVE-OF-SUNDARAM": "sieve_of_sundaram",
  },
  example: `sieve_of_sundaram(30) -> [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]

  k = (30 - 1) // 2 = 14, so work with i = 1 .. 14 (standing for the odd numbers 2i + 1)
  Cross out every i + j + 2ij <= 14 with 1 <= i <= j:
    i = 1: 4, 7, 10, 13
    i = 2: 12
    i = 3 and up: 3 + 3 + 18 = 24 > 14, nothing more
  Left: 1, 2, 3, 5, 6, 8, 9, 11, 14
  Each survivor i gives the odd prime 2i + 1: 3, 5, 7, 11, 13, 17, 19, 23, 29
  Then 2 is put in front.

sieve_of_sundaram(2) -> [2]
sieve_of_sundaram(1) -> []
`,
  implementation: `def sieve_of_sundaram(n):
    """
    Find all prime numbers up to n using the Sieve of Sundaram algorithm.
    
    Args:
        n (int): Upper limit for prime numbers
    
    Returns:
        list: List of prime numbers up to n
    """
    if n < 2:
        return []
    
    # Initialize array for odd numbers
    k = (n - 1) // 2
    is_prime = [True] * (k + 1)
    
    # Mark numbers of form i + j + 2ij
    for i in range(1, k + 1):
        j = i
        while i + j + 2 * i * j <= k:
            is_prime[i + j + 2 * i * j] = False
            j += 1
    
    # Collect primes
    primes = [2]  # 2 is the only even prime
    for i in range(1, k + 1):
        if is_prime[i]:
            primes.append(2 * i + 1)
    
    return primes

print(sieve_of_sundaram(30))  # [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
`,
  category: "Number Theory",
  pattern: `The Sieve of Sundaram finds every prime up to n by working only with odd numbers.

Every odd number is 2i + 1. An odd number is composite exactly when it equals
(2i + 1)(2j + 1) = 2(i + j + 2ij) + 1 for some 1 <= i <= j.
So crossing out every i + j + 2ij leaves the i values whose 2i + 1 is prime.

Steps:
1. Let k = (n - 1) // 2 and mark 1 .. k as candidates
2. Cross out i + j + 2ij for every 1 <= i <= j while it stays <= k
3. Each survivor i gives the prime 2i + 1; add 2 by hand

It runs in O(n log n), slightly slower than the Sieve of Eratosthenes, but the
table is half the size because even numbers never appear.`,
};

import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/pattern-types";

export const sieveOfEratosthenesPattern: AlgorithmPattern = {
  title: "Sieve of Eratosthenes",
  description:
    "An efficient algorithm for finding all prime numbers up to a given limit by iteratively marking the multiples of each prime number starting from 2.",
  timeComplexity: "O(n log log n)",
  spaceComplexity: "O(n)",
  difficulty: "Easy",
  pseudocode: `SIEVE-OF-ERATOSTHENES(n)
    if n < 2
        return empty list
    is_prime[0..n] ← true
    is_prime[0] ← false
    is_prime[1] ← false
    for i ← 2 to ⌊√n⌋
        if is_prime[i]
            for j ← i² to n step i      // smaller multiples were crossed out by smaller primes
                is_prime[j] ← false
    return every i in 2..n with is_prime[i]

// Primes in [low, high], sieving only that window
SEGMENTED-SIEVE(low, high)
    base_primes ← SIEVE-OF-ERATOSTHENES(⌊√high⌋ + 1)
    is_prime[0..high - low] ← true       // is_prime[k] stands for the number low + k
    for each p in base_primes
        start ← max(p², the first multiple of p that is ≥ low)
        for j ← start to high step p
            is_prime[j - low] ← false
    for each number in low..min(1, high)
        is_prime[number - low] ← false   // 0 and 1 are not prime
    return every low + k with is_prime[k]
`,
  keySteps: [
    "Return an empty list when n < 2",
    "Mark every number from 2 to n as prime",
    "For each i up to sqrt(n) that is still marked, cross out i*i, i*i + i, ... up to n",
    "Collect the numbers still marked",
    "The segmented version sieves only [low, high], using the base primes up to sqrt(high)",
  ],
  procedures: {
    "SIEVE-OF-ERATOSTHENES": "sieve_of_eratosthenes",
    "SEGMENTED-SIEVE": "segmented_sieve",
  },
  example: `sieve_of_eratosthenes(30) -> [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]

  Start with every number from 2 to 30 marked prime; i runs from 2 to floor(sqrt(30)) = 5.
  i = 2: cross out 4, 6, 8, ..., 30
  i = 3: cross out 9, 12, 15, ..., 30 (new ones: 9, 15, 21, 27)
  i = 4: already crossed out, skip
  i = 5: cross out 25 and 30 (only 25 is new)
  Everything still marked is prime.

segmented_sieve(100, 120) -> [101, 103, 107, 109, 113]
  base primes are those up to floor(sqrt(120)) + 1 = 11: [2, 3, 5, 7, 11]
  only the 21 numbers from 100 to 120 are sieved

segmented_sieve(0, 10) -> [2, 3, 5, 7]
sieve_of_eratosthenes(1) -> []
`,
  implementation: `def sieve_of_eratosthenes(n: int) -> list[int]:
    """
    Find all prime numbers up to a given limit using the Sieve of Eratosthenes algorithm.
    
    Args:
        n: Upper limit to find primes up to
    
    Returns:
        List of prime numbers up to n
    """
    if n < 2:
        return []

    is_prime = [True] * (n + 1)
    is_prime[0] = is_prime[1] = False
    
    for i in range(2, int(n ** 0.5) + 1):
        if is_prime[i]:
            for j in range(i * i, n + 1, i):
                is_prime[j] = False
    
    primes = [i for i in range(2, n + 1) if is_prime[i]]
    return primes

def segmented_sieve(low: int, high: int) -> list[int]:
    """
    Find all prime numbers in a range using the Segmented Sieve algorithm.
    
    Args:
        low: Lower bound of the range
        high: Upper bound of the range
    
    Returns:
        List of prime numbers in the range [low, high]
    """
    # Find primes up to sqrt(high)
    limit = int(high ** 0.5) + 1
    base_primes = sieve_of_eratosthenes(limit)
    
    # Initialize sieve for the range
    size = high - low + 1
    is_prime = [True] * size
    
    for p in base_primes:
        # Find the first multiple of p in the range
        start = max(p * p, ((low + p - 1) // p) * p)
        for j in range(start, high + 1, p):
            is_prime[j - low] = False
    
    # 0 and 1 are not prime
    for number in range(low, min(2, high + 1)):
        is_prime[number - low] = False
    
    primes = [i + low for i, prime in enumerate(is_prime) if prime]
    return primes

# Example usage
n = 30
primes = sieve_of_eratosthenes(n)
print(f"Primes up to {n}: {primes}")  # [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]

low, high = 100, 200
range_primes = segmented_sieve(low, high)
print(f"Primes between {low} and {high}: {range_primes}")`,
  category: "Number Theory",
};

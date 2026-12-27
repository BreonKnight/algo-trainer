import type { MonsterHunterAnswer } from "./types";

export const otherTechniquesAnswers: Record<string, MonsterHunterAnswer> = {
  Backtracking: {
    aliases: { solve_n_queens: "place_sentries", subsets: "gather_loadouts" },
    implementation: `def place_sentries(n):
    """Every way to place n ballista sentries on an n by n fort so none can hit another.

    Each plan lists the sentry's column for each row, so [1, 3, 0, 2]
    means row 0 has its sentry in column 1, row 1 in column 3, and so on.
    """
    plans = []
    cols = []
    used_cols, used_diagonals, used_anti_diagonals = set(), set(), set()

    def place(row):
        if row == n:
            plans.append(cols[:])  # a full fort: record a copy
            return
        for col in range(n):
            if col in used_cols or row - col in used_diagonals or row + col in used_anti_diagonals:
                continue  # this square is covered: prune it
            # choose
            cols.append(col)
            used_cols.add(col)
            used_diagonals.add(row - col)
            used_anti_diagonals.add(row + col)
            # explore
            place(row + 1)
            # undo the choice before trying the next column
            cols.pop()
            used_cols.remove(col)
            used_diagonals.remove(row - col)
            used_anti_diagonals.remove(row + col)

    place(0)
    return plans


def gather_loadouts(nums):
    """Every loadout drawn from nums, using the same choose, explore, undo steps."""
    result = []
    path = []

    def build(start):
        result.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            build(i + 1)
            path.pop()

    build(0)
    return result


print(place_sentries(4))  # [[1, 3, 0, 2], [2, 0, 3, 1]]
print(gather_loadouts(["Potion", "Ration", "Flash Bomb"]))
`,
    example: `  Fort of 4 by 4, one sentry per row
  Row 0: try column 0
    Row 1: columns 0 and 1 are covered, try column 2
      Row 2: every column is covered, undo row 1
    Row 1: try column 3
      Row 2: try column 1
        Row 3: every column is covered, undo back to row 0
  Row 0: try column 1
    Row 1: column 3
      Row 2: column 0
        Row 3: column 2, plan [1, 3, 0, 2]

  . S . .
  . . . S
  S . . .
  . . S .

  Row 0 column 2 gives the mirror image [2, 0, 3, 1]; row 0 column 3 finds nothing.
place_sentries(4) -> [[1, 3, 0, 2], [2, 0, 3, 1]]
len(place_sentries(6)) -> 4
gather_loadouts(["Potion", "Ration", "Flash Bomb"]) -> [[], ["Potion"], ["Potion", "Ration"], ["Potion", "Ration", "Flash Bomb"], ["Potion", "Flash Bomb"], ["Ration"], ["Ration", "Flash Bomb"], ["Flash Bomb"]]
gather_loadouts([1, 2, 3]) -> [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]
`,
  },
  "Extended Euclidean": {
    aliases: { extended_euclidean: "scale_balance", modular_inverse: "balance_inverse" },
    implementation: `def scale_balance(a: int, b: int) -> tuple[int, int, int]:
    """
    Smallest amount two counterweights can measure, and how to place them.

    Args:
        a: First counterweight
        b: Second counterweight

    Returns:
        Tuple (gcd, x, y) where:
        gcd is the smallest exact amount, gcd(a, b)
        x, y are counts of each weight with a*x + b*y = gcd (a negative count goes on the other pan)
    """
    if b == 0:
        return a, 1, 0

    gcd, x1, y1 = scale_balance(b, a % b)
    x = y1
    y = x1 - (a // b) * y1

    return gcd, x, y

def balance_inverse(a: int, m: int) -> int:
    """
    Modular inverse of a modulo m, found from the same counterweight counts.

    Args:
        a: Value to invert
        m: Modulus

    Returns:
        The inverse of a modulo m
    Raises:
        ValueError: If a and m share a factor
    """
    gcd, x, y = scale_balance(a, m)
    if gcd != 1:
        raise ValueError(f"{a} and {m} are not coprime")
    return x % m

# Example: counterweights of 35 and 15 units
a, b = 35, 15
gcd, x, y = scale_balance(a, b)
print(f"Smallest exact amount with {a} and {b}: {gcd}")
print(f"Counts: {x} and {y}")
print(f"Check: {a}*{x} + {b}*{y} = {a*x + b*y}")

# Inverse of 3 modulo 11
a, m = 3, 11
try:
    inv = balance_inverse(a, m)
    print(f"Inverse of {a} modulo {m}: {inv}")
    print(f"Check: {a} * {inv} mod {m} = {(a * inv) % m}")
except ValueError as e:
    print(e)
`,
    example: `scale_balance(35, 15) -> (5, 1, -2)

  Going down (as in plain Euclid):
    (35, 15) -> (15, 5) -> (5, 0): the second weight is 0, return (5, 1, 0)

  Coming back up, x = y1 and y = x1 - (a // b) * y1:
    (15, 5):  x = 0, y = 1 - 3 * 0 = 1       gives (5, 0, 1)     15*0 + 5*1 = 5
    (35, 15): x = 1, y = 0 - 2 * 1 = -2      gives (5, 1, -2)    35*1 + 15*(-2) = 5
  One 35 unit weight on one pan and two 15 unit weights on the other measure 5.

scale_balance(15, 5) -> (5, 0, 1)
balance_inverse(3, 11) -> 4  (because 3 * 4 = 12, which is 1 mod 11)
  balance_inverse(6, 9) raises ValueError, since gcd(6, 9) = 3.
`,
  },
  "Chinese Remainder Theorem": {
    aliases: {
      extended_euclidean: "extended_patrol_euclid",
      chinese_remainder_theorem: "align_patrol_cycles",
    },
    implementation: `from typing import List, Tuple

def extended_patrol_euclid(a: int, b: int) -> Tuple[int, int, int]:
    """Return (gcd, x, y) with a * x + b * y = gcd(a, b)."""
    if b == 0:
        return a, 1, 0
    gcd, x1, y1 = extended_patrol_euclid(b, a % b)
    x = y1
    y = x1 - (a // b) * y1
    return gcd, x, y

def align_patrol_cycles(remainders: List[int], moduli: List[int]) -> int:
    """Find the first day that matches where every monster sits in its patrol cycle.

    remainders[i] is the day within cycle i, and moduli[i] is that cycle's
    length; the lengths must be pairwise coprime.
    """
    # The formula only works when no two cycle lengths share a factor
    for i in range(len(moduli)):
        for j in range(i + 1, len(moduli)):
            if extended_patrol_euclid(moduli[i], moduli[j])[0] != 1:
                raise ValueError("moduli must be pairwise coprime")

    n = len(remainders)
    M = 1
    for m in moduli:
        M *= m

    day = 0
    for i in range(n):
        Mi = M // moduli[i]
        _, x, _ = extended_patrol_euclid(Mi, moduli[i])
        day += remainders[i] * Mi * x

    return ((day % M) + M) % M


# Patrols of 3, 5 and 7 days, at days 2, 3 and 2 of their cycles
print(f"Ambush day: {align_patrol_cycles([2, 3, 2], [3, 5, 7])}")  # 23
`,
    example: `align_patrol_cycles([2, 3, 2], [3, 5, 7]) -> 23
  Three monsters patrol on 3, 5 and 7 day cycles. Find day x with
  x mod 3 = 2, x mod 5 = 3, x mod 7 = 2. M = 3 * 5 * 7 = 105

  cycle  Mi = M / cycle   x from extended_patrol_euclid(Mi, cycle)   r[i] * Mi * x
   3         35              -1                                     2 * 35 * (-1) = -70
   5         21               1                                     3 * 21 * 1    =  63
   7         15               1                                     2 * 15 * 1    =  30

  day = -70 + 63 + 30 = 23, and 23 mod 105 = 23
  The inverse -1 is the same as 2 mod 3, so using 2 gives 233, which also reduces to 23.
  Check: 23 = 7*3 + 2 = 4*5 + 3 = 3*7 + 2

extended_patrol_euclid(35, 3) -> (1, -1, 12)
  Cycle lengths must be pairwise coprime. 4 and 6 share the factor 2, so
  align_patrol_cycles([1, 3], [4, 6]) raises ValueError.
`,
  },
  "Sieve of Eratosthenes": {
    aliases: { sieve_of_eratosthenes: "prime_zone_survey", segmented_sieve: "survey_zone_range" },
    implementation: `def prime_zone_survey(n: int) -> list[int]:
    """
    Find every prime numbered zone up to n with the Sieve of Eratosthenes.

    Args:
        n: Highest zone number to survey

    Returns:
        List of prime zone numbers up to n
    """
    if n < 2:
        return []

    marked = [True] * (n + 1)
    marked[0] = marked[1] = False

    for zone in range(2, int(n ** 0.5) + 1):
        if marked[zone]:
            # Cross out its multiples, starting at its own square
            for multiple in range(zone * zone, n + 1, zone):
                marked[multiple] = False

    primes = [zone for zone in range(2, n + 1) if marked[zone]]
    return primes

def survey_zone_range(low: int, high: int) -> list[int]:
    """
    Find every prime numbered zone from low to high with a segmented sieve.

    Args:
        low: First zone of the stretch
        high: Last zone of the stretch

    Returns:
        List of prime zone numbers in [low, high]
    """
    # Scout primes up to sqrt(high)
    limit = int(high ** 0.5) + 1
    scout_primes = prime_zone_survey(limit)

    size = high - low + 1
    marked = [True] * size

    for p in scout_primes:
        # First multiple of p inside the stretch
        start = max(p * p, ((low + p - 1) // p) * p)
        for multiple in range(start, high + 1, p):
            marked[multiple - low] = False

    # Zones 0 and 1 are not prime
    for zone in range(low, min(2, high + 1)):
        marked[zone - low] = False

    primes = [i + low for i, prime in enumerate(marked) if prime]
    return primes

print(prime_zone_survey(30))  # [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
print(survey_zone_range(100, 120))  # [101, 103, 107, 109, 113]`,
    example: `prime_zone_survey(30) -> [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]

  Start with every zone from 2 to 30 marked prime; zone runs from 2 to floor(sqrt(30)) = 5.
  zone 2: cross out 4, 6, 8, ..., 30
  zone 3: cross out 9, 12, 15, ..., 30 (new ones: 9, 15, 21, 27)
  zone 4: already crossed out, skip
  zone 5: cross out 25 and 30 (only 25 is new)
  Stop there, since 6 squared is past 30. Every zone still marked is prime.

survey_zone_range(100, 120) -> [101, 103, 107, 109, 113]
  scout primes are those up to floor(sqrt(120)) + 1 = 11: [2, 3, 5, 7, 11]
  only the 21 zones from 100 to 120 are surveyed

survey_zone_range(0, 10) -> [2, 3, 5, 7]
prime_zone_survey(1) -> []
`,
  },
  "Sieve of Atkin": {
    aliases: {
      sieve_of_atkin: "crate_tag_sieve",
      sieve_of_atkin_optimized: "crate_tag_sieve_wheel",
    },
    implementation: `def crate_tag_sieve(n: int) -> list[int]:
    """
    Every prime numbered crate up to n, by flipping tags (Sieve of Atkin).

    Args:
        n: Highest crate number

    Returns:
        List of prime crate numbers up to n
    """
    if n < 2:
        return []
    tagged = [False] * (n + 1)

    # Flip a crate's tag for each solution of the three quadratic forms
    sqrt_n = int(n ** 0.5)
    for x in range(1, sqrt_n + 1):
        for y in range(1, sqrt_n + 1):
            # Form 1: 4x^2 + y^2
            z = 4 * x * x + y * y
            if z <= n and (z % 12 == 1 or z % 12 == 5):
                tagged[z] = not tagged[z]

            # Form 2: 3x^2 + y^2
            z = 3 * x * x + y * y
            if z <= n and z % 12 == 7:
                tagged[z] = not tagged[z]

            # Form 3: 3x^2 - y^2
            z = 3 * x * x - y * y
            if x > y and z <= n and z % 12 == 11:
                tagged[z] = not tagged[z]

    # Clear every multiple of a tagged crate's square
    for x in range(5, sqrt_n + 1):
        if tagged[x]:
            for y in range(x * x, n + 1, x * x):
                tagged[y] = False

    # 2 and 3 divide 12, so the remainder tests above never tag them
    for p in (2, 3):
        if p <= n:
            tagged[p] = True

    primes = [i for i, is_tagged in enumerate(tagged) if is_tagged]
    return primes

def crate_tag_sieve_wheel(n: int) -> list[int]:
    """
    The same tag flipping, using remainders mod 60 (wheel factorization).

    Args:
        n: Highest crate number

    Returns:
        List of prime crate numbers up to n
    """
    if n < 2:
        return []
    tagged = [False] * (n + 1)

    # Remainders mod 60 that a prime above 5 can have
    wheel = [1, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 49, 53, 59]
    wheel_size = len(wheel)

    sqrt_n = int(n ** 0.5)
    for x in range(1, sqrt_n + 1):
        for y in range(1, sqrt_n + 1):
            # Form 1: 4x^2 + y^2
            z = 4 * x * x + y * y
            if z <= n and z % 60 in [1, 13, 17, 29, 37, 41, 49, 53]:
                tagged[z] = not tagged[z]

            # Form 2: 3x^2 + y^2
            z = 3 * x * x + y * y
            if z <= n and z % 60 in [7, 19, 31, 43]:
                tagged[z] = not tagged[z]

            # Form 3: 3x^2 - y^2
            z = 3 * x * x - y * y
            if x > y and z <= n and z % 60 in [11, 23, 47, 59]:
                tagged[z] = not tagged[z]

    # Clear every multiple of a tagged crate's square
    for x in range(5, sqrt_n + 1):
        if tagged[x]:
            for y in range(x * x, n + 1, x * x):
                tagged[y] = False

    # 2, 3 and 5 divide 60, so the remainder tests above never tag them
    for p in (2, 3, 5):
        if p <= n:
            tagged[p] = True

    primes = [p for p in (2, 3, 5) if p <= n]
    for i in range(7, n + 1):
        if tagged[i] and i % 60 in wheel:
            primes.append(i)

    return primes

# Example: prime crates up to 100
n = 100
print(f"Prime crates up to {n}: {crate_tag_sieve(n)}")
print(f"With the wheel: {crate_tag_sieve_wheel(n)}")
`,
    example: `crate_tag_sieve(50) -> [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]

  r = floor(sqrt(50)) = 7. For every pair (x, y) with 1 <= x, y <= 7, flip crate z when:
    4x^2 + y^2 = z and z % 12 is 1 or 5
    3x^2 + y^2 = z and z % 12 is 7
    3x^2 - y^2 = z (x > y) and z % 12 is 11
  Up to 50 each of these crates is flipped exactly once:
    5, 7, 11, 13, 17, 19, 23, 25, 29, 31, 37, 41, 43, 47
  Crate 13 = 4*1^2 + 3^2 is tagged once and stays tagged.
  Crate 25 is not prime. Crate 5 is tagged, so the square pass clears 25 and 50.
  Crate 7 is tagged, so it clears 49 (already untagged).
  Crates 2 and 3 are tagged by hand at the end.

crate_tag_sieve_wheel(50) -> [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]
crate_tag_sieve(1) -> []
`,
  },
  "Sieve of Sundaram": {
    aliases: { sieve_of_sundaram: "cull_odd_quest_numbers" },
    implementation: `def cull_odd_quest_numbers(n):
    """Every prime quest number up to n, found with the Sieve of Sundaram."""
    if n < 2:
        return []

    # index i stands for the odd number 2i + 1
    k = (n - 1) // 2
    survives = [True] * (k + 1)

    # cross out every i + j + 2ij; those indexes stand for composite odd numbers
    for i in range(1, k + 1):
        j = i
        while i + j + 2 * i * j <= k:
            survives[i + j + 2 * i * j] = False
            j += 1

    primes = [2]  # the only even prime, added by hand
    for i in range(1, k + 1):
        if survives[i]:
            primes.append(2 * i + 1)

    return primes

print(cull_odd_quest_numbers(20))  # [2, 3, 5, 7, 11, 13, 17, 19]
`,
    example: `cull_odd_quest_numbers(20) -> [2, 3, 5, 7, 11, 13, 17, 19]

  k = (20 - 1) // 2 = 9, so work with i = 1 .. 9 (standing for the odd numbers 2i + 1)
  Cross out every i + j + 2ij <= 9 with 1 <= i <= j:
    i = 1: 4 (j = 1), 7 (j = 2); j = 3 gives 10, past 9
    i = 2: the first value is 2 + 2 + 8 = 12 > 9, nothing more
  Left: 1, 2, 3, 5, 6, 8, 9
  Each survivor i gives the odd prime 2i + 1: 3, 5, 7, 11, 13, 17, 19
  Then 2 is put in front.

cull_odd_quest_numbers(30) -> [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
cull_odd_quest_numbers(2) -> [2]
cull_odd_quest_numbers(1) -> []
`,
  },
  "Miller-Rabin Primality Test": {
    aliases: { miller_rabin_test: "authenticate_material", mod_exp: "forge_mod_power" },
    implementation: `import random
from typing import List, Tuple

def authenticate_material(n: int, k: int) -> bool:
    """Run k random checks on n: one failure proves it composite, passing all means probably prime."""
    if n <= 1:
        return False
    if n <= 3:
        return True
    if n % 2 == 0:
        return False

    # Write n - 1 as 2^s * d with d odd
    d = n - 1
    s = 0
    while d % 2 == 0:
        d //= 2
        s += 1

    for _ in range(k):
        a = random.randint(2, n - 2)  # A random appraisal base
        x = pow(a, d, n)

        if x == 1 or x == n - 1:
            continue

        for _ in range(s - 1):
            x = pow(x, 2, n)
            if x == n - 1:
                break
            if x == 1:
                return False  # Proven fake
        else:
            return False  # Never reached n - 1, proven fake

    return True

def forge_mod_power(base: int, exp: int, mod: int) -> int:
    """Compute (base^exp) % mod by repeated squaring."""
    result = 1 % mod
    base = base % mod

    while exp > 0:
        if exp % 2 == 1:
            result = (result * base) % mod
        exp = exp // 2
        base = (base * base) % mod

    return result


print(f"Is 17 genuine? {authenticate_material(17, 5)}")  # True
print(f"Is 561 genuine? {authenticate_material(561, 5)}")  # False, a Carmichael number
`,
    example: `random.seed(0)
authenticate_material(221, 5) -> False  (221 = 13 * 17)
  n - 1 = 220 = 2^2 * 55, so s = 2 and d = 55
  With base 137: 137^55 mod 221 = 188, and one squaring gives 205, never 220,
  so 221 is proven composite.
  With base 174: the values are 47 and then 220, so that base passes;
  this is why several rounds are run.

forge_mod_power(137, 55, 221) -> 188
forge_mod_power(174, 55, 221) -> 47

authenticate_material(17, 5) -> True
  n - 1 = 16 = 2^4 * 1, so d = 1 and s = 4. A genuine prime passes every check,
  whatever base is picked.

authenticate_material(561, 5) -> False  (561 = 3 * 11 * 17, a Carmichael number)
  d = 35 and s = 4. With base 2: x = 263, then squares 166, 67, 1
  x reached 1 without passing 560, so 561 is fake.

authenticate_material(1, 5) -> False
authenticate_material(3, 5) -> True
authenticate_material(4, 5) -> False
forge_mod_power(2, 10, 1000) -> 24
`,
  },
  "Fast Fourier Transform": {
    aliases: { fft: "resonance_split", multiply_polynomials: "combine_volleys" },
    implementation: `import cmath
from typing import List, Tuple

def resonance_split(a: List[complex], invert: bool = False) -> List[complex]:
    """
    Turn volley coefficients into values at the complex roots of unity (FFT).

    Args:
        a: Volley coefficients as complex numbers
        invert: Whether to run the inverse transform

    Returns:
        Transformed sequence
    """
    n = len(a)
    if n == 0 or n & (n - 1):
        raise ValueError("length must be a power of two")
    if n == 1:
        return a

    # Split the volley into even and odd shots
    even_shots = [a[2*i] for i in range(n//2)]
    odd_shots = [a[2*i+1] for i in range(n//2)]

    even_wave = resonance_split(even_shots, invert)
    odd_wave = resonance_split(odd_shots, invert)

    # Butterfly: combine both halves
    y = [0] * n
    w = 1
    wn = cmath.exp(2j * cmath.pi / n * (1 if invert else -1))

    for k in range(n//2):
        t = w * odd_wave[k]
        y[k] = even_wave[k] + t
        y[k + n//2] = even_wave[k] - t
        w *= wn

    return y

def combine_volleys(p1: List[float], p2: List[float]) -> List[float]:
    """
    Multiply two volley polynomials with the FFT.

    Args:
        p1: Coefficients of the first volley
        p2: Coefficients of the second volley

    Returns:
        Coefficients of the combined volley
    """
    n = 1 << (len(p1) + len(p2) - 1).bit_length()

    # Pad both volleys with zeros
    a = p1 + [0] * (n - len(p1))
    b = p2 + [0] * (n - len(p2))

    fa = resonance_split([complex(x) for x in a])
    fb = resonance_split([complex(x) for x in b])

    # Multiply the values pointwise
    fc = [x * y for x, y in zip(fa, fb)]

    # Transform back and divide by n
    c = resonance_split(fc, True)
    c = [x.real / n for x in c]

    # Round to integers and keep only the real coefficients
    result = [round(x) for x in c]
    return result[:len(p1) + len(p2) - 1]

first_volley = [1, 2, 3]  # 1 + 2x + 3x²
second_volley = [4, 5, 6]  # 4 + 5x + 6x²
print(combine_volleys(first_volley, second_volley))  # [4, 13, 28, 27, 18]`,
    example: `combine_volleys([1, 2, 3], [4, 5, 6]) -> [4, 13, 28, 27, 18]
  (1 + 2x + 3x²)(4 + 5x + 6x²) = 4 + 13x + 28x² + 27x³ + 18x⁴
  m = 5 coefficients, 5 has bit length 3, so both volleys are padded to n = 8.
  Two forward transforms, 8 pointwise products, one inverse transform, then divide by 8 and round.

wave = resonance_split([1, 2, 3, 4])
list(complex(round(z.real, 9), round(z.imag, 9)) for z in wave) -> [10, -2+2j, -2, -2-2j]
  even shots [1, 3] transform to [4, -2], odd shots [2, 4] to [6, -2]
  k = 0, w = 1:  y[0] = 4 + 6 = 10,         y[2] = 4 - 6 = -2
  k = 1, w = -i: y[1] = -2 + (-i)(-2) = -2 + 2i,  y[3] = -2 - 2i

back = resonance_split(wave, True)
list(round(z.real / 4, 9) for z in back) -> [1.0, 2.0, 3.0, 4.0]
  The inverse transform returns n times the volley, so divide by n = 4.

combine_volleys([1, 1], [1, 1]) -> [1, 2, 1]
`,
  },
  "Divide and Conquer": {
    aliases: { merge_sort: "sort_reports", merge: "merge_piles" },
    implementation: `def sort_reports(arr):
    # A pile of 0 or 1 reports is already sorted
    if len(arr) <= 1:
        return arr

    # Divide: split the pile in half
    mid = len(arr) // 2
    left = arr[:mid]
    right = arr[mid:]

    # Conquer: each assistant sorts one half the same way
    left = sort_reports(left)
    right = sort_reports(right)

    # Combine: merge the two sorted halves
    return merge_piles(left, right)

def merge_piles(left, right):
    merged = []
    i = j = 0

    # Take the smaller report from the front of either pile
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1

    # One pile ran out; the rest of the other is already in order
    merged.extend(left[i:])
    merged.extend(right[j:])

    return merged

# Example: quest reports numbered out of order
reports = [38, 27, 43, 3, 9, 82, 10]
print(f"Sorted reports: {sort_reports(reports)}")
`,
    example: `sort_reports([38, 27, 43, 3, 9, 82, 10]) -> [3, 9, 10, 27, 38, 43, 82]
  Split the pile at mid = len // 2:
    [38, 27, 43, 3, 9, 82, 10]          mid = 3
    [38, 27, 43] | [3, 9, 82, 10]       mids 1 and 2
    [38] | [27, 43] | [3, 9] | [82, 10]
    [38] | [27] | [43] | [3] | [9] | [82] | [10]

  Merges, in the order the assistants hand them back:
    [27] + [43]                  -> [27, 43]
    [38] + [27, 43]              -> [27, 38, 43]
    [3] + [9]                    -> [3, 9]
    [82] + [10]                  -> [10, 82]
    [3, 9] + [10, 82]            -> [3, 9, 10, 82]
    [27, 38, 43] + [3, 9, 10, 82] -> [3, 9, 10, 27, 38, 43, 82]
  log2(7) rounds up to 3 levels, each doing O(n) merge work: O(n log n).

merge_piles([1, 4], [2, 3, 5]) -> [1, 2, 3, 4, 5]
sort_reports([]) -> []
`,
  },
  "Karatsuba Multiplication": {
    aliases: { karatsuba: "three_strike_multiply" },
    implementation: `def three_strike_multiply(x, y):
    """Multiply two reward totals with three half size products instead of four."""
    if x < 10 or y < 10:
        return x * y
    m = max(len(str(x)), len(str(y))) // 2
    power = 10 ** m
    high_x, low_x = divmod(x, power)
    high_y, low_y = divmod(y, power)
    z0 = three_strike_multiply(low_x, low_y)    # Strike one: the lows
    z2 = three_strike_multiply(high_x, high_y)  # Strike two: the highs
    z1 = three_strike_multiply(low_x + high_x, low_y + high_y) - z2 - z0  # Strike three: the sums
    return z2 * power * power + z1 * power + z0

print(three_strike_multiply(1234, 5678))  # 7006652
`,
    example: `three_strike_multiply(1234, 5678) -> 7006652
  Both reward totals have 4 digits, so m = 2 and 10^m = 100
  high_x = 12, low_x = 34, high_y = 56, low_y = 78
  z0 = three_strike_multiply(34, 78) = 2652
  z2 = three_strike_multiply(12, 56) = 672
  z1 = three_strike_multiply(46, 134) - 672 - 2652 = 6164 - 3324 = 2840
  result = 672 * 10^4 + 2840 * 10^2 + 2652 = 7006652

  One level down, three_strike_multiply(34, 78) splits with m = 1:
    z0 = 4 * 8 = 32, z2 = 3 * 7 = 21, z1 = 7 * 15 - 21 - 32 = 52
    21 * 100 + 52 * 10 + 32 = 2652

three_strike_multiply(12345, 6789) -> 83810205
  The larger total has 5 digits, so m = 2: 123 | 45 and 67 | 89
three_strike_multiply(7, 123) -> 861
`,
  },
  Recursion: {
    aliases: { factorial: "quest_orders" },
    implementation: `def quest_orders(n):
    """Number of orders in which a hunter can take on n quests (n factorial)."""
    if n < 0:
        raise ValueError("factorial is not defined for negative numbers")
    # Base case: zero quests or one quest can be ordered just one way
    if n <= 1:
        return 1

    # Pick the first quest n ways, then order the remaining n - 1
    return n * quest_orders(n - 1)

# Example: five quests on the board
n = 5
print(f"{n} quests can be taken in {quest_orders(n)} orders")
`,
    example: `  Going down, each call waits on a smaller one:
  quest_orders(4) = 4 * quest_orders(3)
  quest_orders(3) = 3 * quest_orders(2)
  quest_orders(2) = 2 * quest_orders(1)
  quest_orders(1) = 1                (base case: n <= 1)

  Coming back up, each call finishes with the answer below it:
  quest_orders(2) = 2 * 1 = 2
  quest_orders(3) = 3 * 2 = 6
  quest_orders(4) = 4 * 6 = 24
quest_orders(4) -> 24
quest_orders(5) -> 120
quest_orders(0) -> 1
  Four calls are on the stack at the deepest point for four quests, so the space is O(n).
`,
  },
};

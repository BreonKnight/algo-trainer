export const conceptChecks: Record<string, string> = {
  sets: `A = {1, 2, 3}
B = {2, 3, 4}
sorted(A | B) -> [1, 2, 3, 4]
sorted(A & B) -> [2, 3]
len(set([1, 2, 2, 3]) | set([2, 3, 3, 4])) -> 4
len(A) + len(B) - len(A & B) -> 4
sorted({'python', 'graphs', 'sql'} - {'graphs', 'rust'}) -> ['python', 'sql']
len({'python', 'graphs', 'sql'} | {'graphs', 'rust'}) -> 4`,
  subsets: `sum(1 for _ in product([0, 1], repeat=3)) -> 8
format(0, '03b') -> '000'
format(2**3 - 1, '03b') -> '111'
sum(1 for s in product([0, 1], repeat=5) if s[0] == 1) -> 16
2**4 -> 16
sum(1 for _ in product([0, 1], repeat=5)) -> 32
str(Fraction(16, 32)) -> '1/2'`,
  logic: `5 ^ 3 ^ 5 -> 3
5 ^ 5 -> 0
0 ^ 3 -> 3
[a and b for a, b in product([False, True], repeat=2)] -> [False, False, False, True]
[a != b for a, b in product([False, True], repeat=2)] -> [False, True, True, False]`,
  "floor-ceiling": `math.ceil(10 / 3) -> 4
10 // 3 -> 3
(0 + (7 - 1)) // 2 -> 3
7 - 1 -> 6
(17 + 5 - 1) // 5 -> 4
17 + 5 - 1 -> 21
21 // 5 -> 4
17 / 5 -> 3.4
math.ceil(17 / 5) -> 4
min(k for k in range(1, 20) if 5 * k >= 17) -> 4`,
  summations: `n = 100
sum(i for i in range(1, n + 1)) -> 5050
f"{n * (n + 1) // 2:,}" -> '5,050'
sum(1 for i in range(1, 6) for _ in range(i)) -> 15
f"{2**10:,}" -> '1,024'
sum(2**k for k in range(10)) -> 1023
f"{sum(2**k for k in range(10)):,}" -> '1,023'
max(2**k for k in range(10)) -> 512
sum(2**k for k in range(10)) < 2 * 1024 -> True
sum(range(1, 20 + 1)) -> 210
20 * 21 // 2 -> 210
sum(1 for _ in combinations(range(10), 2)) -> 45
10 * 9 // 2 -> 45
sum(range(1, 9 + 1)) -> 45
sum([9, 8, 7, 6, 5, 4, 3, 2, 1]) -> 45
sum([1, 2, 3]) -> 6`,
  logarithms: `f"{2**20:,}" -> '1,048,576'
min(k for k in range(64) if 2**k >= 1000000) -> 20
math.floor(math.log2(1000)) -> 9
round(math.log2(1000)) -> 10
f"{1000:,}" -> '1,000'
[64 >> k for k in range(1, 7)] -> [32, 16, 8, 4, 2, 1]
min(k for k in range(20) if 1000 >> k == 1) -> 9
min(k for k in range(20) if 64 >> k == 1) -> 6
math.log2(64) -> 6.0
2**9 -> 512
2**10 -> 1024
f"{2**10:,}" -> '1,024'
2**9 <= 1000 < 2**10 -> True
math.floor(math.log2(1000)) -> 9`,
  "big-o": `sum(1 for _ in combinations(range(1000), 2)) / 1000**2 -> 0.4995
(3 * 10**6 + 100 * 10**3 + 7) / 10**9 < 1 -> True
(3 * 10**6 + 100 * 10**3 + 7) / (10**3)**2 -> 3.100007`,
  recurrences: `T = lambda n: n if n <= 1 else 2 * T(n // 2) + n
T(2**10) / (2**10 * math.log2(2**10)) -> 1.1
S = lambda n: n if n <= 1 else S(n // 2) + n
S(2**20) < 2 * 2**20 -> True
S(4) -> 7`,
  "master-theorem": `math.log(2, 2) -> 1.0
round(math.log2(3), 3) -> 1.585
math.log2(4) -> 2.0
T = lambda n: 1 if n <= 1 else 4 * T(n // 2) + n
T(2**10) / (2**10)**2 -> 1.9990234375`,
  "amortized-analysis": `cap = 1
size = 0
copies = 0
history = []
for _ in range(16):
    if size == cap:
        copies += size
        history.append(size)
        cap *= 2
    size += 1
history -> [1, 2, 4, 8]
copies -> 15
16 + copies -> 31
(16 + copies) / 16 < 2 -> True`,
  induction: `all(sum(range(1, n + 1)) == n * (n + 1) // 2 for n in range(1, 200)) -> True
1 * (1 + 1) // 2 -> 1
all(n * (n + 1) // 2 + (n + 1) == (n + 1) * (n + 2) // 2 for n in range(1, 200)) -> True`,
  counting: `sum(1 for _ in permutations('abc')) -> 6
math.factorial(3) -> 6
sum(1 for _ in combinations(range(5), 2)) -> 10
math.comb(5, 2) -> 10
sum(1 for _ in permutations(range(5), 2)) -> 20
5 * 4 -> 20
sum(1 for _ in combinations(range(6), 4)) -> 15
sum(1 for _ in permutations(range(6), 4)) -> 360
6 * 5 * 4 * 3 -> 360
len(set(permutations('RRDD'))) -> 6
math.comb(4, 2) -> 6
3 - 1 -> 2`,
  pigeonhole: `sum(1 for _ in permutations(range(12), 13)) -> 0
sum(1 for _ in permutations(range(26), 27)) -> 0
n = 4
all(len(set(t)) < len(t) for t in product(range(1, n + 1), repeat=n + 1)) -> True
all(max(t.count(a) for a in range(4)) >= 2 for t in product(range(4), repeat=5)) -> True
len(set('0123456789')) -> 10
sum(1 for _ in permutations(range(10), 11)) -> 0`,
  "expected-value": `E = 1 * Fraction(80, 100) + 10 * Fraction(15, 100) + 100 * Fraction(5, 100)
float(E) -> 7.3
1 * 0.8 -> 0.8
10 * 0.15 -> 1.5
100 * 0.05 -> 5.0
1 / 0.01 -> 100.0
1 / Fraction(2, 100) -> 50
1 / 0.02 -> 50.0
sum(k * Fraction(5, 6)**(k - 1) * Fraction(1, 6) for k in range(1, 400)) > Fraction(599, 100) -> True
1 / Fraction(1, 6) -> 6`,
  "independent-events": `str(Fraction(sum(1 for a, b in product('HT', repeat=2) if a == b == 'H'), 4)) -> '1/4'
str(Fraction(1, 2) * Fraction(1, 2)) -> '1/4'
round(0.99**3, 3) -> 0.970
round(1 - 0.99**3, 3) -> 0.030
sum(1 for _ in range(3)) -> 3
Fraction(99, 100)**3 > Fraction(97, 100) -> True
0.05 * 0.05 -> 0.0025
float(Fraction(5, 100) * Fraction(5, 100)) -> 0.0025
deck = [r for r in range(13) for _ in range(4)]
len(deck) -> 52
str(Fraction(sum(1 for a, b in permutations(range(52), 2) if deck[a] == 0 and deck[b] == 0), 52 * 51)) -> '1/221'
str(Fraction(4, 52) * Fraction(3, 51)) -> '1/221'`,
  "markov-chains": `P = {'S': {'S': 0.8, 'R': 0.2}, 'R': {'S': 0.4, 'R': 0.6}}
round(1 - 80 / 100, 10) -> 0.2
round(1 - 60 / 100, 10) -> 0.4
round(P['S']['S'] * P['S']['S'], 10) -> 0.64
round(P['S']['R'] * P['R']['S'], 10) -> 0.08
round(sum(P['S'][m] * P[m]['S'] for m in 'SR'), 10) -> 0.72
70 / 100 + 30 / 100 -> 1.0`,
  "modular-arithmetic": `17 % 5 -> 2
(8 + 9) % 12 -> 5
f"{10**9 + 7:,}" -> '1,000,000,007'
11 % 4 -> 3
list(range(4))[0] -> 0
123456 % 10 -> 6
654321 % 10 -> 1
(123456 * 654321) % 10 -> 6
(6 * 1) % 10 -> 6`,
  gcd: `48 % 18 -> 12
18 % 12 -> 6
12 % 6 -> 0
math.gcd(48, 18) -> 6
(48 % 6, 18 % 6) -> (0, 0)
str(Fraction(48, 18)) -> '8/3'
min(t for t in range(1, 1000) if t % 12 == 0 and t % 18 == 0) -> 36
math.lcm(12, 18) -> 36
math.gcd(12, 18) -> 6
12 * 18 // 6 -> 36
84 % 36 -> 12
36 % 12 -> 0
math.gcd(84, 36) -> 12`,
  primes: `is_prime = lambda n: n > 1 and all(n % d for d in range(2, n))
is_prime(97) -> True
[d for d in [2, 3, 5, 7] if 97 % d == 0] -> []
10**2 -> 100
10**2 > 97 -> True
[p for p in range(2, 10) if is_prime(p)] -> [2, 3, 5, 7]
[n for n in range(2, 30 + 1) if all(n % p or n == p for p in [2, 3, 5])] -> [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
[n for n in range(2, 30 + 1) if is_prime(n)] -> [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
[k for k in range(2, 7) if 7 % k == 0] -> []
[k for k in range(2, 12) if 12 % k == 0] -> [2, 3, 4, 6]
math.isqrt(221) -> 14
round(math.sqrt(221), 1) -> 14.9
min(d for d in range(2, 221) if 221 % d == 0) -> 13
13 * 17 -> 221`,
  bits: `bin(13)[2:] -> '1101'
13 & 1 -> 1
13 & 12 -> 12
bin(13 & (13 - 1))[2:] -> '1100'
1 << 3 -> 8
bin(1 << 3).count('1') -> 1
format((1 << 1) | (1 << 3), '04b') -> '1010'
format((1 << 0) | (1 << 1) | (1 << 3), '04b') -> '1011'
format(1 << 2, '04b') -> '0100'
format(0b1011 | 0b0100, '04b') -> '1111'
[x for x in range(1, 300) if x & (x - 1) == 0] -> [1, 2, 4, 8, 16, 32, 64, 128, 256]`,
  graphs: `flights = {'Boston': ['Chicago', 'Denver', 'Miami']}
len(flights['Boston']) -> 3
area = {1: [2, 3, 5]}
len(area[1]) -> 3
(10 * 3) // 2 -> 15
10 * 3 -> 30`,
  "graph-representation": `edges = [(1, 2), (2, 3), (3, 4), (1, 4)]
adj = {v: [] for v in range(1, 5)}
for a, b in edges:
    adj[a].append(b)
    adj[b].append(a)
adj -> {1: [2, 4], 2: [1, 3], 3: [2, 4], 4: [3, 1]}
M = [[0] * 4 for _ in range(4)]
for a, b in edges:
    M[a - 1][b - 1] = M[b - 1][a - 1] = 1
(len(M), len(M[0])) -> (4, 4)
M[1 - 1][3 - 1] -> 0
V = 10000
E = 20000
f"{V:,}" -> '10,000'
f"{2 * E:,}" -> '40,000'
f"{V * V:,}" -> '100,000,000'`,
  trees: `sum(2**d for d in range(3 + 1)) -> 15
[2**d for d in range(3 + 1)] -> [1, 2, 4, 8]
math.ceil(math.log2(1000000 + 1)) - 1 -> 19
round(math.log2(1000000)) -> 20
f"{1000000:,}" -> '1,000,000'
f"{1000000 - 1:,}" -> '999,999'
15 - 1 -> 14
min(h for h in range(20) if 2**(h + 1) - 1 >= 100) -> 6
2**(5 + 1) - 1 -> 63
2**(6 + 1) - 1 -> 127`,
  matrices: `dirs = [(0, 1), (1, 0), (0, -1), (-1, 0)]
(2 + dirs[1][0], 3 + dirs[1][1]) -> (3, 3)
pos = (2, 3)
for _ in range(4):
    pos = (pos[0] + 1, pos[1] + 0)
pos -> (6, 3)
mul = lambda A, B: [[sum(A[i][k] * B[k][j] for k in range(2)) for j in range(2)] for i in range(2)]
Q = [[1, 1], [1, 0]]
mul(mul(Q, Q), mul(Q, Q)) -> [[5, 3], [3, 2]]
n = 4
G = [[(r, c) for c in range(n)] for r in range(n)]
R = [list(row) for row in zip(*G[::-1])]
all(R[c][n - 1 - r] == (r, c) for r in range(n) for c in range(n)) -> True`,
};

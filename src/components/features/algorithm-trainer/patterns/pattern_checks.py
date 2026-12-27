CHECKS = {}


def check(*keys):
    def register(fn):
        for key in keys:
            CHECKS[key] = fn
        return fn

    return register


import itertools
import math
import random

rng = random.Random(7)


def lists(count=60, size=12, low=-20, high=20):
    yield []
    yield [5]
    yield [3, 3, 3]
    yield list(range(10))
    yield list(range(10, 0, -1))
    for _ in range(count):
        yield [rng.randint(low, high) for _ in range(rng.randint(1, size))]


def sorted_lists(count=60, unique=True):
    for arr in lists(count, low=-30, high=30):
        yield sorted(set(arr)) if unique else sorted(arr)


def is_prime(n):
    return n >= 2 and all(n % d for d in range(2, int(n**0.5) + 1))


def primes_upto(n):
    return [p for p in range(2, n + 1) if is_prime(p)]


def all_matches(text, pattern):
    return [i for i in range(len(text) - len(pattern) + 1) if text[i : i + len(pattern)] == pattern]


def random_text(alphabet="ab", size=12):
    return "".join(rng.choice(alphabet) for _ in range(rng.randint(1, size)))


def brute_shortest(graph, source):
    nodes = set(graph) | {v for u in graph for v in graph[u]}
    dist = {v: math.inf for v in nodes}
    dist[source] = 0
    for _ in range(len(nodes)):
        for u in graph:
            for v, w in graph[u].items():
                if dist[u] + w < dist[v]:
                    dist[v] = dist[u] + w
    return dist


def random_weighted_graph(n, p=0.4, low=1, high=9, undirected=False):
    graph = {i: {} for i in range(n)}
    for u in range(n):
        for v in range(n):
            if u != v and rng.random() < p and (not undirected or u < v):
                w = rng.randint(low, high)
                graph[u][v] = w
                if undirected:
                    graph[v][u] = w
    return graph


def reachable(adj, start):
    seen, stack = {start}, [start]
    while stack:
        for v in adj.get(stack.pop(), []):
            if v not in seen:
                seen.add(v)
                stack.append(v)
    return seen


def brute_sccs(adj):
    nodes = set(adj) | {v for u in adj for v in adj[u]}
    reach = {v: reachable(adj, v) for v in nodes}
    return {frozenset(u for u in nodes if u in reach[v] and v in reach[u]) for v in nodes}


def components(adj, nodes):
    seen, count = set(), 0
    for s in nodes:
        if s in seen:
            continue
        count += 1
        seen |= reachable(adj, s)
    return count


def brute_articulation(adj):
    nodes = list(adj)
    base = components(adj, nodes)
    out = set()
    for x in nodes:
        rest = {u: [v for v in vs if v != x] for u, vs in adj.items() if u != x}
        if components(rest, list(rest)) > base:
            out.add(x)
    return out


def brute_bridges(adj):
    nodes = list(adj)
    base = components(adj, nodes)
    out = set()
    for u in adj:
        for v in adj[u]:
            if u < v:
                rest = {a: [b for b in bs if {a, b} != {u, v}] for a, bs in adj.items()}
                if components(rest, nodes) > base:
                    out.add(frozenset((u, v)))
    return out


def random_undirected(n, p=0.35):
    adj = {i: [] for i in range(n)}
    for u in range(n):
        for v in range(u + 1, n):
            if rng.random() < p:
                adj[u].append(v)
                adj[v].append(u)
    return adj


def max_flow_reference(n, edges, s, t):
    cap = [[0] * n for _ in range(n)]
    for u, v, c in edges:
        cap[u][v] += c
    flow = 0
    while True:
        parent = [-1] * n
        parent[s] = s
        queue = [s]
        for u in queue:
            for v in range(n):
                if parent[v] == -1 and cap[u][v] > 0:
                    parent[v] = u
                    queue.append(v)
        if parent[t] == -1:
            return flow
        push, v = math.inf, t
        while v != s:
            push, v = min(push, cap[parent[v]][v]), parent[v]
        v = t
        while v != s:
            cap[parent[v]][v] -= push
            cap[v][parent[v]] += push
            v = parent[v]
        flow += push


def random_flow_edges(n, count):
    return [(rng.randrange(n), rng.randrange(n), rng.randint(1, 9)) for _ in range(count)]


def tsp_reference(dist):
    n = len(dist)
    if n <= 1:
        return 0
    best = math.inf
    for perm in itertools.permutations(range(1, n)):
        route = (0,) + perm + (0,)
        best = min(best, sum(dist[a][b] for a, b in zip(route, route[1:])))
    return best


def random_matrix(rows, cols, low=0, high=9):
    return [[rng.randint(low, high) for _ in range(cols)] for _ in range(rows)]


def spiral_reference(m):
    out = []
    m = [row[:] for row in m]
    while m:
        out += m.pop(0)
        m = [list(r) for r in zip(*m)][::-1]
    return out


def sorting_check(name, stable=False):
    def run(ns):
        sort = ns[name]
        for arr in lists():
            copy = list(arr)
            result = sort(copy)
            assert (copy if result is None else result) == sorted(arr), arr

    return run


class Tree:
    @staticmethod
    def build(ns, values, cls="TreeNode"):
        Node = ns[cls]
        nodes = [None if v is None else Node(v) for v in values]
        kids = iter(nodes[1:])
        for node in nodes:
            if node is None:
                continue
            node.left = next(kids, None)
            node.right = next(kids, None)
        return nodes[0] if nodes else None


def linked(ns, values, cls="ListNode"):
    Node = ns[cls]
    head = None
    for v in reversed(values):
        node = Node(v)
        node.next = head
        head = node
    return head


@check("Bubble Sort")
def _(ns):
    sorting_check("bubble_sort")(ns)


@check("Insertion Sort")
def _(ns):
    sorting_check("insertion_sort")(ns)


@check("Selection Sort")
def _(ns):
    sorting_check("selection_sort")(ns)


@check("Shell Sort")
def _(ns):
    sorting_check("shell_sort")(ns)


@check("Heap Sort")
def _(ns):
    sorting_check("heap_sort")(ns)


@check("Quick Sort")
def _(ns):
    sorting_check("quick_sort_wrapper")(ns)


@check("Merge Sort")
def _(ns):
    sorting_check("merge_sort_wrapper")(ns)


@check("Divide and Conquer")
def _(ns):
    sorting_check("merge_sort")(ns)


@check("Stack Sort")
def _(ns):
    sorting_check("stack_sort")(ns)


@check("Radix Sort")
def _(ns):
    for arr in lists(low=0, high=999):
        if arr:
            result = ns["radix_sort"](list(arr))
            assert (result if result is not None else arr) == sorted(arr), arr


@check("Counting Sort")
def _(ns):
    for arr in lists():
        if arr:
            assert ns["counting_sort"](list(arr)) == sorted(arr), arr


@check("Bucket Sort")
def _(ns):
    for arr in lists():
        if arr:
            floats = [x / 7 for x in arr]
            assert ns["bucket_sort"](list(floats)) == sorted(floats), floats


@check("Binary Search")
def _(ns):
    for arr in sorted_lists():
        for target in range(-32, 33):
            got = ns["binary_search"](arr, target)
            assert got == (arr.index(target) if target in arr else -1), (arr, target, got)


@check("Linear Search")
def _(ns):
    for arr in lists():
        for target in range(-21, 22):
            got = ns["linear_search"](arr, target)
            assert got == (arr.index(target) if target in arr else -1), (arr, target)


def search_check(name, unique=True):
    def run(ns):
        for arr in sorted_lists(unique=unique):
            if not arr:
                continue
            for target in range(-32, 33):
                got = ns[name](arr, target)
                if target in arr:
                    assert got != -1 and arr[got] == target, (arr, target, got)
                else:
                    assert got == -1, (arr, target, got)

    return run


@check("Jump Search")
def _(ns):
    search_check("jump_search")(ns)


@check("Exponential Search")
def _(ns):
    search_check("exponential_search")(ns)


@check("Interpolation Search")
def _(ns):
    search_check("interpolation_search", unique=False)(ns)


@check("Fibonacci Search")
def _(ns):
    search_check("fibonacci_search")(ns)


@check("Ternary Search")
def _(ns):
    search_check("ternary_search")(ns)
    peak = ns["find_maximum"](lambda x: -(x - 3) ** 2 + 5, -10, 10)
    assert abs(peak - 3) < 1e-3, peak


@check("Binary Search on Answer")
def _(ns):
    find = ns["binary_search_answer"]
    assert find(1, 16, lambda x: x * x >= 16) == 4
    for threshold in range(1, 60):
        assert find(0, 100, lambda x: x >= threshold) == threshold, threshold


@check("Quickselect")
def _(ns):
    for arr in lists():
        for k in range(1, len(arr) + 1):
            assert ns["quickselect"](list(arr), k) == sorted(arr)[k - 1], (arr, k)


@check("Kadane's Algorithm")
def _(ns):
    for arr in lists():
        if not arr:
            continue
        best = max(sum(arr[i:j]) for i in range(len(arr)) for j in range(i + 1, len(arr) + 1))
        total, sub = ns["kadanes_algorithm"](arr)
        assert total == best and sum(sub) == best, (arr, total, sub)
        assert ns["kadanes_algorithm_simple"](arr) == best


@check("Prefix Sums")
def _(ns):
    for arr in lists():
        prefix = ns["prefix_sums"](arr)
        sums = [sum(arr[:i]) for i in range(len(arr) + 1)]
        assert prefix in (sums, sums[1:]), (arr, prefix)


@check("Sliding Window")
def _(ns):
    for arr in lists():
        for k in range(1, len(arr) + 1):
            best = max(sum(arr[i : i + k]) for i in range(len(arr) - k + 1))
            assert ns["sliding_window"](arr, k) == best, (arr, k)


def two_sum_check(name):
    def run(ns):
        for arr in lists(size=8, low=-5, high=5):
            for target in range(-10, 11):
                got = ns[name](list(arr), target)
                exists = any(arr[i] + arr[j] == target for i in range(len(arr)) for j in range(i + 1, len(arr)))
                if exists:
                    i, j = got
                    assert i != j and arr[i] + arr[j] == target, (arr, target, got)
                else:
                    assert not got or got == [-1, -1], (arr, target, got)

    return run


@check("Two Sum")
def _(ns):
    two_sum_check("two_sum")(ns)


@check("Two Sum Dictionary")
def _(ns):
    two_sum_check("two_sum_dict")(ns)


@check("Two Sum Two Pointers")
def _(ns):
    two_sum_check("two_sum_two_pointers")(ns)


@check("Two Pointers")
def _(ns):
    for arr in sorted_lists(unique=False):
        result = ns["two_pointers_same_direction"](list(arr))
        assert result == len(set(arr)), (arr, result)
        for target in range(-10, 11):
            got = ns["two_pointers_opposite"](arr, target)
            exists = any(arr[i] + arr[j] == target for i in range(len(arr)) for j in range(i + 1, len(arr)))
            if exists:
                i, j = got
                assert i != j and arr[i] + arr[j] == target, (arr, target, got)


@check("Bit Manipulation")
def _(ns):
    bm = ns["BitManipulation"]
    for num in range(0, 300, 7):
        for i in range(10):
            assert bm.get_bit(num, i) in ((num >> i) & 1, bool((num >> i) & 1))
            assert bm.set_bit(num, i) == num | (1 << i)
            assert bm.clear_bit(num, i) == num & ~(1 << i)
            assert bm.toggle_bit(num, i) == num ^ (1 << i)
        assert bm.count_set_bits(num) == bin(num).count("1")


@check("Grid Traversal")
def _(ns):
    for rows, cols in [(1, 1), (1, 4), (4, 1), (3, 3), (3, 5), (5, 2)]:
        grid = random_matrix(rows, cols)
        assert ns["spiral_traversal"](grid) == spiral_reference(grid), grid
        diag = ns["diagonal_traversal"](grid)
        zig = ns["zigzag_traversal"](grid)
        flat = sorted(x for row in grid for x in row)
        assert sorted(diag) == flat and sorted(zig) == flat


@check("Matrix Spiral Traversal")
def _(ns):
    for rows, cols in [(1, 1), (1, 4), (4, 1), (3, 3), (3, 5), (5, 2), (4, 4)]:
        grid = random_matrix(rows, cols)
        assert ns["spiral_traversal"](grid) == spiral_reference(grid), grid


@check("Matrix Spiral Recursive")
def _(ns):
    for rows, cols in [(1, 1), (1, 4), (4, 1), (3, 3), (3, 5), (5, 2), (4, 4)]:
        grid = random_matrix(rows, cols)
        got = ns["spiral_traversal"](grid, 0, rows - 1, 0, cols - 1)
        assert got == spiral_reference(grid), (grid, got)


@check("Matrix Traversal")
def _(ns):
    grid = [[1, 2, 3], [4, 5, 6]]
    assert ns["matrix_traversal"](grid) == [1, 2, 3, 4, 5, 6]
    assert ns["matrix_traversal_columnwise"](grid) == [1, 4, 2, 5, 3, 6]


@check("Matrix Traversal Recursive")
def _(ns):
    grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
    seen = [[False] * 3 for _ in range(3)]
    got = ns["traverse_matrix"](grid, 0, 0, seen)
    assert all(all(row) for row in seen)
    if got is not None:
        assert sorted(got) == list(range(1, 10))


@check("Matrix Operations")
def _(ns):
    a, b = [[1, 2], [3, 4]], [[5, 6], [7, 8]]
    assert ns["add_matrices"](a, b) == [[6, 8], [10, 12]]
    assert ns["multiply_matrices"](a, b) == [[19, 22], [43, 50]]
    assert ns["transpose"]([[1, 2, 3], [4, 5, 6]]) == [[1, 4], [2, 5], [3, 6]]


@check("Matrix Exponentiation")
def _(ns):
    fib = [[1, 1], [1, 0]]
    a, b = 0, 1
    for p in range(1, 30):
        a, b = b, a + b
        assert ns["matrix_exponentiation"](fib, p)[0][1] == a, p


@check("Matrix Chain Multiplication")
def _(ns):
    def best(p):
        n = len(p) - 1
        cost = [[0] * n for _ in range(n)]
        for length in range(2, n + 1):
            for i in range(n - length + 1):
                j = i + length - 1
                cost[i][j] = min(cost[i][k] + cost[k + 1][j] + p[i] * p[k + 1] * p[j + 1] for k in range(i, j))
        return cost[0][n - 1]

    for _ in range(30):
        p = [rng.randint(1, 30) for _ in range(rng.randint(3, 7))]
        result = ns["matrix_chain_order"](p)
        table = result[0] if isinstance(result, tuple) else result
        value = table if isinstance(table, int) else table[0][len(p) - 2]
        assert value == best(p), (p, value)


@check("Backtracking")
def _(ns):
    solutions = ns["solve_n_queens"](6)
    assert len(solutions) == 4
    for cols in solutions:
        assert len(set(cols)) == 6
        assert len({r + c for r, c in enumerate(cols)}) == 6
        assert len({r - c for r, c in enumerate(cols)}) == 6
    assert len(ns["solve_n_queens"](8)) == 92
    subsets = ns["subsets"]([1, 2, 3])
    assert sorted(map(sorted, subsets)) == sorted(map(sorted, [[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]]))


@check("Recursion")
def _(ns):
    for n in range(0, 15):
        assert ns["factorial"](n) == math.factorial(n)


@check("Coin Change")
def _(ns):
    def best(coins, amount):
        dp = [0] + [math.inf] * amount
        for a in range(1, amount + 1):
            for c in coins:
                if c <= a:
                    dp[a] = min(dp[a], dp[a - c] + 1)
        return dp[amount] if dp[amount] != math.inf else -1

    for _ in range(80):
        coins = rng.sample(range(1, 15), rng.randint(1, 4))
        amount = rng.randint(0, 40)
        assert ns["coin_change"](coins, amount) == best(coins, amount), (coins, amount)


@check("Dynamic Programming Iterative")
def _(ns):
    a, b = 1, 1
    for n in range(1, 30):
        a, b = b, a + b
        assert ns["climb_stairs"](n) == a == ns["climb_stairs_optimized"](n), n


def fibonacci_check(name):
    def run(ns):
        a, b = 0, 1
        for n in range(0, 40):
            assert ns[name](n) == a, n
            a, b = b, a + b

    return run


@check("Fibonacci")
def _(ns):
    fibonacci_check("fibonacci_dp")(ns)


@check("Memoization")
def _(ns):
    fibonacci_check("fibonacci")(ns)


@check("Edit Distance")
def _(ns):
    def brute(a, b):
        if not a or not b:
            return len(a) + len(b)
        if a[0] == b[0]:
            return brute(a[1:], b[1:])
        return 1 + min(brute(a[1:], b), brute(a, b[1:]), brute(a[1:], b[1:]))

    for _ in range(60):
        a, b = random_text("abc", 6), random_text("abc", 6)
        assert ns["edit_distance"](a, b) == brute(a, b), (a, b)


@check("Digit DP")
def _(ns):
    count = ns["count_numbers_without_consecutive_ones"]
    for n in list(range(0, 300)) + [1000, 1111, 12345]:
        expected = sum(1 for x in range(n + 1) if "11" not in str(x))
        assert count(n) == expected, n


@check("Probability DP")
def _(ns):
    for n in range(0, 10):
        for k in range(0, n + 1):
            expected = sum(math.comb(n, h) for h in range(k, n + 1)) / 2**n
            assert abs(ns["probability_at_least_k_heads"](n, k) - expected) < 1e-9, (n, k)


@check("Palindrome Partitioning")
def _(ns):
    def brute(s):
        if s == s[::-1]:
            return 0
        return min(1 + brute(s[i:]) for i in range(1, len(s)) if s[:i] == s[:i][::-1])

    for _ in range(80):
        s = random_text("ab", 9)
        assert ns["palindrome_partitioning"](s) == brute(s), s


@check("State Compression DP")
def _(ns):
    for n in range(1, 7):
        cost = random_matrix(n, n, 1, 20)
        best = min(sum(cost[w][p[w]] for w in range(n)) for p in itertools.permutations(range(n)))
        assert ns["min_cost_assignment"](cost) == best, cost


@check("Bitwise DP")
def _(ns):
    for n in range(1, 7):
        dist = random_matrix(n, n, 1, 20)
        for i in range(n):
            dist[i][i] = 0
        assert ns["tsp_bitwise_dp"](n, dist) == tsp_reference(dist), dist


@check("Tree (Dynamic Programming)")
def _(ns):
    root = Tree.build(ns, [1, 2, 3, 4, 5])
    assert ns["max_path_sum"](root) == 11
    root = Tree.build(ns, [-10, 9, 20, None, None, 15, 7])
    assert ns["max_path_sum"](root) == 42
    assert ns["max_path_sum"](Tree.build(ns, [-3])) == -3


@check("Greedy", "Activity Selection")
def _(ns):
    for _ in range(80):
        acts = []
        for _ in range(rng.randint(1, 7)):
            s = rng.randint(0, 20)
            acts.append((s, s + rng.randint(1, 6)))
        best = 0
        for r in range(len(acts) + 1):
            for combo in itertools.combinations(sorted(acts, key=lambda a: a[1]), r):
                if all(a[1] <= b[0] for a, b in zip(combo, combo[1:])):
                    best = max(best, r)
        chosen = ns["activity_selection"](list(acts))
        assert len(chosen) == best, (acts, chosen)


@check("Interval Scheduling")
def _(ns):
    for _ in range(80):
        jobs = []
        for _ in range(rng.randint(0, 7)):
            start = rng.randint(0, 15)
            jobs.append((start, start + rng.randint(1, 6), rng.randint(1, 9)))
        best = 0
        for r in range(len(jobs) + 1):
            for combo in itertools.combinations(sorted(jobs, key=lambda j: j[1]), r):
                if all(a[1] <= b[0] for a, b in zip(combo, combo[1:])):
                    best = max(best, sum(j[2] for j in combo))
        total, chosen = ns["weighted_interval_scheduling"](list(jobs))
        chosen = sorted(chosen, key=lambda j: j[1])
        assert total == best == sum(j[2] for j in chosen), (jobs, total, chosen)
        assert all(a[1] <= b[0] for a, b in zip(chosen, chosen[1:])), chosen


@check("Fractional Knapsack")
def _(ns):
    assert abs(ns["fractional_knapsack"]([60, 100, 120], [10, 20, 30], 50) - 240) < 1e-9
    assert abs(ns["fractional_knapsack"]([10], [5], 2) - 4) < 1e-9


@check("Job Scheduling")
def _(ns):
    for _ in range(80):
        jobs = [(rng.randint(1, 4), rng.randint(1, 50)) for _ in range(rng.randint(1, 6))]
        best = 0
        for r in range(len(jobs) + 1):
            for combo in itertools.combinations(jobs, r):
                ordered = sorted(combo)
                if all(d >= i + 1 for i, (d, _) in enumerate(ordered)):
                    best = max(best, sum(p for _, p in combo))
        result = ns["job_scheduling"](list(jobs))
        total = result[0] if isinstance(result, tuple) else result
        assert total == best, (jobs, result)


@check("Huffman Coding")
def _(ns):
    for _ in range(40):
        letters = "abcdefg"[: rng.randint(2, 7)]
        freq = {c: rng.randint(1, 9) for c in letters}
        codes = ns["assign_codes"](ns["build_huffman_tree"](freq))
        assert set(codes) == set(freq)
        words = list(codes.values())
        assert not any(a != b and b.startswith(a) for a in words for b in words), codes
        heap = sorted(freq.values())
        optimal = 0
        while len(heap) > 1:
            a, b = heap.pop(0), heap.pop(0)
            optimal += a + b
            heap = sorted(heap + [a + b])
        assert sum(freq[c] * len(codes[c]) for c in freq) == optimal, freq


@check("Karatsuba Multiplication")
def _(ns):
    for _ in range(100):
        x, y = rng.randint(0, 10**12), rng.randint(0, 10**12)
        assert ns["karatsuba"](x, y) == x * y


@check("Knuth-Morris-Pratt")
def _(ns):
    for _ in range(200):
        text, pattern = random_text("ab", 14), random_text("ab", 3)
        found = all_matches(text, pattern)
        got = ns["kmp_search"](text, pattern)
        assert got in (found, found[0] if found else -1), (text, pattern, got)


@check("Rabin-Karp")
def _(ns):
    for _ in range(200):
        text, pattern = random_text("ab", 14), random_text("ab", 4)
        found = all_matches(text, pattern)
        got = ns["rabin_karp"](text, pattern)
        assert got in (found, found[0] if found else -1), (text, pattern, got)


@check("Z Algorithm")
def _(ns):
    for _ in range(200):
        text, pattern = random_text("ab", 14), random_text("ab", 3)
        assert ns["z_algorithm"](text, pattern) == all_matches(text, pattern), (text, pattern)


@check("Manacher's Algorithm")
def _(ns):
    for _ in range(200):
        s = random_text("abc", 12)
        longest = max(
            (s[i:j] for i in range(len(s)) for j in range(i + 1, len(s) + 1) if s[i:j] == s[i:j][::-1]),
            key=len,
        )
        found = ns["find_palindromes"](s)
        assert all(p == p[::-1] and p in s for p in found), (s, found)
        assert max(map(len, found)) == len(longest), (s, found)


@check("Suffix Array")
def _(ns):
    for word in ["banana", "mississippi", "a", "abab"] + [random_text("abc", 12) for _ in range(40)]:
        sa = ns["build_suffix_array"](word)
        assert sa == sorted(range(len(word)), key=lambda i: word[i:]), word


@check("Suffix Tree")
def _(ns):
    for word in ["banana", "mississippi", "cbcc", "abcabxabcd"] + [random_text("abc", 12) for _ in range(150)]:
        tree = ns["SuffixTree"](word)
        for i in range(len(word)):
            for j in range(i + 1, len(word) + 1):
                assert tree.contains(word[i:j]), (word, word[i:j])
        assert not tree.contains(word + "z")


@check("String Hashing")
def _(ns):
    word = "abracadabra"
    h = ns["StringHash"](word)
    for l1 in range(len(word)):
        for r1 in range(l1, len(word)):
            for l2 in range(len(word)):
                r2 = l2 + (r1 - l1)
                if r2 < len(word):
                    same = h.get_hash(l1, r1 + 1) == h.get_hash(l2, r2 + 1)
                    assert same == (word[l1 : r1 + 1] == word[l2 : r2 + 1]), (l1, r1, l2, r2)


@check("String Operations")
def _(ns):
    ns["string_operations"]()


@check("Extended Euclidean")
def _(ns):
    for _ in range(100):
        a, b = rng.randint(1, 500), rng.randint(1, 500)
        g, x, y = ns["extended_euclidean"](a, b)
        assert g == math.gcd(a, b) and a * x + b * y == g
    assert ns["modular_inverse"](3, 11) == 4


@check("Chinese Remainder Theorem")
def _(ns):
    for _ in range(60):
        moduli = rng.choice([[3, 5, 7], [4, 9], [5, 7, 11], [2, 3, 5, 7]])
        x = rng.randint(0, math.prod(moduli) - 1)
        got = ns["chinese_remainder_theorem"]([x % m for m in moduli], moduli)
        assert got % math.prod(moduli) == x, (moduli, x, got)


@check("Sieve of Eratosthenes")
def _(ns):
    for n in range(2, 120):
        assert ns["sieve_of_eratosthenes"](n) == primes_upto(n), n
    for low in range(0, 40):
        for high in range(low, 60, 7):
            got = ns["segmented_sieve"](low, high)
            assert got == [p for p in primes_upto(high) if p >= low], (low, high, got)


@check("Sieve of Sundaram")
def _(ns):
    for n in range(2, 120):
        assert ns["sieve_of_sundaram"](n) == primes_upto(n), n


@check("Sieve of Atkin")
def _(ns):
    for n in range(5, 300):
        assert ns["sieve_of_atkin"](n) == primes_upto(n), n


@check("Miller-Rabin Primality Test")
def _(ns):
    for n in range(2, 2000):
        assert ns["miller_rabin_test"](n, 8) == is_prime(n), n
    for carmichael in [561, 1105, 1729, 2465, 2821, 6601, 8911]:
        assert not ns["miller_rabin_test"](carmichael, 8)


@check("Fast Fourier Transform")
def _(ns):
    for _ in range(30):
        p = [rng.randint(0, 9) for _ in range(rng.randint(1, 8))]
        q = [rng.randint(0, 9) for _ in range(rng.randint(1, 8))]
        expected = [0] * (len(p) + len(q) - 1)
        for i, a in enumerate(p):
            for j, b in enumerate(q):
                expected[i + j] += a * b
        got = [round(x) for x in ns["multiply_polynomials"](p, q)][: len(expected)]
        assert got == expected, (p, q, got)
    a = [1, 2, 3, 4]
    spectrum = ns["fft"]([complex(x) for x in a])
    standard = [sum(a[t] * complex(math.cos(-2 * math.pi * k * t / 4), math.sin(-2 * math.pi * k * t / 4)) for t in range(4)) for k in range(4)]
    assert all(abs(x - y) < 1e-9 for x, y in zip(spectrum, standard)), spectrum


def order_respects_bfs(graph, start, order):
    dist = {start: 0}
    queue = [start]
    for u in queue:
        for v in graph.get(u, []):
            if v not in dist:
                dist[v] = dist[u] + 1
                queue.append(v)
    return sorted(order) == sorted(dist) and [dist[v] for v in order] == sorted(dist[v] for v in order)


def random_adjacency(n, p=0.35):
    return {i: [v for v in range(n) if v != i and rng.random() < p] for i in range(n)}


@check("BFS")
def _(ns):
    for _ in range(60):
        graph = random_adjacency(rng.randint(1, 8))
        order = ns["bfs"](graph, 0)
        assert order[0] == 0 and order_respects_bfs(graph, 0, order), (graph, order)


@check("DFS")
def _(ns):
    for _ in range(60):
        graph = random_adjacency(rng.randint(1, 8))
        order = ns["dfs"](graph, 0)
        assert order[0] == 0 and sorted(order) == sorted(reachable(graph, 0)), (graph, order)


@check("Dijkstra's Algorithm")
def _(ns):
    for _ in range(60):
        graph = random_weighted_graph(rng.randint(1, 7))
        got = ns["dijkstra"](graph, 0)
        assert dict(got) == brute_shortest(graph, 0), (graph, got)


@check("Bellman-Ford")
def _(ns):
    for _ in range(60):
        graph = random_weighted_graph(rng.randint(1, 6), low=1, high=9)
        assert dict(ns["bellman_ford"](graph, 0)) == brute_shortest(graph, 0), graph
    assert ns["bellman_ford"]({0: {1: 1}, 1: {0: -3}}, 0) is None


@check("Floyd-Warshall Algorithm")
def _(ns):
    for _ in range(40):
        n = rng.randint(1, 6)
        graph = random_weighted_graph(n)
        dist = ns["floyd_warshall"](graph)
        for u in range(n):
            expected = brute_shortest(graph, u)
            for v in range(n):
                assert dist[u][v] == expected[v], (graph, u, v)


@check("Topological Sort")
def _(ns):
    for _ in range(60):
        n = rng.randint(1, 8)
        graph = {i: [v for v in range(i + 1, n) if rng.random() < 0.4] for i in range(n) if rng.random() < 0.8}
        nodes = set(graph) | {v for vs in graph.values() for v in vs}
        order = ns["topological_sort"](graph)
        pos = {v: i for i, v in enumerate(order)}
        assert sorted(order) == sorted(nodes) and all(pos[u] < pos[v] for u in graph for v in graph[u]), graph
    assert ns["topological_sort"]({0: [1], 1: [2], 2: [0]}) is None


@check("Kahn's Topological Sort")
def _(ns):
    for _ in range(60):
        n = rng.randint(1, 8)
        g = ns["Graph"](n)
        edges = [(u, v) for u in range(n) for v in range(u + 1, n) if rng.random() < 0.4]
        for u, v in edges:
            g.add_edge(u, v)
        order = g.topological_sort()
        pos = {v: i for i, v in enumerate(order)}
        assert sorted(order) == list(range(n)) and all(pos[u] < pos[v] for u, v in edges)
    g = ns["Graph"](2)
    g.add_edge(0, 1)
    g.add_edge(1, 0)
    assert g.topological_sort() is None


@check("Kosaraju's Algorithm")
def _(ns):
    for _ in range(60):
        graph = random_adjacency(rng.randint(1, 7), 0.3)
        got = {frozenset(c) for c in ns["kosaraju"](graph)}
        assert got == brute_sccs(graph), (graph, got)


@check("Strongly Connected Components")
def _(ns):
    for _ in range(60):
        n = rng.randint(1, 8)
        graph = random_adjacency(n, 0.3)
        got = ns["tarjan_scc"]([graph[i] for i in range(n)])
        assert sorted(sum(got, [])) == list(range(n))
        assert {frozenset(c) for c in got} == brute_sccs(graph), (graph, got)


@check("Articulation Points")
def _(ns):
    for _ in range(60):
        graph = random_undirected(rng.randint(1, 8))
        assert set(ns["find_articulation_points"](graph)) == brute_articulation(graph), graph


@check("Bridges")
def _(ns):
    for _ in range(60):
        graph = random_undirected(rng.randint(1, 8))
        got = {frozenset(e) for e in ns["find_bridges"](graph)}
        assert got == brute_bridges(graph), (graph, got)


def mst_weight_reference(graph):
    nodes = list(graph)
    edges = sorted((w, u, v) for u in graph for v, w in graph[u].items() if u < v)
    parent = {v: v for v in nodes}

    def find(x):
        while parent[x] != x:
            x = parent[x]
        return x

    total = 0
    for w, u, v in edges:
        if find(u) != find(v):
            parent[find(u)] = find(v)
            total += w
    return total


def connected_weighted(n):
    while True:
        graph = random_weighted_graph(n, 0.5, undirected=True)
        if components({u: list(vs) for u, vs in graph.items()}, list(graph)) == 1:
            return graph


@check("Kruskal's Algorithm")
def _(ns):
    for _ in range(60):
        graph = connected_weighted(rng.randint(1, 7))
        mst = ns["kruskal"](graph)
        assert len(mst) == len(graph) - 1 and sum(e[2] for e in mst) == mst_weight_reference(graph), graph


@check("Prim's Algorithm")
def _(ns):
    for _ in range(60):
        graph = connected_weighted(rng.randint(1, 7))
        mst = ns["prim"](graph, 0)
        weights = [e[2] if len(e) == 3 else e[0] for e in mst]
        assert len(mst) == len(graph) - 1 and sum(weights) == mst_weight_reference(graph), (graph, mst)


@check("Ford-Fulkerson Algorithm")
def _(ns):
    for _ in range(60):
        n = rng.randint(2, 6)
        edges = random_flow_edges(n, rng.randint(1, 10))
        ff = ns["FordFulkerson"](n)
        for u, v, c in edges:
            if u != v:
                ff.add_edge(u, v, c)
        clean = [e for e in edges if e[0] != e[1]]
        assert ff.find_max_flow(0, n - 1) == max_flow_reference(n, clean, 0, n - 1), edges


@check("Network Flow")
def _(ns):
    for method in ["dinic", "edmonds_karp", "ford_fulkerson"]:
        for _ in range(40):
            n = rng.randint(2, 6)
            edges = [e for e in random_flow_edges(n, rng.randint(1, 10)) if e[0] != e[1]]
            nf = ns["NetworkFlow"](n)
            for u, v, c in edges:
                nf.add_edge(u, v, c)
            assert getattr(nf, method)(0, n - 1) == max_flow_reference(n, edges, 0, n - 1), (method, edges)


def matching_reference(n, m, edges):
    best = 0
    for r in range(min(n, m) + 1):
        for combo in itertools.combinations(edges, r):
            if len({a for a, _ in combo}) == r and len({b for _, b in combo}) == r:
                best = r
    return best


@check("Maximum Bipartite Matching")
def _(ns):
    for _ in range(40):
        n, m = rng.randint(1, 5), rng.randint(1, 5)
        grid = [[1 if rng.random() < 0.4 else 0 for _ in range(m)] for _ in range(n)]
        edges = [(i, j) for i in range(n) for j in range(m) if grid[i][j]]
        assert ns["max_bipartite_matching"](grid, n, m) == matching_reference(n, m, edges), grid


@check("Hopcroft-Karp's Algorithm")
def _(ns):
    for _ in range(40):
        n, m = rng.randint(1, 5), rng.randint(1, 5)
        edges = [(i, j) for i in range(n) for j in range(m) if rng.random() < 0.4]
        hk = ns["HopcroftKarp"](n, m)
        for i, j in edges:
            hk.add_edge(i, j)
        assert hk.find_max_matching() == matching_reference(n, m, edges), edges


@check("Hungarian Algorithm")
def _(ns):
    for _ in range(40):
        n = rng.randint(1, 5)
        cost = random_matrix(n, n, 0, 20)
        best = min(sum(cost[i][p[i]] for i in range(n)) for p in itertools.permutations(range(n)))
        assignment = ns["hungarian_algorithm"]([row[:] for row in cost])
        assert sorted(assignment) == list(range(n)), (cost, assignment)
        assert sum(cost[i][assignment[i]] for i in range(n)) == best, (cost, assignment)


@check("A* Search")
def _(ns):
    graph = ns["Graph"]()
    path = ns["a_star"](0, 5, graph)
    assert path[0] == 0 and path[-1] == 5
    total = sum(graph.cost(a, b) for a, b in zip(path, path[1:]))
    pairs = {(a, b) for a in range(6) for b in graph.neighbors(a)}
    dist = {0: 0}
    for _ in range(6):
        for a, b in pairs:
            if a in dist and dist[a] + graph.cost(a, b) < dist.get(b, math.inf):
                dist[b] = dist[a] + graph.cost(a, b)
    assert abs(total - dist[5]) < 1e-9, (path, total, dist[5])


@check("Graph Representation")
def _(ns):
    m = ns["GraphMatrix"](3)
    m.add_edge(0, 1, 4)
    assert m.has_edge(0, 1) and m.get_weight(0, 1) == 4 and not m.has_edge(0, 2)
    g = ns["GraphList"](3)
    g.add_edge(0, 2)
    assert g.has_edge(0, 2) and 2 in g.get_neighbors(0) and not g.has_edge(0, 1)
    e = ns["GraphEdgeList"](3)
    e.add_edge(0, 1, 5)
    e.add_edge(1, 2, 2)
    e.sort_by_weight()
    assert len(e.get_edges()) == 2


@check("BFS Linked List")
def _(ns):
    assert ns["bfs_linked_list"](linked(ns, [1, 2, 3])) == [1, 2, 3]


@check("DFS Linked List")
def _(ns):
    assert ns["dfs_linked_list"](linked(ns, [1, 2, 3])) == [1, 2, 3]


@check("DFS (Binary Tree)")
def _(ns):
    result = ns["dfs_binary_tree"](Tree.build(ns, [1, 2, 3, 4, 5]))
    values = sorted(map(sorted, result.values())) if isinstance(result, dict) else []
    assert values and all(v == [1, 2, 3, 4, 5] for v in values), result


@check("Floyd Cycle Detection")
def _(ns):
    for n in range(0, 9):
        head = linked(ns, list(range(n)))
        assert not ns["has_cycle"](head) and ns["find_cycle_start"](head) is None
        for target in range(n):
            head = linked(ns, list(range(n)))
            nodes, node = [], head
            while node:
                nodes.append(node)
                node = node.next
            nodes[-1].next = nodes[target]
            assert ns["has_cycle"](head), (n, target)
            assert ns["find_cycle_start"](head) is nodes[target], (n, target)


def walk(head, attr="next", value="data", limit=1000):
    out, node = [], head
    while node is not None and len(out) < limit:
        out.append(getattr(node, value))
        node = getattr(node, attr)
    return out


@check("Binary Search Tree")
def _(ns):
    for _ in range(40):
        bst, ref = ns["BST"](), []
        for _ in range(30):
            v = rng.randint(0, 15)
            if rng.random() < 0.6:
                bst.insert(v)
                ref.append(v)
            elif v in ref:
                bst.delete(v)
                ref.remove(v)
            for q in range(16):
                assert bool(bst.search(q)) == (q in ref), (q, ref)
            if ref:
                assert bst.min() == min(ref) and bst.max() == max(ref)


def avl_height(node):
    if node is None:
        return 0
    left, right = avl_height(node.left), avl_height(node.right)
    assert abs(left - right) <= 1, "unbalanced"
    return 1 + max(left, right)


def tree_values(node):
    return [] if node is None else tree_values(node.left) + [node.key] + tree_values(node.right)


@check("AVL Tree")
def _(ns):
    for _ in range(40):
        tree, ref = ns["AVLTree"](), set()
        for _ in range(40):
            v = rng.randint(0, 25)
            if rng.random() < 0.6:
                tree.insert(v)
                ref.add(v)
            else:
                tree.delete(v)
                ref.discard(v)
            avl_height(tree.root)
            assert tree_values(tree.root) == sorted(ref), (tree_values(tree.root), sorted(ref))
        for q in range(26):
            assert bool(tree.search(q)) == (q in ref)


@check("Red-Black Tree")
def _(ns):
    tree = ns["RedBlackTree"]()
    values = rng.sample(range(500), 200)
    for v in values:
        tree.insert(v)

    def black_height(node):
        if node is tree.NIL:
            return 1
        if node.color == "RED":
            assert node.left.color == "BLACK" and node.right.color == "BLACK"
        left, right = black_height(node.left), black_height(node.right)
        assert left == right
        return left + (node.color == "BLACK")

    assert tree.root.color == "BLACK"
    black_height(tree.root)
    for v in range(500):
        found = tree.search(v)
        assert (found is not tree.NIL and found is not None) == (v in values)


@check("B Tree")
def _(ns):
    for t in (2, 3):
        tree, ref = ns["BTree"](t), []
        for v in rng.sample(range(300), 120):
            tree.insert(v)
            ref.append(v)
        for v in range(300):
            assert (tree.search(v) is not None) == (v in ref), (t, v)


@check("Trie")
def _(ns):
    for _ in range(40):
        trie, ref = ns["Trie"](), set()
        for _ in range(30):
            word = random_text("ab", 4)
            if rng.random() < 0.6:
                trie.insert(word)
                ref.add(word)
            elif word in ref:
                trie.delete(word)
                ref.discard(word)
            for q in ["a", "b", "ab", "ba", "aa", "bb", "aab", "abab", "bbbb"]:
                assert trie.search(q) == (q in ref), (q, ref)


@check("Heap Implementation")
def _(ns):
    heap = ns["MinHeap"]()
    values = [rng.randint(0, 99) for _ in range(60)]
    for v in values:
        heap.insert(v)
    assert heap.peek() == min(values)
    assert [heap.extractMin() for _ in values] == sorted(values)
    assert heap.extractMin() is None


@check("Hash Table")
def _(ns):
    table, ref = ns["HashTable"](8), {}
    for _ in range(300):
        key = rng.randint(0, 30)
        op = rng.random()
        if op < 0.5:
            table.put(key, key * 2)
            ref[key] = key * 2
        elif op < 0.7 and key in ref:
            table.remove(key)
            del ref[key]
        assert table.contains(key) == (key in ref)
        if key in ref:
            assert table.get(key) == ref[key]


@check("Union Find")
def _(ns):
    uf = ns["UnionFind"](12)
    groups = [{i} for i in range(12)]
    for _ in range(15):
        a, b = rng.randrange(12), rng.randrange(12)
        uf.union(a, b)
        ga = next(g for g in groups if a in g)
        gb = next(g for g in groups if b in g)
        if ga is not gb:
            groups.remove(gb)
            ga |= gb
        for x in range(12):
            g = next(g for g in groups if x in g)
            assert uf.get_size(x) == len(g)
            for y in range(12):
                assert uf.are_connected(x, y) == (y in g)


@check("Fenwick Tree")
def _(ns):
    n = 15
    ft, ref = ns["FenwickTree"](n), [0] * (n + 1)
    for _ in range(100):
        i, delta = rng.randint(1, n), rng.randint(-5, 5)
        ft.update(i, delta)
        ref[i] += delta
        l = rng.randint(1, n)
        r = rng.randint(l, n)
        assert ft.query(r) == sum(ref[1 : r + 1])
        assert ft.range_query(l, r) == sum(ref[l : r + 1])


@check("Segment Tree")
def _(ns):
    data = [rng.randint(-9, 9) for _ in range(13)]
    tree = ns["SegmentTree"](list(data))
    for _ in range(100):
        i, v = rng.randrange(13), rng.randint(-9, 9)
        tree.update(i, v)
        data[i] = v
        l = rng.randrange(13)
        r = rng.randint(l, 12)
        assert tree.query(l, r) == sum(data[l : r + 1])


@check("Sparse Table")
def _(ns):
    for arr in lists():
        if not arr:
            continue
        st = ns["sparse_table"](arr)
        for l in range(len(arr)):
            for r in range(l, len(arr)):
                assert ns["query"](st, l, r) == min(arr[l : r + 1])


@check("Monotonic Queue")
def _(ns):
    for arr in lists():
        for k in range(1, len(arr) + 1):
            windows = [arr[i : i + k] for i in range(len(arr) - k + 1)]
            assert ns["sliding_window_maximum"](arr, k) == [max(w) for w in windows]
            assert ns["sliding_window_minimum"](arr, k) == [min(w) for w in windows]


@check("Monotonic Stack")
def _(ns):
    for arr in lists(low=0, high=5):
        nge = [next((arr[j] for j in range(i + 1, len(arr)) if arr[j] > arr[i]), -1) for i in range(len(arr))]
        pse = [next((arr[j] for j in range(i - 1, -1, -1) if arr[j] < arr[i]), -1) for i in range(len(arr))]
        assert ns["next_greater_element"](arr) == nge, arr
        assert ns["previous_smaller_element"](arr) == pse, arr


@check("Inorder Traversal")
def _(ns):
    root = Tree.build(ns, [4, 2, 6, 1, 3, 5, 7])
    assert ns["inorder_traversal"](root) == [1, 2, 3, 4, 5, 6, 7]
    assert ns["inorder_traversal_iterative"](root) == [1, 2, 3, 4, 5, 6, 7]


@check("Zigzag Traversal")
def _(ns):
    root = Tree.build(ns, [3, 9, 20, None, None, 15, 7])
    assert ns["zigzag_traversal"](root) == [[3], [20, 9], [15, 7]]
    root = Tree.build(ns, [1, 2, 3, 4, 5, 6, 7])
    assert ns["zigzag_traversal"](root) == [[1], [3, 2], [4, 5, 6, 7]]


@check("Lowest Common Ancestor")
def _(ns):
    root = Tree.build(ns, [3, 5, 1, 6, 2, 0, 8, None, None, 7, 4])
    nodes = {}

    def index(node):
        if node:
            nodes[node.val] = node
            index(node.left)
            index(node.right)

    index(root)
    lca = ns["lowest_common_ancestor"]
    assert lca(root, nodes[5], nodes[1]).val == 3
    assert lca(root, nodes[5], nodes[4]).val == 5
    assert lca(root, nodes[7], nodes[4]).val == 2
    assert lca(root, nodes[6], nodes[8]).val == 3


@check("Heavy Light Decomposition")
def _(ns):
    for _ in range(30):
        n = rng.randint(1, 12)
        parent = [None] + [rng.randrange(i) for i in range(1, n)]
        tree = [[] for _ in range(n)]
        for v in range(1, n):
            tree[parent[v]].append(v)
            tree[v].append(parent[v])
        values = [rng.randint(-9, 9) for _ in range(n)]
        hld = ns["HeavyLightDecomposition"](tree, values)

        def path(u, v):
            up = []
            while u is not None:
                up.append(u)
                u = parent[u]
            nodes = []
            while v not in up:
                nodes.append(v)
                v = parent[v]
            return up[: up.index(v) + 1] + nodes

        for _ in range(10):
            u, v = rng.randrange(n), rng.randrange(n)
            assert hld.query_path(u, v) == sum(values[x] for x in path(u, v)), (tree, u, v)
            i, val = rng.randrange(n), rng.randint(-9, 9)
            hld.update(i, val)
            values[i] = val


@check("Queue Implementation")
def _(ns):
    q, ref = ns["Queue"](), []
    for _ in range(200):
        if rng.random() < 0.6:
            v = rng.randint(0, 9)
            q.enqueue(v)
            ref.append(v)
        elif ref:
            assert q.dequeue() == ref.pop(0)
        assert q.size() == len(ref) and q.isEmpty() == (not ref)
        if ref:
            assert q.front() == ref[0]


@check("Stack Implementation")
def _(ns):
    s, ref = ns["Stack"](), []
    for _ in range(200):
        if rng.random() < 0.6:
            v = rng.randint(0, 9)
            s.push(v)
            ref.append(v)
        elif ref:
            assert s.pop() == ref.pop()
        assert s.size() == len(ref) and s.isEmpty() == (not ref)
        if ref:
            assert s.peek() == ref[-1]


@check("Linked List")
def _(ns):
    ll, ref = ns["LinkedList"](), []
    for _ in range(200):
        op, v = rng.random(), rng.randint(0, 9)
        if op < 0.3:
            ll.append(v)
            ref.append(v)
        elif op < 0.5:
            ll.prepend(v)
            ref.insert(0, v)
        elif op < 0.7:
            pos = rng.randint(0, len(ref))
            ll.insert(v, pos)
            ref.insert(pos, v)
        elif v in ref:
            ll.delete(v)
            ref.remove(v)
        assert walk(ll.head) == ref, (walk(ll.head), ref)


@check("Circular Linked List")
def _(ns):
    cl, ref = ns["CircularLinkedList"](), []
    for _ in range(200):
        op, v = rng.random(), rng.randint(0, 9)
        if op < 0.4:
            cl.append(v)
            ref.append(v)
        elif op < 0.7:
            cl.prepend(v)
            ref.insert(0, v)
        elif v in ref:
            cl.delete(v)
            ref.remove(v)
        got = walk(cl.head, limit=len(ref))
        assert got == ref, (got, ref)
        if ref:
            last = cl.head
            for _ in range(len(ref) - 1):
                last = last.next
            assert last.next is cl.head


@check("Doubly Linked List")
def _(ns):
    dl, ref = ns["DoublyLinkedList"](), []
    for _ in range(200):
        op, v = rng.random(), rng.randint(0, 9)
        if op < 0.3:
            dl.insert_at_head(v)
            ref.insert(0, v)
        elif op < 0.6:
            dl.insert_at_tail(v)
            ref.append(v)
        elif op < 0.8:
            assert dl.delete_at_head() == (ref.pop(0) if ref else None)
        else:
            assert dl.delete_at_tail() == (ref.pop() if ref else None)
        assert walk(dl.head) == ref and walk(dl.tail, "prev") == ref[::-1]
        assert dl.search(v) == (v in ref)


@check("Fast and Slow Pointers")
def _(ns):
    for n in range(1, 9):
        ll = ns["LinkedList"]()
        for v in range(n):
            ll.append(v)
        assert not ns["has_cycle"](ll.head)
        assert ns["find_middle"](ll.head).data == n // 2
        tail = ll.head
        while tail.next:
            tail = tail.next
        tail.next = ll.head
        assert ns["has_cycle"](ll.head)


@check("Dynamic Programming")
def _(ns):
    def brute(houses):
        best = 0
        for mask in range(1 << len(houses)):
            if mask & (mask >> 1) == 0:
                best = max(best, sum(h for i, h in enumerate(houses) if mask >> i & 1))
        return best

    for houses in lists(low=0, high=20):
        assert ns["rob"](houses) == brute(houses) == ns["rob_top_down"](houses), houses


# Edge cases: each runs after the main check for that pattern.
def raises(error, fn, *args):
    try:
        fn(*args)
    except error:
        return True
    return False


class CountingGraph:
    def __init__(self, edges):
        self.costs = {}
        for a, b, c in edges:
            self.costs.setdefault(a, {})[b] = c
            self.costs.setdefault(b, {})[a] = c
        self.nodes = [{"x": 0, "y": 0} for _ in range(len(self.costs))]
        self.expanded = []

    def neighbors(self, node):
        self.expanded.append(node)
        return list(self.costs[node])

    def cost(self, a, b):
        return self.costs[a][b]


def a_star_expands_once(ns):
    graph = CountingGraph([(0, 2, 10), (0, 1, 1), (1, 2, 1), (2, 3, 20)])
    path = ns["a_star"](0, 3, graph)
    return path == [0, 1, 2, 3] and len(graph.expanded) == len(set(graph.expanded))


def spiral_fills_one_list(ns):
    grid = random_matrix(4, 5)
    result = []
    got = ns["spiral_traversal"](grid, 0, 3, 0, 4, result)
    return got is result and got == spiral_reference(grid)


def manacher_lists_each_center_once(ns):
    for _ in range(100):
        s = random_text("ab", 15)
        p = ns["manacher"](s)
        expected = []
        for i, radius in enumerate(p):
            if radius > 0:
                start = (i - radius) // 2
                if s[start : start + radius] not in expected:
                    expected.append(s[start : start + radius])
        if ns["find_palindromes"](s) != expected:
            return False
    return True


EDGE_CASES = {
    "Matrix Traversal Recursive": lambda ns: ns["traverse_matrix"]([], 0, 0, []) is None,
    "Bridges": lambda ns: ns["find_bridges"]({0: [1, 1], 1: [0, 0]}) == []
    and {frozenset(e) for e in ns["find_bridges"]({-1: [0], 0: [-1, 1], 1: [0]})} == {frozenset((-1, 0)), frozenset((0, 1))},
    "A* Search": a_star_expands_once,
    "Articulation Points": lambda ns: sorted(ns["find_articulation_points"]({-1: [0], 0: [-1, 1], 1: [0]})) == [0],
    "Bellman-Ford": lambda ns: ns["bellman_ford"]({"a": {"b": 1}}, "a") == {"a": 0, "b": 1},
    "Dijkstra's Algorithm": lambda ns: ns["dijkstra"]({"a": {"b": 1}}, "a") == {"a": 0, "b": 1},
    "Kosaraju's Algorithm": lambda ns: sorted(map(sorted, ns["kosaraju"]({1: [2]}))) == [[1], [2]],
    "Kruskal's Algorithm": lambda ns: ns["kruskal"]({"b": {"a": 1}, "a": {}}) == [("a", "b", 1)],
    "Floyd-Warshall Algorithm": lambda ns: ns["floyd_warshall"]({0: {1: 1}, 1: {0: -3}}) is None,
    "Graph Representation": lambda ns: (lambda g: (g.add_edge(0, 3, 0), g.has_edge(0, 3))[-1])(ns["GraphMatrix"](4)),
    "Jump Search": lambda ns: ns["jump_search"]([], 5) == -1,
    "Exponential Search": lambda ns: ns["exponential_search"]([], 5) == -1
    and ns["find_in_unbounded_array"]([1, 2, 3], 10) == -1
    and ns["find_in_unbounded_array"]([1, 2, 3, 5, 8], 8) == 4,
    "Bit Manipulation": lambda ns: raises(ValueError, ns["BitManipulation"].count_set_bits, -1),
    "Sliding Window": lambda ns: ns["sliding_window"]([1, 2], 5) is None
    and ns["sliding_window"]([], 1) is None
    and ns["sliding_window"]([3], 0) is None
    and ns["sliding_window"]([-1, 0], 1) == 0,
    "Recursion": lambda ns: raises(ValueError, ns["factorial"], -1),
    "Matrix Spiral Recursive": spiral_fills_one_list,
    "Manacher's Algorithm": manacher_lists_each_center_once,
    "Grid Traversal": lambda ns: ns["spiral_traversal"]([]) == ns["diagonal_traversal"]([]) == ns["zigzag_traversal"]([]) == [],
    "Fenwick Tree": lambda ns: raises(IndexError, ns["FenwickTree"](4).update, 0, 1),
    "Segment Tree": lambda ns: (lambda a: (ns["SegmentTree"](a).update(2, 10), a == [1, 3, 5, 7, 9, 11])[-1])([1, 3, 5, 7, 9, 11])
    and ns["SegmentTree"]([]) is not None,
    "Z Algorithm": lambda ns: ns["z_algorithm"]("a$a", "a") == [0, 2] and ns["z_algorithm"]("abc", "") == [0, 1, 2, 3],
    "Knuth-Morris-Pratt": lambda ns: ns["kmp_search"]("abc", "") == 0 and ns["kmp_search"]("", "a") == -1,
    "Radix Sort": lambda ns: ns["radix_sort"]([-8, 27, -100, 3]) == [-100, -8, 3, 27] and ns["radix_sort"]([]) == [],
    "Chinese Remainder Theorem": lambda ns: raises(ValueError, ns["chinese_remainder_theorem"], [1, 3], [4, 6]),
    "Sieve of Atkin": lambda ns: [ns["sieve_of_atkin"](n) for n in range(6)] == [[], [], [2], [2, 3], [2, 3], [2, 3, 5]]
    and [ns["sieve_of_atkin_optimized"](n) for n in range(6)] == [[], [], [2], [2, 3], [2, 3], [2, 3, 5]],
    "Miller-Rabin Primality Test": lambda ns: ns["mod_exp"](5, 0, 1) == 0,
    "Fast Fourier Transform": lambda ns: raises(ValueError, ns["fft"], [1, 2, 3]),
    "Fibonacci": lambda ns: raises(ValueError, ns["fibonacci_dp"], -3),
    "Probability DP": lambda ns: abs(ns["probability_at_least_k_heads"](3, -1) - 1.0) < 1e-9,
    "Palindrome Partitioning": lambda ns: ns["palindrome_partitioning"]("") == 0,
    "Memoization": lambda ns: (ns["fibonacci"](9), ns["fibonacci"].__defaults__ in (None, (None,)))[-1],
    "Greedy": lambda ns: ns["activity_selection"]([(-5, -3), (-2, -1)]) == [(-5, -3), (-2, -1)]
    and ns["activity_selection"]([]) == [],
    "Activity Selection": lambda ns: ns["activity_selection"]([]) == []
    and (lambda a: (ns["activity_selection"](a), a == [(5, 9), (1, 2)])[-1])([(5, 9), (1, 2)]),
    "Huffman Coding": lambda ns: ns["build_huffman_tree"]({}) is None
    and ns["assign_codes"](ns["build_huffman_tree"]({"a": 3})) == {"a": "0"},
    "Fractional Knapsack": lambda ns: ns["fractional_knapsack"]([5, 60], [0, 10], 5) == 35,
    "Hash Table": lambda ns: raises(ValueError, ns["HashTable"], 0),
    "Kadane's Algorithm": lambda ns: ns["kadanes_algorithm"]([]) == (0, []),
}

for _key, _case in EDGE_CASES.items():
    def _combined(ns, _main=CHECKS[_key], _case=_case, _key=_key):
        _main(ns)
        assert _case(ns), f"{_key}: edge case failed"

    CHECKS[_key] = _combined

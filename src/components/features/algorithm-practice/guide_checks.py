import heapq
import itertools
import json
import random
import signal
import sys

rng = random.Random(7)
CHECKS = {}


def check(slug):
    def register(fn):
        CHECKS[slug] = fn
        return fn

    return register


def raises(error, fn, *args):
    try:
        fn(*args)
    except error:
        return True
    return False


def random_list(low=-20, high=20, max_len=12):
    return [rng.randint(low, high) for _ in range(rng.randint(0, max_len))]


@check("quicksort")
def _(ns):
    for _ in range(200):
        arr = random_list()
        assert ns["quicksort"](list(arr)) == sorted(arr), arr
        copy = list(arr)
        ns["quicksort_in_place"](copy)
        assert copy == sorted(arr), arr


@check("merge-sort")
def _(ns):
    for _ in range(200):
        arr = random_list()
        assert ns["merge_sort"](arr) == sorted(arr), arr

    class Item:
        def __init__(self, key, tag):
            self.key, self.tag = key, tag

        def __lt__(self, other):
            return self.key < other.key

        def __le__(self, other):
            return self.key <= other.key

        def __eq__(self, other):
            return self.key == other.key

    items = [Item(rng.randint(0, 3), i) for i in range(30)]
    tags = [item.tag for item in ns["merge_sort"](items)]
    assert tags == [item.tag for item in sorted(items, key=lambda item: item.key)]


@check("binary-search")
def _(ns):
    for _ in range(200):
        arr = sorted(set(random_list()))
        target = rng.randint(-22, 22)
        got = ns["binary_search"](arr, target)
        assert got == (arr.index(target) if target in arr else -1), (arr, target, got)
    for _ in range(100):
        n = rng.randint(1, 30)
        cut = rng.randint(0, n)
        assert ns["first_true"](0, n, lambda i: i >= cut) == cut, (n, cut)


class Node:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right


def random_tree(values):
    if not values:
        return None
    i = rng.randrange(len(values))
    return Node(values[i], random_tree(values[:i]), random_tree(values[i + 1 :]))


def ref_pre(node):
    return [node.val] + ref_pre(node.left) + ref_pre(node.right) if node else []


def ref_in(node):
    return ref_in(node.left) + [node.val] + ref_in(node.right) if node else []


def ref_post(node):
    return ref_post(node.left) + ref_post(node.right) + [node.val] if node else []


def ref_levels(node, depth=0, out=None):
    out = [] if out is None else out
    if node:
        if len(out) == depth:
            out.append([])
        out[depth].append(node.val)
        ref_levels(node.left, depth + 1, out)
        ref_levels(node.right, depth + 1, out)
    return out


@check("tree-traversals")
def _(ns):
    for _ in range(100):
        root = random_tree(list(range(rng.randint(0, 12))))
        assert ns["preorder"](root) == ref_pre(root)
        assert ns["inorder"](root) == ref_in(root)
        assert ns["postorder"](root) == ref_post(root)
        assert ns["level_order"](root) == ref_levels(root)


def random_digraph(n, p=0.3):
    return {u: [v for v in range(n) if v != u and rng.random() < p] for u in range(n)}


def ref_dist(graph, start):
    dist, frontier = {start: 0}, [start]
    while frontier:
        nxt = []
        for u in frontier:
            for v in graph.get(u, []):
                if v not in dist:
                    dist[v] = dist[u] + 1
                    nxt.append(v)
        frontier = nxt
    return dist


@check("graph-traversals")
def _(ns):
    for _ in range(100):
        graph = random_digraph(rng.randint(1, 8))
        assert ns["bfs"](graph, 0) == ref_dist(graph, 0), graph
        assert ns["dfs"](graph, 0) == set(ref_dist(graph, 0)), graph
    assert ns["bfs"]({0: [1]}, 0) == {0: 0, 1: 1}
    assert ns["dfs"]({0: [1]}, 0) == {0, 1}


@check("union-find")
def _(ns):
    for _ in range(100):
        n = rng.randint(1, 10)
        uf = ns["UnionFind"](n)
        group = list(range(n))
        for _ in range(15):
            a, b = rng.randrange(n), rng.randrange(n)
            merged = group[a] != group[b]
            assert uf.union(a, b) == merged
            if merged:
                old = group[b]
                group = [group[a] if g == old else g for g in group]
            x, y = rng.randrange(n), rng.randrange(n)
            assert (uf.find(x) == uf.find(y)) == (group[x] == group[y])


def ref_max_non_overlapping(intervals):
    best = 0
    for size in range(len(intervals) + 1):
        for chosen in itertools.combinations(sorted(intervals), size):
            if all(chosen[i][1] <= chosen[i + 1][0] for i in range(len(chosen) - 1)):
                best = size
    return best


@check("interval-scheduling")
def _(ns):
    for _ in range(150):
        intervals = []
        for _ in range(rng.randint(0, 7)):
            s = rng.randint(0, 10)
            intervals.append([s, s + rng.randint(1, 5)])
        got = ns["max_non_overlapping"]([list(i) for i in intervals])
        assert got == ref_max_non_overlapping(intervals), (intervals, got)


def optimal_cost(freq):
    if len(freq) == 1:
        return sum(freq.values())
    heap = list(freq.values())
    heapq.heapify(heap)
    total = 0
    while len(heap) > 1:
        a, b = heapq.heappop(heap), heapq.heappop(heap)
        total += a + b
        heapq.heappush(heap, a + b)
    return total


@check("huffman")
def _(ns):
    assert ns["huffman_codes"]("") == {}
    assert ns["huffman_codes"]("aaa") == {"a": "0"}
    for _ in range(100):
        text = "".join(rng.choice("abcdef") for _ in range(rng.randint(1, 30)))
        codes = ns["huffman_codes"](text)
        freq = {ch: text.count(ch) for ch in set(text)}
        assert set(codes) == set(freq)
        words = list(codes.values())
        assert not any(a != b and b.startswith(a) for a in words for b in words), codes
        assert sum(freq[ch] * len(codes[ch]) for ch in freq) == optimal_cost(freq), (text, codes)


def ref_lis(nums):
    best = [1] * len(nums)
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                best[i] = max(best[i], best[j] + 1)
    return max(best, default=0)


@check("lis")
def _(ns):
    for _ in range(200):
        nums = random_list(-5, 5)
        assert ns["length_of_lis"](nums) == ref_lis(nums), nums


@check("knapsack")
def _(ns):
    for _ in range(150):
        n = rng.randint(0, 7)
        weights = [rng.randint(1, 6) for _ in range(n)]
        values = [rng.randint(0, 10) for _ in range(n)]
        capacity = rng.randint(0, 15)
        best = max(
            sum(values[i] for i in chosen)
            for size in range(n + 1)
            for chosen in itertools.combinations(range(n), size)
            if sum(weights[i] for i in chosen) <= capacity
        )
        assert ns["knapsack"](weights, values, capacity) == best, (weights, values, capacity)


def ref_coins(coins, amount):
    best = {0: 0}
    for total in range(1, amount + 1):
        options = [best[total - c] + 1 for c in coins if total - c in best]
        if options:
            best[total] = min(options)
    return best.get(amount, -1)


def ref_path(grid):
    rows, cols = len(grid), len(grid[0])

    def walk(r, c):
        if r == rows - 1 and c == cols - 1:
            return grid[r][c]
        options = []
        if r + 1 < rows:
            options.append(walk(r + 1, c))
        if c + 1 < cols:
            options.append(walk(r, c + 1))
        return grid[r][c] + min(options)

    return walk(0, 0)


@check("coin-change")
def _(ns):
    for _ in range(150):
        coins = sorted({rng.randint(1, 9) for _ in range(rng.randint(1, 4))})
        amount = rng.randint(0, 30)
        assert ns["coin_change"](coins, amount) == ref_coins(coins, amount), (coins, amount)
    for _ in range(60):
        grid = [[rng.randint(0, 9) for _ in range(rng.randint(1, 4))]]
        grid += [[rng.randint(0, 9) for _ in grid[0]] for _ in range(rng.randint(0, 3))]
        assert ns["min_path_sum"]([list(row) for row in grid]) == ref_path(grid), grid


def ref_edit(a, b):
    if not a or not b:
        return len(a) + len(b)
    if a[0] == b[0]:
        return ref_edit(a[1:], b[1:])
    return 1 + min(ref_edit(a[1:], b), ref_edit(a, b[1:]), ref_edit(a[1:], b[1:]))


@check("edit-distance")
def _(ns):
    for _ in range(150):
        a = "".join(rng.choice("abc") for _ in range(rng.randint(0, 6)))
        b = "".join(rng.choice("abc") for _ in range(rng.randint(0, 6)))
        assert ns["edit_distance"](a, b) == ref_edit(a, b), (a, b)


@check("permutations")
def _(ns):
    for n in range(6):
        nums = list(range(n))
        got = ns["permutations"](list(nums))
        assert sorted(map(tuple, got)) == sorted(itertools.permutations(nums)), n
        for k in range(n + 1):
            assert ns["combinations"](n, k) == [list(c) for c in itertools.combinations(range(1, n + 1), k)]


@check("n-queens")
def _(ns):
    counts = [1, 1, 0, 0, 2, 10, 4, 40]
    for n in range(1, 8):
        solutions = ns["solve_n_queens"](n)
        assert len(solutions) == counts[n], n
        for board in solutions:
            queens = [(r, row.index("Q")) for r, row in enumerate(board)]
            assert all(row.count("Q") == 1 for row in board)
            for (r1, c1), (r2, c2) in itertools.combinations(queens, 2):
                assert c1 != c2 and abs(r1 - r2) != abs(c1 - c2), board


PUZZLE = [
    "53..7....",
    "6..195...",
    ".98....6.",
    "8...6...3",
    "4..8.3..1",
    "7...2...6",
    ".6....28.",
    "...419..5",
    "....8..79",
]


@check("sudoku")
def _(ns):
    board = [list(row) for row in PUZZLE]
    assert ns["solve_sudoku"](board) is True
    for r in range(9):
        for c in range(9):
            if PUZZLE[r][c] != ".":
                assert board[r][c] == PUZZLE[r][c]
    digits = set("123456789")
    for i in range(9):
        assert set(board[i]) == digits
        assert {board[r][i] for r in range(9)} == digits
        br, bc = (i // 3) * 3, (i % 3) * 3
        assert {board[br + r][bc + c] for r in range(3) for c in range(3)} == digits
    bad = [list(row) for row in PUZZLE]
    bad[0][2] = "5"
    assert ns["solve_sudoku"](bad) is False


@check("trie")
def _(ns):
    for _ in range(60):
        words = {"".join(rng.choice("ab") for _ in range(rng.randint(1, 4))) for _ in range(6)}
        trie = ns["Trie"]()
        for word in words:
            trie.insert(word)
        for _ in range(20):
            probe = "".join(rng.choice("ab") for _ in range(rng.randint(0, 5)))
            assert trie.search(probe) == (probe in words), (words, probe)
            assert trie.starts_with(probe) == any(w.startswith(probe) for w in words), (words, probe)


@check("range-trees")
def _(ns):
    for _ in range(100):
        arr = random_list(max_len=10)
        tree = ns["SegmentTree"](arr)
        fenwick = ns["FenwickTree"](len(arr))
        for i, value in enumerate(arr):
            fenwick.add(i + 1, value)
        for _ in range(15):
            if arr and rng.random() < 0.4:
                pos, value = rng.randrange(len(arr)), rng.randint(-20, 20)
                fenwick.add(pos + 1, value - arr[pos])
                arr[pos] = value
                tree.update(pos, value)
            l = rng.randint(0, len(arr))
            r = rng.randint(l, len(arr))
            assert tree.query(l, r) == sum(arr[l:r]), (arr, l, r)
            assert fenwick.prefix_sum(r) == sum(arr[:r]), (arr, r)
    assert raises(IndexError, ns["FenwickTree"](3).add, 0, 1)


@check("dijkstra")
def _(ns):
    for _ in range(100):
        n = rng.randint(1, 7)
        graph = {u: [(v, rng.randint(0, 9)) for v in range(n) if v != u and rng.random() < 0.4] for u in range(n)}
        dist = {0: 0}
        for _ in range(n):
            for u in list(dist):
                for v, w in graph[u]:
                    if dist[u] + w < dist.get(v, float("inf")):
                        dist[v] = dist[u] + w
        assert ns["dijkstra"](graph, 0) == dist, graph
    assert ns["dijkstra"]({0: [(1, 4)]}, 0) == {0: 0, 1: 4}


def timed_out(signum, frame):
    raise TimeoutError("took longer than 5 seconds")


def main():
    signal.signal(signal.SIGALRM, timed_out)
    entries = json.load(sys.stdin)
    report = {
        "fails": [],
        "missing": [s for s in entries if s not in CHECKS],
        "stale": [s for s in CHECKS if s not in entries],
    }
    for slug, code in entries.items():
        if slug not in CHECKS:
            continue
        ns = {"__name__": "guide"}
        signal.alarm(5)
        try:
            exec(compile(code, slug, "exec"), ns)
            CHECKS[slug](ns)
        except Exception as error:
            report["fails"].append(f"{slug}: {type(error).__name__}: {error}"[:300])
        finally:
            signal.alarm(0)
    print(json.dumps(report))


if __name__ == "__main__":
    main()

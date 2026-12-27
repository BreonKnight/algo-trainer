export interface LeetCodeLink {
  title: string;
  slug: string;
  difficulty: "Easy" | "Medium" | "Hard";
}

export interface GuideEntry {
  slug: string;
  category: string;
  name: string;
  what: string;
  why: string;
  clues: string[];
  explanation: string;
  code: string;
  time: string;
  space: string;
  patterns: string[];
  problems: string[];
  leetCode: LeetCodeLink[];
  check: { question: string; answer: string };
}

export const GUIDE_CATEGORIES = [
  { name: "Sorting and Searching" },
  { name: "Trees and Graphs" },
  { name: "Greedy" },
  { name: "Dynamic Programming" },
  { name: "Backtracking" },
  { name: "Advanced Structures" },
];

export const guideEntries: GuideEntry[] = [
  {
    slug: "quicksort",
    category: "Sorting and Searching",
    name: "Quicksort",
    what: "Pick a pivot, move smaller items to its left and larger items to its right, then sort each side the same way.",
    why: "It is the usual fast general sort, and its partition step is the core of quickselect, which finds the kth largest item in O(n) on average.",
    clues: ["sort the array", "kth largest", "kth smallest", "partition around a value"],
    explanation:
      "The first version is the easiest to remember: it builds new lists for the items below, equal to and above the pivot. The second partitions the list in place: everything smaller than the pivot is swapped to the front, then the pivot is dropped in right after them. In interviews, the partition step matters more than the full sort, because quickselect recurses into only one side.",
    code: `def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)


def quicksort_in_place(arr, lo=0, hi=None):
    if hi is None:
        hi = len(arr) - 1
    if lo >= hi:
        return
    pivot = arr[hi]
    i = lo
    for j in range(lo, hi):
        if arr[j] < pivot:
            arr[i], arr[j] = arr[j], arr[i]
            i += 1
    arr[i], arr[hi] = arr[hi], arr[i]
    quicksort_in_place(arr, lo, i - 1)
    quicksort_in_place(arr, i + 1, hi)`,
    time: "O(n log n) on average; O(n²) when the pivot keeps landing on the smallest or largest item",
    space:
      "O(n) on average for the version that builds new lists (O(n²) in the worst case, since every frame on the recursion path keeps its own lists); O(log n) of recursion on average for the in place version",
    patterns: ["Quick Sort", "Quickselect"],
    problems: ["top-k-frequent"],
    leetCode: [
      { title: "Sort an Array", slug: "sort-an-array", difficulty: "Medium" },
      {
        title: "Kth Largest Element in an Array",
        slug: "kth-largest-element-in-an-array",
        difficulty: "Medium",
      },
    ],
    check: {
      question: "Why does quicksort_in_place slow to O(n²) on a list that is already sorted?",
      answer:
        "It always uses the last item as the pivot. On sorted input that is the largest item, so each partition removes only one item and the recursion goes n levels deep. Picking a random pivot avoids this.",
    },
  },
  {
    slug: "merge-sort",
    category: "Sorting and Searching",
    name: "Merge Sort",
    what: "Split the list in half, sort each half, then merge the two sorted halves.",
    why: "It is O(n log n) in every case and stable, it sorts linked lists without random access, and its merge step solves many counting problems.",
    clues: ["sort a linked list", "merge sorted lists", "count pairs out of order", "stable sort"],
    explanation:
      "The split stops at lists of length 0 or 1, which are already sorted. The merge walks both halves with one pointer each and always takes the smaller front item. Taking from the left half on ties keeps equal items in their original order, which is what stable means.",
    code: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    return merge(merge_sort(arr[:mid]), merge_sort(arr[mid:]))


def merge(left, right):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    result.extend(left[i:])
    result.extend(right[j:])
    return result`,
    time: "O(n log n) in every case",
    space: "O(n) for the merged lists",
    patterns: ["Merge Sort", "Divide and Conquer"],
    problems: [],
    leetCode: [
      { title: "Sort List", slug: "sort-list", difficulty: "Medium" },
      { title: "Merge Sorted Array", slug: "merge-sorted-array", difficulty: "Easy" },
    ],
    check: {
      question: "Why does the merge step use <= instead of <?",
      answer:
        "On a tie it takes the item from the left half first, so equal items keep their original order. With < the right item would win ties and the sort would no longer be stable.",
    },
  },
  {
    slug: "binary-search",
    category: "Sorting and Searching",
    name: "Binary Search",
    what: "Look at the middle of a sorted range and throw away the half that cannot hold the answer.",
    why: "It turns O(n) scans into O(log n), and the same idea finds the smallest value that passes a test, which is called binary search on the answer.",
    clues: [
      "sorted array",
      "find the position",
      "smallest value that works",
      "minimum speed or capacity",
    ],
    explanation:
      "binary_search finds an exact value. first_true is the more general tool: given a test ok that is false up to some point and true after it, it returns the first value where it becomes true. Slowest speed to finish on time is first_true over speeds, with ok checking whether that speed finishes in time.",
    code: `def binary_search(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1


def first_true(lo, hi, ok):
    while lo < hi:
        mid = (lo + hi) // 2
        if ok(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo`,
    time: "O(log n) steps, times the cost of ok for first_true",
    space: "O(1)",
    patterns: ["Binary Search", "Binary Search on Answer"],
    problems: ["search-rotated", "eating-speed"],
    leetCode: [
      { title: "Binary Search", slug: "binary-search", difficulty: "Easy" },
      { title: "Koko Eating Bananas", slug: "koko-eating-bananas", difficulty: "Medium" },
      {
        title: "Search in Rotated Sorted Array",
        slug: "search-in-rotated-sorted-array",
        difficulty: "Medium",
      },
    ],
    check: {
      question: "first_true sets hi = mid but lo = mid + 1. Why not hi = mid - 1?",
      answer:
        "ok(mid) is true, so mid might be the answer and has to stay in range. lo = mid + 1 is safe because ok(mid) was false, so mid cannot be the answer.",
    },
  },
  {
    slug: "tree-traversals",
    category: "Trees and Graphs",
    name: "Binary Tree Traversals",
    what: "Visit every node of a tree in a fixed order: preorder, inorder, postorder or level by level.",
    why: "Almost every tree problem is one of these traversals with work added at the right moment.",
    clues: ["binary tree", "level by level", "sorted order of a BST", "depth or height"],
    explanation:
      "Preorder handles a node before its children, inorder between them and postorder after them. Recursion is the shortest way to write the first and last; inorder is shown with an explicit stack, which interviewers sometimes ask for. Level order uses a queue and processes one level per pass of the outer loop.",
    code: `from collections import deque


def preorder(root):
    result = []

    def walk(node):
        if node:
            result.append(node.val)
            walk(node.left)
            walk(node.right)

    walk(root)
    return result


def inorder(root):
    result, stack, node = [], [], root
    while stack or node:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        result.append(node.val)
        node = node.right
    return result


def postorder(root):
    result = []

    def walk(node):
        if node:
            walk(node.left)
            walk(node.right)
            result.append(node.val)

    walk(root)
    return result


def level_order(root):
    if not root:
        return []
    levels, queue = [], deque([root])
    while queue:
        level = []
        for _ in range(len(queue)):
            node = queue.popleft()
            level.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        levels.append(level)
    return levels`,
    time: "O(n) for every traversal",
    space:
      "O(h) for recursion or the stack, where h is the height; O(w) for the level order queue, where w is the widest level",
    patterns: ["Inorder Traversal", "DFS (Binary Tree)"],
    problems: [],
    leetCode: [
      {
        title: "Binary Tree Inorder Traversal",
        slug: "binary-tree-inorder-traversal",
        difficulty: "Easy",
      },
      {
        title: "Binary Tree Level Order Traversal",
        slug: "binary-tree-level-order-traversal",
        difficulty: "Medium",
      },
      {
        title: "Validate Binary Search Tree",
        slug: "validate-binary-search-tree",
        difficulty: "Medium",
      },
    ],
    check: {
      question: "Which traversal of a binary search tree returns its values in sorted order?",
      answer: "Inorder: the left subtree, then the node, then the right subtree.",
    },
  },
  {
    slug: "graph-traversals",
    category: "Trees and Graphs",
    name: "Graph Traversals: BFS and DFS",
    what: "Explore a graph outward in rings (BFS) or down one path at a time (DFS), keeping a visited set so no node is handled twice.",
    why: "They answer reachability, connected groups and cycles, and BFS gives shortest paths when every edge costs the same.",
    clues: ["grid of cells", "neighbors", "fewest steps", "connected groups", "islands"],
    explanation:
      "BFS uses a queue, so it reaches nodes in order of distance; that is why it finds the fewest steps. DFS uses a stack, or recursion, and goes deep first. A grid is a graph too: each cell's neighbors are the cells up, down, left and right. graph.get(node, []) lets a node that only appears as a neighbor, with no list of its own, count as a dead end.",
    code: `from collections import deque


def bfs(graph, start):
    dist = {start: 0}
    visited = {start}
    queue = deque([start])
    while queue:
        node = queue.popleft()
        for neighbor in graph.get(node, []):
            if neighbor not in visited:
                visited.add(neighbor)
                dist[neighbor] = dist[node] + 1
                queue.append(neighbor)
    return dist


def dfs(graph, start):
    visited = set()
    stack = [start]
    while stack:
        node = stack.pop()
        if node in visited:
            continue
        visited.add(node)
        for neighbor in graph.get(node, []):
            if neighbor not in visited:
                stack.append(neighbor)
    return visited`,
    time: "O(V + E)",
    space:
      "O(V) for the visited set and the bfs queue; the dfs stack can hold a node once for each edge into it, so O(V + E) in the worst case",
    patterns: ["BFS", "DFS", "Grid Traversal"],
    problems: ["count-islands", "rotting-oranges"],
    leetCode: [
      { title: "Number of Islands", slug: "number-of-islands", difficulty: "Medium" },
      { title: "Rotting Oranges", slug: "rotting-oranges", difficulty: "Medium" },
      {
        title: "All Paths From Source to Target",
        slug: "all-paths-from-source-to-target",
        difficulty: "Medium",
      },
    ],
    check: {
      question:
        "Why does bfs mark a node visited when it is queued rather than when it is taken off the queue?",
      answer:
        "Otherwise the same node can be queued once for every neighbor that reaches it before it is processed. Marking it when it is queued keeps each node in the queue at most once.",
    },
  },
  {
    slug: "union-find",
    category: "Trees and Graphs",
    name: "Union Find",
    what: "Keep items in groups, with two operations: find which group an item is in, and join two groups.",
    why: "It tracks connected groups as edges arrive, detects cycles in undirected graphs, and powers Kruskal's minimum spanning tree.",
    clues: ["connected groups", "merge accounts", "redundant edge", "edges arrive one at a time"],
    explanation:
      "Each group is a tree, and its root names the group. find walks up to the root and halves the path as it goes, so later finds are short. union joins the shorter tree under the taller one, tracked by rank. union returns False when both items were already in the same group.",
    code: `class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [0] * n

    def find(self, x):
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.rank[ra] < self.rank[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        if self.rank[ra] == self.rank[rb]:
            self.rank[ra] += 1
        return True`,
    time: "O(α(n)) amortized per operation, which is effectively constant",
    space: "O(n)",
    patterns: ["Union Find", "Kruskal's Algorithm"],
    problems: ["count-components"],
    leetCode: [
      { title: "Number of Provinces", slug: "number-of-provinces", difficulty: "Medium" },
      { title: "Redundant Connection", slug: "redundant-connection", difficulty: "Medium" },
    ],
    check: {
      question: "How does union returning False help you find a cycle in an undirected graph?",
      answer:
        "Add the edges one at a time. If both ends already share a root, they were already connected, so this edge closes a cycle.",
    },
  },
  {
    slug: "interval-scheduling",
    category: "Greedy",
    name: "Interval Scheduling",
    what: "Sort intervals by end time and keep each one that starts no earlier than the last kept one ends.",
    why: "It is the cleanest example of a greedy choice that is provably best, and it answers most questions about overlapping meetings or ranges.",
    clues: ["non overlapping", "meetings", "most events you can attend", "fewest to remove"],
    explanation:
      "Choosing the interval that finishes first leaves the most time for everything after it, so no other choice can fit more. The fewest intervals to remove is the total minus the number this keeps.",
    code: `def max_non_overlapping(intervals):
    count = 0
    end = float("-inf")
    for start, finish in sorted(intervals, key=lambda iv: iv[1]):
        if start >= end:
            count += 1
            end = finish
    return count`,
    time: "O(n log n) for the sort",
    space: "O(n) for the sorted copy",
    patterns: ["Interval Scheduling", "Activity Selection"],
    problems: ["merge-intervals"],
    leetCode: [
      {
        title: "Non-overlapping Intervals",
        slug: "non-overlapping-intervals",
        difficulty: "Medium",
      },
      {
        title: "Minimum Number of Arrows to Burst Balloons",
        slug: "minimum-number-of-arrows-to-burst-balloons",
        difficulty: "Medium",
      },
    ],
    check: {
      question: "Why sort by end time and not by start time?",
      answer:
        "Sorting by start can keep one long interval that blocks several short ones. Keeping the interval that ends first always leaves the most room for the rest.",
    },
  },
  {
    slug: "huffman",
    category: "Greedy",
    name: "Huffman Coding",
    what: "Repeatedly join the two least frequent symbols into one node until a single tree remains; the path to each leaf is its code.",
    why: "It is the classic heap based greedy algorithm, and the same join the two smallest step appears in problems about merging piles or connecting sticks.",
    clues: ["combine the two smallest", "minimum total cost to merge", "compress text"],
    explanation:
      "A min heap always hands back the two smallest frequencies. Their sum goes back in as a new node, so frequent symbols end up near the root with short codes. Left edges add 0 and right edges add 1. No code is the start of another, so the bits decode without separators.",
    code: `import heapq
from itertools import count


def huffman_codes(text):
    freq = {}
    for ch in text:
        freq[ch] = freq.get(ch, 0) + 1
    if not freq:
        return {}
    tiebreak = count()
    heap = [(f, next(tiebreak), ch) for ch, f in freq.items()]
    heapq.heapify(heap)
    if len(heap) == 1:
        return {heap[0][2]: "0"}
    while len(heap) > 1:
        f1, _, left = heapq.heappop(heap)
        f2, _, right = heapq.heappop(heap)
        heapq.heappush(heap, (f1 + f2, next(tiebreak), (left, right)))
    codes = {}

    def walk(node, prefix):
        if isinstance(node, tuple):
            walk(node[0], prefix + "0")
            walk(node[1], prefix + "1")
        else:
            codes[node] = prefix

    walk(heap[0][2], "")
    return codes`,
    time: "O(n + k log k) for n characters with k distinct ones",
    space: "O(k)",
    patterns: ["Huffman Coding", "Heap Implementation", "Greedy"],
    problems: ["top-k-frequent"],
    leetCode: [{ title: "Last Stone Weight", slug: "last-stone-weight", difficulty: "Easy" }],
    check: {
      question: "Why does each heap entry have a counter between the frequency and the node?",
      answer:
        "When two frequencies tie, Python compares the next item in the tuple. The counter is always different, so Python never tries to compare a string with a tuple.",
    },
  },
  {
    slug: "lis",
    category: "Dynamic Programming",
    name: "Longest Increasing Subsequence",
    what: "Find the length of the longest run of items, not necessarily next to each other, that strictly increases.",
    why: "It has a simple O(n²) DP and a faster O(n log n) version that pairs DP with binary search, a combination interviewers like to see.",
    clues: ["longest increasing", "subsequence", "stack boxes or envelopes"],
    explanation:
      "tails[k] holds the smallest possible last item of an increasing subsequence of length k + 1. Each new number either extends the longest one or replaces the first tail that is not smaller, keeping tails sorted so binary search works. The O(n²) version instead sets dp[i] to 1 plus the best dp[j] for every earlier, smaller nums[j].",
    code: `from bisect import bisect_left


def length_of_lis(nums):
    tails = []
    for x in nums:
        i = bisect_left(tails, x)
        if i == len(tails):
            tails.append(x)
        else:
            tails[i] = x
    return len(tails)`,
    time: "O(n log n)",
    space: "O(n)",
    patterns: ["Dynamic Programming", "Binary Search"],
    problems: ["longest-increasing"],
    leetCode: [
      {
        title: "Longest Increasing Subsequence",
        slug: "longest-increasing-subsequence",
        difficulty: "Medium",
      },
      { title: "Russian Doll Envelopes", slug: "russian-doll-envelopes", difficulty: "Hard" },
    ],
    check: {
      question: "Does tails hold the longest increasing subsequence itself?",
      answer:
        "No, only its length is right. For [3, 4, 1], tails ends as [1, 4], which is not a subsequence of the input.",
    },
  },
  {
    slug: "knapsack",
    category: "Dynamic Programming",
    name: "0/1 Knapsack",
    what: "Choose items with weights and values to get the most value without going over a capacity, using each item at most once.",
    why: "It is the template for any problem where each item is taken or skipped under a budget, such as splitting a list into two equal sums.",
    clues: ["capacity or budget", "each item once", "equal subset sum", "reach exactly a target"],
    explanation:
      "best[c] is the most value that fits in capacity c using the items seen so far. For each item, loop capacities from high to low, so best[c - w] still describes the choice without this item. That ordering is what limits each item to one use.",
    code: `def knapsack(weights, values, capacity):
    best = [0] * (capacity + 1)
    for w, v in zip(weights, values):
        for c in range(capacity, w - 1, -1):
            best[c] = max(best[c], best[c - w] + v)
    return best[capacity]`,
    time: "O(n · W) for n items and capacity W",
    space: "O(W)",
    patterns: ["Dynamic Programming"],
    problems: [],
    leetCode: [
      {
        title: "Partition Equal Subset Sum",
        slug: "partition-equal-subset-sum",
        difficulty: "Medium",
      },
      { title: "Target Sum", slug: "target-sum", difficulty: "Medium" },
      { title: "Ones and Zeroes", slug: "ones-and-zeroes", difficulty: "Medium" },
    ],
    check: {
      question: "What changes if the inner loop runs upward, from w to capacity?",
      answer:
        "Each item can then be used more than once, because best[c - w] may already include it. That solves the unbounded knapsack instead, the same shape as coin change.",
    },
  },
  {
    slug: "coin-change",
    category: "Dynamic Programming",
    name: "Coin Change and Grid Paths",
    what: "Build the answer for every smaller amount or cell first, then combine those answers.",
    why: "These are the two shapes most DP questions take: a 1D array over amounts and a 2D array over a grid.",
    clues: ["fewest coins", "number of ways", "minimum path sum", "move right or down"],
    explanation:
      "dp[i] is the fewest coins that make i, starting from dp[0] = 0. Each coin offers dp[i - coin] + 1. For the grid, each cell's best path comes from the cell above or the cell to the left, so the first row and column are filled first.",
    code: `def coin_change(coins, amount):
    dp = [float("inf")] * (amount + 1)
    dp[0] = 0
    for coin in coins:
        for i in range(coin, amount + 1):
            dp[i] = min(dp[i], dp[i - coin] + 1)
    return dp[amount] if dp[amount] != float("inf") else -1


def min_path_sum(grid):
    rows, cols = len(grid), len(grid[0])
    dp = [[0] * cols for _ in range(rows)]
    dp[0][0] = grid[0][0]
    for r in range(1, rows):
        dp[r][0] = dp[r - 1][0] + grid[r][0]
    for c in range(1, cols):
        dp[0][c] = dp[0][c - 1] + grid[0][c]
    for r in range(1, rows):
        for c in range(1, cols):
            dp[r][c] = min(dp[r - 1][c], dp[r][c - 1]) + grid[r][c]
    return dp[-1][-1]`,
    time: "O(amount · coins) for coin change; O(rows · cols) for the grid",
    space: "O(amount) for coin change; O(rows · cols) for the grid, or one row if you reuse it",
    patterns: ["Coin Change", "Dynamic Programming"],
    problems: ["coin-change"],
    leetCode: [
      { title: "Coin Change", slug: "coin-change", difficulty: "Medium" },
      { title: "Coin Change II", slug: "coin-change-ii", difficulty: "Medium" },
      { title: "Minimum Path Sum", slug: "minimum-path-sum", difficulty: "Medium" },
    ],
    check: {
      question: "coin_change([2], 3) returns -1. Why?",
      answer:
        "No sum of 2s makes 3, so dp[3] is never improved from infinity, and the last line turns infinity into -1.",
    },
  },
  {
    slug: "edit-distance",
    category: "Dynamic Programming",
    name: "Edit Distance",
    what: "Find the fewest inserts, deletes and replacements that turn one string into another.",
    why: "It is the standard two string DP; longest common subsequence and many string matching questions use the same table.",
    clues: ["turn one string into another", "fewest edits", "two strings", "common subsequence"],
    explanation:
      "dp[i][j] is the edit distance between the first i characters of one word and the first j of the other. Turning a prefix into the empty string takes as many deletes as it has characters. When the last characters match they cost nothing; otherwise take the cheapest of delete, insert or replace, plus one.",
    code: `def edit_distance(word1, word2):
    m, n = len(word1), len(word2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = i
    for j in range(n + 1):
        dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if word1[i - 1] == word2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(
                    dp[i - 1][j],
                    dp[i][j - 1],
                    dp[i - 1][j - 1],
                )
    return dp[m][n]`,
    time: "O(m · n)",
    space: "O(m · n), or O(n) keeping two rows",
    patterns: ["Edit Distance", "Dynamic Programming"],
    problems: [],
    leetCode: [
      { title: "Edit Distance", slug: "edit-distance", difficulty: "Medium" },
      {
        title: "Delete Operation for Two Strings",
        slug: "delete-operation-for-two-strings",
        difficulty: "Medium",
      },
      {
        title: "Longest Common Subsequence",
        slug: "longest-common-subsequence",
        difficulty: "Medium",
      },
    ],
    check: {
      question: "What is the edit distance between cat and cut, and between cat and cart?",
      answer: "1 for both: replace a with u in the first, and insert r in the second.",
    },
  },
  {
    slug: "permutations",
    category: "Backtracking",
    name: "Permutations and Combinations",
    what: "Build every ordering or every selection one choice at a time, undoing each choice after exploring it.",
    why: "Most generate every possibility questions are this template with a different choice and stopping rule.",
    clues: ["all permutations", "all combinations", "every subset", "choose k"],
    explanation:
      "permutations swaps each remaining item into the next position, recurses, then swaps it back. combinations only ever moves forward from start, so the same set is never built in two orders. Copy the current list when you save it, because it keeps changing afterward.",
    code: `def permutations(nums):
    result = []

    def build(start):
        if start == len(nums):
            result.append(nums[:])
            return
        for i in range(start, len(nums)):
            nums[start], nums[i] = nums[i], nums[start]
            build(start + 1)
            nums[start], nums[i] = nums[i], nums[start]

    build(0)
    return result


def combinations(n, k):
    result, current = [], []

    def build(start):
        if len(current) == k:
            result.append(current[:])
            return
        for i in range(start, n + 1):
            current.append(i)
            build(i + 1)
            current.pop()

    build(1)
    return result`,
    time: "O(n · n!) for permutations; O(k · C(n, k)) for combinations, counting the copies",
    space: "O(n) of recursion, plus the output",
    patterns: ["Backtracking"],
    problems: ["subsets", "combination-sum"],
    leetCode: [
      { title: "Permutations", slug: "permutations", difficulty: "Medium" },
      { title: "Combinations", slug: "combinations", difficulty: "Medium" },
      { title: "Subsets", slug: "subsets", difficulty: "Medium" },
    ],
    check: {
      question: "How many lists do permutations([1, 2, 3, 4]) and combinations(5, 2) return?",
      answer: "24 and 10: there are 4! orderings of four items and C(5, 2) pairs from five.",
    },
  },
  {
    slug: "n-queens",
    category: "Backtracking",
    name: "N-Queens",
    what: "Place n queens on an n × n board, one per row, so that no two share a column or a diagonal.",
    why: "It shows how pruning with constant time checks turns a hopeless search into a fast one.",
    clues: ["place items on a board", "no two attack", "count the arrangements"],
    explanation:
      "Placing one queen per row removes row conflicts. Three sets record the columns and the two diagonal directions already taken: along one diagonal r - c stays the same, and along the other r + c does. Each square is checked in O(1) and the choice is undone after the recursive call.",
    code: `def solve_n_queens(n):
    cols, diag, anti = set(), set(), set()
    board = [["."] * n for _ in range(n)]
    solutions = []

    def place(r):
        if r == n:
            solutions.append(["".join(line) for line in board])
            return
        for c in range(n):
            if c in cols or r - c in diag or r + c in anti:
                continue
            cols.add(c)
            diag.add(r - c)
            anti.add(r + c)
            board[r][c] = "Q"
            place(r + 1)
            board[r][c] = "."
            cols.remove(c)
            diag.remove(r - c)
            anti.remove(r + c)

    place(0)
    return solutions`,
    time: "O(n!) in the worst case; pruning keeps it far below that",
    space: "O(n²) for the board",
    patterns: ["Backtracking"],
    problems: ["word-search"],
    leetCode: [
      { title: "N-Queens", slug: "n-queens", difficulty: "Hard" },
      { title: "N-Queens II", slug: "n-queens-ii", difficulty: "Hard" },
    ],
    check: {
      question: "Why does r - c identify a diagonal?",
      answer:
        "Moving down and to the right adds 1 to both the row and the column, so r - c does not change along that diagonal. Along the other diagonal r + c stays the same.",
    },
  },
  {
    slug: "sudoku",
    category: "Backtracking",
    name: "Sudoku Solver",
    what: "Fill the empty cells one at a time with a digit that does not clash, and back up when a cell has no digit left.",
    why: "It is constraint search in its simplest form, and the row, column and box bookkeeping carries over to many grid problems.",
    clues: ["fill the grid", "each row, column and box", "valid arrangement"],
    explanation:
      "Sets for every row, column and 3 × 3 box make each check O(1). The box index is (r // 3) * 3 + c // 3. fill tries each digit for the next empty cell, recurses, and removes the digit again if the rest cannot be filled.",
    code: `def solve_sudoku(board):
    rows = [set() for _ in range(9)]
    cols = [set() for _ in range(9)]
    boxes = [set() for _ in range(9)]
    empty = []
    for r in range(9):
        for c in range(9):
            d = board[r][c]
            if d == ".":
                empty.append((r, c))
            else:
                rows[r].add(d)
                cols[c].add(d)
                boxes[(r // 3) * 3 + c // 3].add(d)

    def fill(k):
        if k == len(empty):
            return True
        r, c = empty[k]
        b = (r // 3) * 3 + c // 3
        for d in "123456789":
            if d in rows[r] or d in cols[c] or d in boxes[b]:
                continue
            board[r][c] = d
            rows[r].add(d)
            cols[c].add(d)
            boxes[b].add(d)
            if fill(k + 1):
                return True
            board[r][c] = "."
            rows[r].remove(d)
            cols[c].remove(d)
            boxes[b].remove(d)
        return False

    return fill(0)`,
    time: "O(9^m) in the worst case for m empty cells; real puzzles prune most branches",
    space: "O(m) of recursion",
    patterns: ["Backtracking"],
    problems: [],
    leetCode: [
      { title: "Sudoku Solver", slug: "sudoku-solver", difficulty: "Hard" },
      { title: "Valid Sudoku", slug: "valid-sudoku", difficulty: "Medium" },
    ],
    check: {
      question: "Which box does the cell at row 4, column 7 belong to?",
      answer:
        "Box 5. (4 // 3) * 3 + 7 // 3 = 3 + 2 = 5, numbering boxes 0 to 8 from left to right and top to bottom.",
    },
  },
  {
    slug: "trie",
    category: "Advanced Structures",
    name: "Trie",
    what: "A tree of characters where each path from the root spells a prefix, and marked nodes end whole words.",
    why: "Prefix questions become O(length of the word), whatever the number of stored words, which suits autocomplete and word search.",
    clues: ["prefix", "starts with", "autocomplete", "many words searched at once"],
    explanation:
      "Each node maps a character to a child node. insert walks the word and creates missing nodes. search needs the whole path and an end of word mark; starts_with only needs the path.",
    code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False


class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            node = node.children.setdefault(ch, TrieNode())
        node.is_end = True

    def _walk(self, text):
        node = self.root
        for ch in text:
            if ch not in node.children:
                return None
            node = node.children[ch]
        return node

    def search(self, word):
        node = self._walk(word)
        return node is not None and node.is_end

    def starts_with(self, prefix):
        return self._walk(prefix) is not None`,
    time: "O(L) per operation for a word of length L",
    space: "O(total characters across all inserted words)",
    patterns: ["Trie"],
    problems: ["prefix-count"],
    leetCode: [
      {
        title: "Implement Trie (Prefix Tree)",
        slug: "implement-trie-prefix-tree",
        difficulty: "Medium",
      },
      {
        title: "Design Add and Search Words Data Structure",
        slug: "design-add-and-search-words-data-structure",
        difficulty: "Medium",
      },
      { title: "Word Search II", slug: "word-search-ii", difficulty: "Hard" },
    ],
    check: {
      question: "Why does search check is_end when starts_with does not?",
      answer:
        "search answers whether a whole word was inserted: app is not a word just because apple is. starts_with only asks whether the path exists.",
    },
  },
  {
    slug: "range-trees",
    category: "Advanced Structures",
    name: "Segment Tree and Fenwick Tree",
    what: "Store partial sums in a tree so that both a range sum and a single update take O(log n).",
    why: "A prefix sum array answers range sums in O(1) but needs O(n) to update; these trees balance the two when both happen often.",
    clues: ["range sum with updates", "count smaller items so far", "many queries and changes"],
    explanation:
      "The segment tree keeps leaves in the second half of an array and each parent as the sum of its two children; query(l, r) covers the half open range from l up to r. The Fenwick tree is 1 indexed: i & -i is the lowest set bit of i, which gives how far each step jumps. Position 0 has no set bit, so add(0, ...) would never move; the code rejects it.",
    code: `class SegmentTree:
    def __init__(self, arr):
        self.n = len(arr)
        self.tree = [0] * self.n + list(arr)
        for i in range(self.n - 1, 0, -1):
            self.tree[i] = self.tree[2 * i] + self.tree[2 * i + 1]

    def update(self, pos, value):
        pos += self.n
        self.tree[pos] = value
        while pos > 1:
            pos //= 2
            self.tree[pos] = self.tree[2 * pos] + self.tree[2 * pos + 1]

    def query(self, l, r):
        total = 0
        l += self.n
        r += self.n
        while l < r:
            if l % 2 == 1:
                total += self.tree[l]
                l += 1
            if r % 2 == 1:
                r -= 1
                total += self.tree[r]
            l //= 2
            r //= 2
        return total


class FenwickTree:
    def __init__(self, n):
        self.n = n
        self.tree = [0] * (n + 1)

    def add(self, i, delta):
        if not 1 <= i <= self.n:
            raise IndexError("Fenwick positions run from 1 to n")
        while i <= self.n:
            self.tree[i] += delta
            i += i & -i

    def prefix_sum(self, i):
        total = 0
        while i > 0:
            total += self.tree[i]
            i -= i & -i
        return total`,
    time: "O(log n) per update or query; O(n) to build the segment tree",
    space: "O(n)",
    patterns: ["Segment Tree", "Fenwick Tree"],
    problems: [],
    leetCode: [
      { title: "Range Sum Query - Mutable", slug: "range-sum-query-mutable", difficulty: "Medium" },
      {
        title: "Count of Smaller Numbers After Self",
        slug: "count-of-smaller-numbers-after-self",
        difficulty: "Hard",
      },
    ],
    check: {
      question: "In the Fenwick tree, what is i & -i when i is 12?",
      answer: "4. 12 is 1100 in binary, and i & -i keeps only the lowest set bit, 0100.",
    },
  },
  {
    slug: "dijkstra",
    category: "Advanced Structures",
    name: "Dijkstra's Algorithm",
    what: "Find the cheapest path from one node to every other node when edges have weights that are never negative.",
    why: "It is the standard weighted shortest path algorithm, and A* is the same loop with a guess of the remaining distance added to each priority.",
    clues: ["weighted edges", "cheapest or fastest route", "time for a signal to reach everyone"],
    explanation:
      "A min heap always hands back the closest node not yet settled. A popped entry that is worse than the best known distance is stale and skipped. Each edge out of a settled node may improve its neighbor, and every improvement is pushed onto the heap.",
    code: `import heapq


def dijkstra(graph, start):
    dist = {start: 0}
    heap = [(0, start)]
    while heap:
        d, node = heapq.heappop(heap)
        if d > dist[node]:
            continue
        for neighbor, weight in graph.get(node, []):
            candidate = d + weight
            if candidate < dist.get(neighbor, float("inf")):
                dist[neighbor] = candidate
                heapq.heappush(heap, (candidate, neighbor))
    return dist`,
    time: "O((V + E) log V)",
    space: "O(V + E) for the distances and the heap",
    patterns: ["Dijkstra's Algorithm", "A* Search", "Heap Implementation"],
    problems: ["network-delay"],
    leetCode: [
      { title: "Network Delay Time", slug: "network-delay-time", difficulty: "Medium" },
      { title: "Path With Minimum Effort", slug: "path-with-minimum-effort", difficulty: "Medium" },
    ],
    check: {
      question: "What goes wrong when this dijkstra gets a negative edge weight?",
      answer:
        "Textbook Dijkstra settles a node the first time it leaves the heap, and a negative edge can make a later path cheaper. This version keeps no settled set, so a cheaper path just pushes the node again: without a negative cycle it still ends with the right distances, but it can take exponential time, and a negative cycle makes it loop forever. Bellman-Ford handles negative weights.",
    },
  },
];

export const practiceTips = [
  {
    title: "Write it yourself",
    desc: "Reading an answer is not the same as producing one.",
    items: [
      "Code each algorithm from memory, then write down its time and space complexity.",
      "Come back to it a few days later and write it again without looking.",
    ],
  },
  {
    title: "Spot the pattern",
    desc: "Most problems are a known pattern with a different story on top.",
    items: [
      "Before coding, name the pattern and the words in the problem that pointed to it.",
      "Use the clues on each page here: a grid with fewest steps points to BFS, a capacity with items used once points to knapsack.",
    ],
  },
  {
    title: "Quiz yourself",
    desc: "Recalling something sticks better than rereading it.",
    items: [
      "Answer the check question on each page before revealing it.",
      "Explain the key step in one sentence, such as: pick a pivot, move smaller items left and larger items right.",
    ],
  },
  {
    title: "Practice out loud",
    desc: "In an interview you explain your thinking while you code.",
    items: [
      "Talk through the approach and its complexity before writing code.",
      "Practice with a friend, or record yourself and listen back.",
    ],
  },
];

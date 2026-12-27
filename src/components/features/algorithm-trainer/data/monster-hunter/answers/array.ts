import type { MonsterHunterAnswer } from "./types";

export const arrayAnswers: Record<string, MonsterHunterAnswer> = {
  "Two Sum": {
    aliases: { two_sum: "forge_price_pair" },
    implementation: `def forge_price_pair(arr, target):
    """Slots of two materials whose values add up to the forge price, or []."""
    n = len(arr)
    for i in range(n):
        for j in range(i + 1, n):
            if arr[i] + arr[j] == target:
                return [i, j]
    return []
`,
    example: `values = [4, 7, 2, 9]
  forge price = 13
  i = 0, j = 1: 4 + 7 = 11
  i = 0, j = 2: 4 + 2 = 6
  i = 0, j = 3: 4 + 9 = 13, found; the remaining pairs are never checked
forge_price_pair(values, 13) -> [0, 3]
  forge price = 9: pairs (0,1)=11, (0,2)=6, (0,3)=13, then (1,2)=9
forge_price_pair(values, 9) -> [1, 2]
forge_price_pair(values, 100) -> []
`,
  },
  "Two Sum Dictionary": {
    aliases: { two_sum_dict: "material_pair_ledger" },
    implementation: `def material_pair_ledger(arr, target):
    """Slots of two materials whose point values add up to target."""
    ledger = {}  # point value seen so far -> its slot in the item box
    for slot, points in enumerate(arr):
        partner = target - points
        if partner in ledger:
            return [ledger[partner], slot]
        ledger[points] = slot
    return []
`,
    example: `box = [2, 7, 11, 15]
  target = 9
  slot 0: points = 2, partner = 7 not in the ledger, record it: ledger = {2: 0}
  slot 1: points = 7, partner = 2 is in the ledger at slot 0
material_pair_ledger(box, 9) -> [0, 1]
material_pair_ledger(box, 100) -> []
`,
  },
  "Two Sum Two Pointers": {
    aliases: { two_sum_two_pointers: "find_bounty_pair" },
    implementation: `def find_bounty_pair(arr, target):
    """Original positions of two bounties that add up to target, or [] if none do."""
    # sort (reward, position) pairs so the original positions survive the sort
    pairs = sorted((value, i) for i, value in enumerate(arr))
    left, right = 0, len(pairs) - 1

    while left < right:
        reward = pairs[left][0] + pairs[right][0]
        if reward == target:
            i, j = pairs[left][1], pairs[right][1]
            return [min(i, j), max(i, j)]
        elif reward < target:
            left += 1  # too small: a bigger low bounty
        else:
            right -= 1  # too big: a smaller high bounty
    return []
`,
    example: `bounties = [8, 3, 5, 1]
  target = 9
  Sort (reward, original position) pairs so the answer can report original positions:
  pairs = [(1, 3), (3, 1), (5, 2), (8, 0)]
  left = 0, right = 3: 1 + 8 = 9, found original positions 3 and 0
find_bounty_pair(bounties, 9) -> [0, 3]  (bounties[0] + bounties[3] = 8 + 1)

board = [15, 2, 11, 7]
  left = 0, right = 3: 2 + 15 = 17 > 9, right moves left
  left = 0, right = 2: 2 + 11 = 13 > 9, right moves left
  left = 0, right = 1: 2 + 7 = 9, original positions 1 and 3
find_bounty_pair(board, 9) -> [1, 3]
find_bounty_pair(board, 100) -> []
`,
  },
  "Sliding Window": {
    aliases: { sliding_window: "best_hunting_stretch" },
    implementation: `def best_hunting_stretch(arr, k):
    """Largest total haul over any k consecutive days."""
    # No stretch of k days fits, so there is no total to report
    if not arr or k <= 0 or k > len(arr):
        return None

    stretch_haul = sum(arr[:k])
    best_haul = stretch_haul

    for day in range(k, len(arr)):
        # The oldest day leaves the stretch
        stretch_haul -= arr[day-k]
        # The new day enters it
        stretch_haul += arr[day]
        best_haul = max(best_haul, stretch_haul)

    return best_haul`,
    example: `hauls = [2, 1, 5, 1, 3, 2]
  k = 3, first stretch [2, 1, 5] = 8, best = 8
  day 3: drop 2, add 1 -> [1, 5, 1] = 7, best = 8
  day 4: drop 1, add 3 -> [5, 1, 3] = 9, best = 9
  day 5: drop 5, add 2 -> [1, 3, 2] = 6, best = 9
best_hunting_stretch(hauls, 3) -> 9
best_hunting_stretch([], 3) -> None
  No days were logged, so no stretch fits.
best_hunting_stretch([-2, 0], 1) -> 0
`,
  },
  "Two Pointers": {
    aliases: {
      two_pointers_opposite: "sweep_from_both_ends",
      two_pointers_same_direction: "sweep_out_duplicates",
    },
    implementation: `def sweep_from_both_ends(arr, target):
    """Two hunters start at opposite ends of a sorted list and close in on a pair summing to target."""
    left, right = 0, len(arr) - 1

    while left < right:
        pair_sum = arr[left] + arr[right]
        if pair_sum == target:
            return [left, right]
        elif pair_sum < target:
            left += 1  # Too small: the left hunter steps right
        else:
            right -= 1  # Too big: the right hunter steps left

    return []

def sweep_out_duplicates(arr):
    """A slow hunter keeps the unique values while a fast hunter scans ahead, in place."""
    if not arr:
        return 0

    slow = 0
    for fast in range(1, len(arr)):
        if arr[fast] != arr[slow]:
            slow += 1
            arr[slow] = arr[fast]

    return slow + 1
`,
    example: `  Opposite ends: a pair of values with a given sum in a sorted list
values = [1, 3, 4, 6, 9]
  target = 10
  left = 0, right = 4: 1 + 9 = 10, found right away
sweep_from_both_ends(values, 10) -> [0, 4]
  target = 7
  left = 0, right = 4: 1 + 9 = 10 > 7, so the right hunter steps left
  left = 0, right = 3: 1 + 6 = 7, found
sweep_from_both_ends(values, 7) -> [0, 3]
sweep_from_both_ends(values, 100) -> []

  Same direction: remove duplicates from a sorted list in place
drops = [2, 2, 3, 3, 3, 7]
  slow marks the end of the unique part; fast scans ahead
  fast = 1: 2 = drops[slow], skip
  fast = 2: 3 is new, slow = 1, drops[1] = 3
  fast = 3, 4: 3 again, skip
  fast = 5: 7 is new, slow = 2, drops[2] = 7
sweep_out_duplicates(drops) -> 3
list(drops) -> [2, 3, 7, 3, 3, 7]  (only the first 3 slots matter; the tail keeps old values)
`,
  },
  "Prefix Sums": {
    aliases: { prefix_sums: "haul_running_totals" },
    implementation: `def haul_running_totals(arr):
    """totals[i] is the haul of the first i days, so any stretch is one subtraction."""
    n = len(arr)
    totals = [0] * (n + 1)
    for i in range(n):
        totals[i + 1] = totals[i] + arr[i]
    return totals
`,
    example: `hauls = [3, 1, 4, 1, 5]
haul_running_totals(hauls) -> [0, 3, 4, 8, 9, 14]
  totals[1] = 0 + 3, totals[2] = 3 + 1, totals[3] = 4 + 4, totals[4] = 8 + 1, totals[5] = 9 + 5

totals = haul_running_totals(hauls)
  Haul of days 1..3 = 1 + 4 + 1 is totals[4] minus totals[1]
int(totals[4] - totals[1]) -> 6
`,
  },
  "Kadane's Algorithm": {
    aliases: {
      kadanes_algorithm: "best_hunting_streak",
      kadanes_algorithm_simple: "best_hunting_streak_total",
    },
    implementation: `def best_hunting_streak(arr):
    """Largest total haul over consecutive zones, and the zones in that streak."""
    if not arr:
        return 0, []

    streak_haul = best_haul = arr[0]
    start = end = streak_start = 0

    for i in range(1, len(arr)):
        # Restart the streak here if this zone alone beats extending it
        if arr[i] > streak_haul + arr[i]:
            streak_haul = arr[i]
            streak_start = i
        else:
            streak_haul = streak_haul + arr[i]

        if streak_haul > best_haul:
            best_haul = streak_haul
            start = streak_start
            end = i

    return best_haul, arr[start:end+1]

def best_hunting_streak_total(arr):
    """Only the largest total haul over consecutive zones."""
    if not arr:
        return 0

    streak_haul = best_haul = arr[0]

    for haul in arr[1:]:
        streak_haul = max(haul, streak_haul + haul)
        best_haul = max(best_haul, streak_haul)

    return best_haul`,
    example: `hauls = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
  each value is materials gathered minus supplies used in one zone
  start with streak = best = -2
  i  haul  streak  best  streak so far
  1    1      1       1   [1]        (1 > -2 + 1, restart at zone 1)
  2   -3     -2       1   [1]
  3    4      4       4   [4]        (4 > -2 + 4, restart at zone 3)
  4   -1      3       4   [4]
  5    2      5       5   [4, -1, 2]
  6    1      6       6   [4, -1, 2, 1]
  7   -5      1       6   [4, -1, 2, 1]
  8    4      5       6   [4, -1, 2, 1]
best_hunting_streak(hauls) -> (6, [4, -1, 2, 1])
best_hunting_streak_total(hauls) -> 6
best_hunting_streak([-3, -1, -2]) -> (-1, [-1])
  Every zone costs supplies, so the best streak is the single least costly zone.
`,
  },
  Quickselect: {
    aliases: { quickselect: "kth_smallest_monster" },
    implementation: `import random


def kth_smallest_monster(arr, k):
    """The kth smallest recorded monster size, without sorting the whole list."""
    def partition(left, right, pivot_idx):
        pivot_size = arr[pivot_idx]
        # move the pivot to the end
        arr[pivot_idx], arr[right] = arr[right], arr[pivot_idx]

        # smaller monsters go to the left
        store_idx = left
        for i in range(left, right):
            if arr[i] < pivot_size:
                arr[store_idx], arr[i] = arr[i], arr[store_idx]
                store_idx += 1

        # move the pivot to its final slot
        arr[right], arr[store_idx] = arr[store_idx], arr[right]
        return store_idx

    def select(left, right, k_smallest):
        if left == right:
            return arr[left]

        pivot_idx = random.randint(left, right)
        pivot_idx = partition(left, right, pivot_idx)

        if k_smallest == pivot_idx:
            return arr[k_smallest]
        # continue only into the side that holds the target slot
        elif k_smallest < pivot_idx:
            return select(left, pivot_idx - 1, k_smallest)
        else:
            return select(pivot_idx + 1, right, k_smallest)

    return select(0, len(arr) - 1, k - 1)
`,
    example: `  The pivot is random; seeding the generator makes this run repeatable.
random.seed(2)
sizes = [3, 2, 1, 5, 4]
  k = 2, so the target slot is 1 (the 2nd smallest monster once sorted)
  range [0, 4], pivot 3: smaller sizes go left, giving [2, 1, 3, 5, 4], pivot lands at 2
    1 < 2, keep only the left part
  range [0, 1], pivot 2 gives [1, 2, 3, 5, 4], pivot lands at 1, the target
kth_smallest_monster(sizes, 2) -> 2
list(sizes) -> [1, 2, 3, 5, 4]  (partly reordered in place)
  Other seeds pick other pivots, but the result is always 2.
kth_smallest_monster([7, 2, 9, 4, 1], 2) -> 2
  Only one side is searched each time, so the expected time is O(n), unlike quicksort's O(n log n).
`,
  },
  "Floyd Cycle Detection": {
    aliases: {
      ListNode: "Clearing",
      has_cycle: "patrol_loops",
      find_cycle_start: "find_loop_start",
    },
    implementation: `class Clearing:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def patrol_loops(head):
    """Phase 1: the fast scout gains one clearing a turn, so it meets the slow one inside a loop."""
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False


def find_loop_start(head):
    """Phase 2: return the clearing where the loop begins, or None if the patrol ends."""
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            # From the meeting clearing and from the start, the loop start is the
            # same number of steps away, so move both one clearing at a time
            slow = head
            while slow is not fast:
                slow = slow.next
                fast = fast.next
            return slow
    return None


# Clearing 1 -> 2 -> 3 -> 4 -> 5 -> back to 3
route = [Clearing(v) for v in range(1, 6)]
for here, there in zip(route, route[1:]):
    here.next = there
route[-1].next = route[2]
print(patrol_loops(route[0]), find_loop_start(route[0]).val)  # True 3
`,
    example: `clearings = [Clearing(v) for v in range(1, 6)]
for here, there in zip(clearings, clearings[1:]):
    here.next = there
clearings[4].next = clearings[2]
head = clearings[0]
  Patrol: 1 -> 2 -> 3 -> 4 -> 5 -> back to 3

patrol_loops(head) -> True
  Phase 1 (slow scout, fast scout):
  start   (1, 1)
  turn 1  (2, 3)
  turn 2  (3, 5)
  turn 3  (4, 4)   they meet at clearing 4, so the patrol loops

find_loop_start(head).val -> 3
  Phase 2: the slow scout goes back to 1, the fast scout stays at 4
  (1, 4), then (2, 5), then (3, 3): they meet at clearing 3, the place to lay a trap

dead_end = Clearing(1, Clearing(2, Clearing(3)))
patrol_loops(dead_end) -> False
find_loop_start(dead_end) -> None
`,
  },
  Memoization: {
    aliases: { fibonacci: "nest_count" },
    implementation: `def nest_count(n, memo=None):
    """Hatchlings in season n: the counts of the two seasons before, added together."""
    # A default of {} would be one ledger shared by every call; open a new one per top level call
    if memo is None:
        memo = {}
    if n in memo:
        return memo[n]  # already written in the ledger
    if n <= 1:
        return n
    memo[n] = nest_count(n-1, memo) + nest_count(n-2, memo)
    return memo[n]
`,
    example: `nest_count(5, {}) -> 5
  Calls in order (indented by depth):
    season(5)
      season(4)
        season(3)
          season(2)
            season(1) base 1
            season(0) base 0
          season(2) written 1
          season(1) base 1
        season(3) written 2
        season(2) ledger hit 1
      season(4) written 3
      season(3) ledger hit 2
    season(5) written 5
  The ledger ends as {2: 1, 3: 2, 4: 3, 5: 5}. Without it, season 5 would take 15 calls instead of 9.

nest_count(50) -> 12586269025
  Fast because each season from 2 to 50 is counted only once.
nest_count(0) -> 0
`,
  },
  "Bit Manipulation": {
    aliases: { BitManipulation: "ItemBoxFlags" },
    implementation: `class ItemBoxFlags:
    """Bit i of the box value is 1 when material i is in the item box."""

    @staticmethod
    def get_bit(num, i):
        return (num & (1 << i)) != 0

    @staticmethod
    def set_bit(num, i):
        return num | (1 << i)

    @staticmethod
    def clear_bit(num, i):
        return num & ~(1 << i)

    @staticmethod
    def toggle_bit(num, i):
        return num ^ (1 << i)

    @staticmethod
    def count_set_bits(num):
        # A negative number has infinitely many 1 bits in two's complement,
        # and num >>= 1 would stay at -1 forever
        if num < 0:
            raise ValueError("num must be non negative")
        stocked = 0
        while num:
            stocked += num & 1
            num >>= 1
        return stocked
`,
    example: `  Box value 5, which is 0101 in binary: materials 0 and 2 are in the box
ItemBoxFlags.get_bit(5, 1) -> False
  0101 AND 0010 = 0000, so material 1 is missing
ItemBoxFlags.get_bit(5, 2) -> True
  0101 AND 0100 = 0100, not zero
ItemBoxFlags.set_bit(5, 1) -> 7
  0101 OR 0010 = 0111, material 1 is stored
ItemBoxFlags.clear_bit(7, 0) -> 6
  0111 AND NOT 0001 = 0111 AND 1110 = 0110, material 0 is used up
ItemBoxFlags.toggle_bit(6, 3) -> 14
  0110 XOR 1000 = 1110, material 3 flips in
ItemBoxFlags.count_set_bits(14) -> 3
  1110: low bit 0, then 1, 1, 1, so three materials are stocked
`,
  },
  "Matrix Operations": {
    aliases: {
      add_matrices: "add_ledgers",
      multiply_matrices: "multiply_ledgers",
      transpose: "flip_ledger",
    },
    implementation: `def add_ledgers(a, b):
    """Add two camp supply ledgers cell by cell."""
    if len(a) != len(b) or len(a[0]) != len(b[0]):
        raise ValueError("Matrices must have the same dimensions")

    return [[a[i][j] + b[i][j] for j in range(len(a[0]))] for i in range(len(a))]

def multiply_ledgers(a, b):
    """Cell (i, j) is row i of a times column j of b."""
    if len(a[0]) != len(b):
        raise ValueError("Number of columns in first matrix must equal number of rows in second matrix")

    result = [[0 for _ in range(len(b[0]))] for _ in range(len(a))]
    for i in range(len(a)):
        for j in range(len(b[0])):
            for k in range(len(b)):
                result[i][j] += a[i][k] * b[k][j]
    return result

def flip_ledger(matrix):
    """Rows become columns."""
    return [[matrix[j][i] for j in range(len(matrix))] for i in range(len(matrix[0]))]


camp_a = [[1, 2], [3, 4]]
camp_b = [[5, 6], [7, 8]]
print(add_ledgers(camp_a, camp_b))  # [[6, 8], [10, 12]]
print(multiply_ledgers(camp_a, camp_b))  # [[19, 22], [43, 50]]
print(flip_ledger(camp_a))  # [[1, 3], [2, 4]]
`,
    example: `a = [[1, 2], [3, 4]]
b = [[5, 6], [7, 8]]

  add_ledgers adds matching supply counts
  [1, 2]   [5, 6]   [ 6,  8]
  [3, 4] + [7, 8] = [10, 12]
add_ledgers(a, b) -> [[6, 8], [10, 12]]

  multiply_ledgers: cell (i, j) is row i of a times column j of b
  [1, 2]   [5, 6]   [1*5 + 2*7, 1*6 + 2*8]   [19, 22]
  [3, 4] x [7, 8] = [3*5 + 4*7, 3*6 + 4*8] = [43, 50]
multiply_ledgers(a, b) -> [[19, 22], [43, 50]]

  flip_ledger: rows become columns
  [1, 2]    [1, 3]
  [3, 4] -> [2, 4]
flip_ledger(a) -> [[1, 3], [2, 4]]
flip_ledger([[1, 2, 3], [4, 5, 6]]) -> [[1, 4], [2, 5], [3, 6]]  (works on any shape)
`,
  },
  "Matrix Traversal": {
    aliases: { matrix_traversal: "sweep_by_rows", matrix_traversal_columnwise: "sweep_by_columns" },
    implementation: `def sweep_by_rows(matrix):
    """Survey every square of the hunting ground, row by row."""
    if not matrix or not matrix[0]:
        return []

    rows = len(matrix)
    cols = len(matrix[0])
    survey = []

    for i in range(rows):
        for j in range(cols):
            survey.append(matrix[i][j])

    return survey

def sweep_by_columns(matrix):
    """Survey every square of the hunting ground, column by column."""
    if not matrix or not matrix[0]:
        return []

    rows = len(matrix)
    cols = len(matrix[0])
    survey = []

    for j in range(cols):
        for i in range(rows):
            survey.append(matrix[i][j])

    return survey
`,
    example: `ground = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
  [1, 2, 3]
  [4, 5, 6]
  [7, 8, 9]
sweep_by_rows(ground) -> [1, 2, 3, 4, 5, 6, 7, 8, 9]
sweep_by_columns(ground) -> [1, 4, 7, 2, 5, 8, 3, 6, 9]
sweep_by_columns([[1, 2, 3], [4, 5, 6]]) -> [1, 4, 2, 5, 3, 6]
sweep_by_rows([]) -> []
`,
  },
  "Matrix Traversal Recursive": {
    aliases: { traverse_matrix: "explore_map_zones" },
    implementation: `def explore_map_zones(matrix, row, col, visited):
    """Record each zone on first entry, then try up, down, left and right, going deep first."""
    rows = len(matrix)
    cols = len(matrix[0]) if rows else 0

    # off the map, or already explored
    if row < 0 or row >= rows or col < 0 or col >= cols:
        return
    if visited[row][col]:
        return

    print(matrix[row][col], end=" ")
    visited[row][col] = True

    explore_map_zones(matrix, row - 1, col, visited)  # up
    explore_map_zones(matrix, row + 1, col, visited)  # down
    explore_map_zones(matrix, row, col - 1, visited)  # left
    explore_map_zones(matrix, row, col + 1, visited)  # right

zone_map = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]
explored = [[False for _ in range(len(zone_map[0]))] for _ in range(len(zone_map))]
print("Exploration order:")
explore_map_zones(zone_map, 0, 0, explored)
`,
    example: `zone_map = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
explored = [[False] * 3 for _ in range(3)]
  explore_map_zones prints each zone; to check them, collect the printed zones in a list
log = []
print = lambda zone, end="\\n": log.append(zone)
explore_map_zones(zone_map, 0, 0, explored)

  It records a zone, then tries up, down, left and right in that order,
  going as deep as it can before backing up:
  (0,0) 1, then down to (1,0) 4, then down to (2,0) 7
  (2,0): up is explored, down and left are off the map, so right to (2,1) 8
  (2,1): up to (1,1) 5, then up to (0,1) 2
  (0,1): up is off the map, down and left are explored, so right to (0,2) 3
  (0,2): down to (1,2) 6, then down to (2,2) 9
  every zone is explored, and the calls unwind
list(log) -> [1, 4, 7, 8, 5, 2, 3, 6, 9]
  Printed output: 1 4 7 8 5 2 3 6 9
`,
  },
  "Matrix Spiral Traversal": {
    aliases: { spiral_traversal: "sweep_map_spiral" },
    implementation: `def sweep_map_spiral(matrix):
    """Sweep a grid map in a spiral as four walls close in."""
    if not matrix or not matrix[0]:
        return []

    route = []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1

    while top <= bottom and left <= right:
        # Top row, then move the top wall down
        for j in range(left, right + 1):
            route.append(matrix[top][j])
        top += 1

        # Right column, then move the right wall in
        for i in range(top, bottom + 1):
            route.append(matrix[i][right])
        right -= 1

        if top <= bottom:
            # Bottom row, read backward
            for j in range(right, left - 1, -1):
                route.append(matrix[bottom][j])
            bottom -= 1

        if left <= right:
            # Left column, read upward
            for i in range(bottom, top - 1, -1):
                route.append(matrix[i][left])
            left += 1

    return route


area_map = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12],
]
print("Sweep route:", sweep_map_spiral(area_map))
`,
    example: `area_map = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]
  [ 1,  2,  3,  4]
  [ 5,  6,  7,  8]
  [ 9, 10, 11, 12]
  first lap: top row 1 2 3 4 (top = 1), right column 8 12 (right = 2),
    a row is left, so bottom row 11 10 9 (bottom = 1),
    a column is left, so left column 5 (left = 1)
  second lap: top row 6 7 (top = 2), the right column has no rows left (right = 1),
    top > bottom, so the bottom row is skipped, and the left column has no rows left (left = 2)
  now top > bottom, so the walls have crossed and the sweep stops
sweep_map_spiral(area_map) -> [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]
sweep_map_spiral([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]]) -> [1, 2, 3, 4, 8, 12, 16, 15, 14, 13, 9, 5, 6, 7, 11, 10]
sweep_map_spiral([[1], [2], [3]]) -> [1, 2, 3]
sweep_map_spiral([]) -> []
`,
  },
  "Matrix Spiral Recursive": {
    aliases: { spiral_traversal: "sweep_map_rings" },
    implementation: `def sweep_map_rings(matrix, start_row, end_row, start_col, end_col, result=None):
    """Clear a grid map ring by ring from the outer edge inward."""
    # Every ring appends to the same list, so nothing is copied between levels
    if result is None:
        result = []
    if start_row > end_row or start_col > end_col:
        return result

    # Top edge, left to right
    for col in range(start_col, end_col + 1):
        result.append(matrix[start_row][col])

    # Right edge, top to bottom
    for row in range(start_row + 1, end_row + 1):
        result.append(matrix[row][end_col])

    # Bottom edge, right to left, if it is a separate row
    if start_row < end_row:
        for col in range(end_col - 1, start_col - 1, -1):
            result.append(matrix[end_row][col])

    # Left edge, bottom to top, if it is a separate column
    if start_col < end_col:
        for row in range(end_row - 1, start_row, -1):
            result.append(matrix[row][start_col])

    # Sweep the inner rectangle next
    return sweep_map_rings(matrix, start_row + 1, end_row - 1, start_col + 1, end_col - 1, result)

hunting_grounds = [
    [1,  2,  3,  4],
    [5,  6,  7,  8],
    [9,  10, 11, 12],
    [13, 14, 15, 16]
]

print(sweep_map_rings(hunting_grounds, 0, len(hunting_grounds) - 1, 0, len(hunting_grounds[0]) - 1))`,
    example: `grounds = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]]
  [ 1,  2,  3,  4]
  [ 5,  6,  7,  8]
  [ 9, 10, 11, 12]
  [13, 14, 15, 16]
  outer ring (rows 0..3, columns 0..3):
    top 1 2 3 4, right 8 12 16, bottom 15 14 13, left 9 5
  inner ring (rows 1..2, columns 1..2):
    top 6 7, right 11, bottom 10, left edge has nothing between the top and bottom rows
  next call has rows 2..1, an empty rectangle, so it returns the list as it is
sweep_map_rings(grounds, 0, 1, 0, 1) -> [1, 2, 6, 5]
sweep_map_rings(grounds, 0, 3, 0, 3) -> [1, 2, 3, 4, 8, 12, 16, 15, 14, 13, 9, 5, 6, 7, 11, 10]
sweep_map_rings([[1, 2, 3], [4, 5, 6]], 0, 1, 0, 2) -> [1, 2, 3, 6, 5, 4]
`,
  },
  "Matrix Chain Multiplication": {
    aliases: {
      matrix_chain_order: "plan_table_chain",
      print_optimal_parenthesization: "write_table_order",
    },
    implementation: `def plan_table_chain(p: list[int]) -> tuple[list[list[int]], list[list[int]]]:
    """
    Plan the cheapest order to multiply a chain of research tables.

    Table i (counting from 1) is p[i-1] by p[i]. Returns m, the fewest scalar
    multiplications for each run of tables, and s, the best split for each run.
    """
    n = len(p) - 1
    m = [[0] * n for _ in range(n)]  # fewest multiplications
    s = [[0] * n for _ in range(n)]  # best split points

    for l in range(2, n + 1):  # l is the length of the run of tables
        for i in range(n - l + 1):
            j = i + l - 1
            m[i][j] = float('inf')

            for k in range(i, j):
                cost = m[i][k] + m[k + 1][j] + p[i] * p[k + 1] * p[j + 1]
                if cost < m[i][j]:
                    m[i][j] = cost
                    s[i][j] = k

    return m, s

def write_table_order(s: list[list[int]], i: int, j: int) -> str:
    """Write out the best grouping of tables i to j from the split points."""
    if i == j:
        return f"A{i + 1}"
    else:
        return f"({write_table_order(s, i, s[i][j])} x {write_table_order(s, s[i][j] + 1, j)})"

shapes = [10, 30, 5, 60]
costs, splits = plan_table_chain(shapes)
print(f"Fewest multiplications: {costs[0][2]}")
print(f"Best order: {write_table_order(splits, 0, 2)}")
`,
    example: `shapes = [10, 30, 5, 60]
  Research tables: A1 is 10x30, A2 is 30x5, A3 is 5x60

  (A1 x A2) x A3 = 10*30*5 + 10*5*60 = 1500 + 3000 = 4500
  A1 x (A2 x A3) = 30*5*60 + 10*30*60 = 9000 + 18000 = 27000

m = plan_table_chain(shapes)[0]
s = plan_table_chain(shapes)[1]
list(m) -> [[0, 1500, 4500], [0, 0, 9000], [0, 0, 0]]
plan_table_chain(shapes)[0][0][2] -> 4500  (fewest multiplications)
plan_table_chain(shapes)[1][0][2] -> 1  (split after A2)
write_table_order(s, 0, 2) -> "((A1 x A2) x A3)"
`,
  },
  "Matrix Exponentiation": {
    aliases: { matrix_multiply: "combine_seasons", matrix_exponentiation: "project_herd" },
    implementation: `def combine_seasons(a, b):
    """Apply two seasonal transition matrices one after the other."""
    n = len(a)
    result = [[0] * n for _ in range(n)]
    for i in range(n):
        for j in range(n):
            for k in range(n):
                result[i][j] += a[i][k] * b[k][j]
    return result

def project_herd(matrix, power):
    """Transition matrix for power seasons, by repeated squaring."""
    n = len(matrix)

    if power == 0:
        # Zero seasons: the herd is unchanged (identity matrix)
        return [[1 if i == j else 0 for j in range(n)] for i in range(n)]
    if power == 1:
        return matrix

    if power % 2 == 0:
        # Even number of seasons: square the projection for half as many
        half = project_herd(matrix, power // 2)
        return combine_seasons(half, half)
    else:
        # Odd number of seasons: square the half, then one more season
        half = project_herd(matrix, (power - 1) // 2)
        return combine_seasons(combine_seasons(half, half), matrix)

# Example: five seasons of the herd's transition
season = [[1, 1], [1, 0]]
for row in project_herd(season, 5):
    print(row)
`,
    example: `season = [[1, 1], [1, 0]]
  power = 5 is odd: project 2 seasons, square it for 4, then apply one more season
  power = 2 is even: take 1 season (the matrix itself) and square it
    S^2 = [[2, 1], [1, 1]]
    S^4 = S^2 x S^2 = [[5, 3], [3, 2]]
    S^5 = S^4 x S = [[8, 5], [5, 3]]
project_herd(season, 5) -> [[8, 5], [5, 3]]
  Three calls to combine_seasons in total, where applying one season at a time takes four.
  The entries are Fibonacci numbers: S^p = [[fib(p + 1), fib(p)], [fib(p), fib(p - 1)]]
project_herd(season, 10) -> [[89, 55], [55, 34]]
project_herd(season, 0) -> [[1, 0], [0, 1]]
combine_seasons(season, season) -> [[2, 1], [1, 1]]
`,
  },
  "Stack Sort": {
    aliases: { Stack: "SupplyCrate", stack_sort: "two_crate_sort" },
    implementation: `class SupplyCrate:
    """A crate where only the top item can be touched."""

    def __init__(self):
        self.items = []

    def push(self, item):
        self.items.append(item)

    def pop(self):
        if not self.is_empty():
            return self.items.pop()
        return None

    def peek(self):
        if not self.is_empty():
            return self.items[-1]
        return None

    def is_empty(self):
        return len(self.items) == 0

def two_crate_sort(arr):
    """Sort materials using only two crates."""
    input_crate = SupplyCrate()
    output_crate = SupplyCrate()

    # Load every material into the input crate
    for num in arr:
        input_crate.push(num)

    while not input_crate.is_empty():
        # Take the top material from the input crate
        held = input_crate.pop()

        # Move smaller materials back to the input crate, so the
        # output crate keeps its smallest material on top
        while not output_crate.is_empty() and output_crate.peek() < held:
            input_crate.push(output_crate.pop())

        output_crate.push(held)

    # Unloading the output crate now gives ascending order
    result = []
    while not output_crate.is_empty():
        result.append(output_crate.pop())

    return result
`,
    example: `two_crate_sort([3, 1, 2]) -> [1, 2, 3]
  input = [3, 1, 2] (top is on the right), output = []

  The output crate stays in order, largest at the bottom. Take from input.
  While the top of output is smaller, move it back to input, then place.

  take 2                     input [3, 1]     output [2]
  take 1                     input [3]        output [2, 1]
  take 3, move 1 and 2 back  input [1, 2]     output [3]
  take 2                     input [1]        output [3, 2]
  take 1                     input []         output [3, 2, 1]

  Unloading output now gives ascending order.

two_crate_sort([5, 2, 8, 1, 9]) -> [1, 2, 5, 8, 9]
two_crate_sort([]) -> []
`,
  },
};

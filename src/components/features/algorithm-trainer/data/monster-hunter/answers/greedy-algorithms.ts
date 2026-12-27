import type { MonsterHunterAnswer } from "./types";

export const greedyAlgorithmsAnswers: Record<string, MonsterHunterAnswer> = {
  "Activity Selection": {
    aliases: { activity_selection: "pick_most_quests" },
    implementation: `def pick_most_quests(activities):
    """Pick the most quests (start, end) one hunter can finish without overlap."""
    if not activities:
        return []
    # Sort a copy by end time, so the caller's quest board is left as it was
    activities = sorted(activities, key=lambda x: x[1])

    taken = [activities[0]]
    free_at = activities[0][1]

    for i in range(1, len(activities)):
        if activities[i][0] >= free_at:
            taken.append(activities[i])
            free_at = activities[i][1]

    return taken
`,
    example: `pick_most_quests([(1, 4), (3, 5), (0, 6), (5, 7), (3, 8), (5, 9), (6, 10), (8, 11)]) -> [(1,4),(5,7),(8,11)]
  The board is already sorted by end time. Take (1, 4); the hunter is free at 4
    (3, 5):  3 < 4, skip
    (0, 6):  0 < 4, skip
    (5, 7):  5 >= 4, take it; free at 7
    (3, 8):  3 < 7, skip
    (5, 9):  5 < 7, skip
    (6, 10): 6 < 7, skip
    (8, 11): 8 >= 7, take it; free at 11
  Result: 3 quests

pick_most_quests([(5, 9), (1, 2), (3, 4)]) -> [(1,2),(3,4),(5,9)]
  Sorting by end time puts (1, 2) first; the other two follow without overlap.
`,
  },
  "Fractional Knapsack": {
    aliases: { fractional_knapsack: "pack_pouch" },
    implementation: `def pack_pouch(values, weights, capacity):
    """Fill the pouch with the most valuable materials, splitting the last one if needed."""
    # Value per unit of weight for each material
    # A material that weighs nothing is free to carry, so it goes first
    ratios = [(v / w if w else float('inf'), v, w) for v, w in zip(values, weights)]
    ratios.sort(reverse=True)

    haul_value = 0
    room_left = capacity

    for ratio, value, weight in ratios:
        if room_left >= weight:
            # The whole material fits
            haul_value += value
            room_left -= weight
        else:
            # Carve off just enough to fill the pouch
            haul_value += ratio * room_left
            break

    return haul_value
`,
    example: `pack_pouch([60, 100, 120], [10, 20, 30], 50) -> 240.0
  value per weight: ore 60/10 = 6, honey 100/20 = 5, bone 120/30 = 4
  Pack the best ratio first:
    ore: all 10 fits, value 60, room left 40
    honey: all 20 fits, value 100, room left 20
    bone: only 20 of 30 fits, carve off 2/3 of it: value 4 * 20 = 80
  Result: 60 + 100 + 80 = 240.0

  This greedy is optimal only because materials can be split. With whole materials
  only (0/1 knapsack), honey and bone give 220 while greedy's ore and honey give 160.

pack_pouch([60, 100], [10, 20], 100) -> 160
  Everything fits, so nothing is carved and the total stays an integer.
`,
  },
  "Huffman Coding": {
    aliases: {
      HuffmanNode: "SignalNode",
      build_huffman_tree: "build_signal_tree",
      assign_codes: "assign_signals",
    },
    implementation: `import heapq
from itertools import count


class SignalNode:
    def __init__(self, char, freq):
        self.char = char
        self.freq = freq
        self.left = None
        self.right = None

def build_signal_tree(char_freq):
    """Merge the two rarest sightings again and again into one code tree."""
    # The counter breaks ties, so two nodes are never compared directly
    if not char_freq:
        return None
    order = count()
    heap = [(freq, next(order), SignalNode(monster, freq)) for monster, freq in char_freq.items()]
    heapq.heapify(heap)

    while len(heap) > 1:
        freq1, _, rarest = heapq.heappop(heap)
        freq2, _, next_rarest = heapq.heappop(heap)
        joined = SignalNode(None, freq1 + freq2)
        joined.left = rarest
        joined.right = next_rarest
        heapq.heappush(heap, (freq1 + freq2, next(order), joined))

    return heap[0][2]

def assign_signals(node, code='', codes=None):
    """Read each monster's signal from its path: 0 for left, 1 for right."""
    if codes is None:
        codes = {}
    if node is not None:
        if node.char is not None:
            # A tree with one monster is just a leaf; give it "0" so it still has a signal
            codes[node.char] = code or '0'
        assign_signals(node.left, code + '0', codes)
        assign_signals(node.right, code + '1', codes)
    return codes`,
    example: `root = build_signal_tree({"Rathalos": 5, "Rathian": 2, "Kirin": 1, "Tigrex": 1})
  Always join the two rarest. The first one popped becomes the left child.
    Kirin(1) + Tigrex(1)  -> 2
    Rathian(2) + 2        -> 4
    4 + Rathalos(5)       -> 9

               9
            0/   \\1
            4    Rathalos
          0/ \\1
     Rathian  2
            0/ \\1
        Kirin   Tigrex

  The root holds the total number of sightings, 9.
assign_signals(root) -> {"Rathian": "00", "Kirin": "010", "Tigrex": "011", "Rathalos": "1"}
  The most common monster, Rathalos, gets one bit. Total bits:
  5*1 + 2*2 + 1*3 + 1*3 = 15, against 18 for a fixed 2 bit code.

assign_signals(build_signal_tree({"Kirin": 3})) -> {"Kirin": "0"}
  With a single monster the root is a leaf. Its path is empty, so it gets "0" to still take one bit.
build_signal_tree({}) -> None
`,
  },
  "Job Scheduling": {
    aliases: { job_scheduling: "book_quest_days" },
    implementation: `def book_quest_days(jobs):
    """jobs is a list of (deadline, reward); every quest takes one day."""
    last_day = max((deadline for deadline, _ in jobs), default=0)
    days = [None] * (last_day + 1)
    total_reward = 0

    # Take the richest quests first
    for deadline, reward in sorted(jobs, key=lambda job: job[1], reverse=True):
        # Book each quest on the latest free day at or before its deadline
        for t in range(deadline, 0, -1):
            if days[t] is None:
                days[t] = (deadline, reward)
                total_reward += reward
                break

    return total_reward, [quest for quest in days[1:] if quest is not None]
`,
    example: `book_quest_days([(2, 100), (1, 19), (2, 27), (1, 25), (3, 15)]) -> (142, [(2,27),(2,100),(3,15)])
  Quests A to E are (deadline, reward), each taking one day.
  Sorted by reward: A (2, 100), C (2, 27), D (1, 25), B (1, 19), E (3, 15)
    A (2, 100): latest free day at or before 2 is day 2, book it
    C (2, 27):  day 2 is booked, day 1 is free, book it
    D (1, 25):  day 1 is booked, no earlier day, drop it
    B (1, 19):  day 1 is booked, drop it
    E (3, 15):  day 3 is free, book it
  Plan: day 1 = C (2, 27), day 2 = A (2, 100), day 3 = E (3, 15)
  Total reward: 100 + 27 + 15 = 142

book_quest_days([]) -> (0, [])
`,
  },
  "Interval Scheduling": {
    aliases: { weighted_interval_scheduling: "plan_quests" },
    implementation: `from bisect import bisect_right


def plan_quests(intervals):
    """Pick quests that do not overlap with the largest total reward.

    intervals is a list of (start, end, reward). Quests that only touch,
    such as (1, 3) and (3, 5), do not overlap. Returns (best_reward, chosen).
    """
    quests = sorted(intervals, key=lambda quest: quest[1])
    ends = [end for _, end, _ in quests]
    n = len(quests)
    best = [0] * (n + 1)  # best[i] = best reward using only the first i quests

    for i, (start, end, reward) in enumerate(quests, 1):
        # Quests that end by this start time are the ones that can come before it
        compatible = bisect_right(ends, start, 0, i - 1)
        best[i] = max(best[i - 1], reward + best[compatible])

    # Walk back through the table to recover which quests were taken
    chosen, i = [], n
    while i > 0:
        start, end, reward = quests[i - 1]
        compatible = bisect_right(ends, start, 0, i - 1)
        if reward + best[compatible] >= best[i - 1]:
            chosen.append(quests[i - 1])
            i = compatible
        else:
            i -= 1
    return best[n], chosen[::-1]


quest_board = [(1, 4, 5), (3, 5, 1), (0, 6, 8), (4, 7, 4), (5, 9, 6), (8, 10, 3)]
print(plan_quests(quest_board))  # (12, [(1, 4, 5), (4, 7, 4), (8, 10, 3)])`,
    example: `quest_board = [(1, 4, 5), (3, 5, 1), (0, 6, 8), (4, 7, 4), (5, 9, 6), (8, 10, 3)]
plan_quests(quest_board) -> (12, [(1, 4, 5), (4, 7, 4), (8, 10, 3)])
  Sorted by end: (1,4,5) (3,5,1) (0,6,8) (4,7,4) (5,9,6) (8,10,3)
    i  quest      p  skip = best[i-1]  take = reward + best[p]  best[i]
    1  (1,4,5)    0        0               5 + 0 = 5              5
    2  (3,5,1)    0        5               1 + 0 = 1              5
    3  (0,6,8)    0        5               8 + 0 = 8              8
    4  (4,7,4)    1        8               4 + 5 = 9              9
    5  (5,9,6)    2        9               6 + 5 = 11             11
    6  (8,10,3)   4        11              3 + 9 = 12             12
  Walk back: quest 6 is taken (jump to 4), quest 4 is taken (jump to 1), quest 1 is taken (jump to 0)

plan_quests([(0, 10, 9), (0, 1, 1), (2, 3, 1)]) -> (9, [(0, 10, 9)])
  Greedy by earliest end would take the two short quests for a reward of 2.
  The table sees that the single long hunt is worth 9.

plan_quests([]) -> (0, [])
  An empty quest board earns nothing.
`,
  },
  "Hungarian Algorithm": {
    aliases: { hungarian_algorithm: "assign_hunters" },
    implementation: `def assign_hunters(cost_matrix):
    """Give each hunter (row) a different quest (column) at the lowest total cost.

    Returns assignment, where assignment[i] is the quest given to hunter i.
    This is the O(n^3) version that keeps a potential for every hunter (u)
    and quest (v), so reduced costs cost[i][j] - u[i] - v[j] never go
    below zero; the zero reduced cost cells are where hunters can be matched.
    """
    n = len(cost_matrix)
    INF = float("inf")
    u = [0] * (n + 1)
    v = [0] * (n + 1)
    match = [0] * (n + 1)  # match[j] is the hunter given quest j (1 based, 0 = none)
    way = [0] * (n + 1)

    for i in range(1, n + 1):
        # Add hunter i, then grow alternating paths until a free quest is found
        match[0] = i
        j0 = 0
        min_to = [INF] * (n + 1)
        used = [False] * (n + 1)
        while True:
            used[j0] = True
            i0 = match[j0]
            delta, j1 = INF, 0
            for j in range(1, n + 1):
                if not used[j]:
                    reduced = cost_matrix[i0 - 1][j - 1] - u[i0] - v[j]
                    if reduced < min_to[j]:
                        min_to[j], way[j] = reduced, j0
                    if min_to[j] < delta:
                        delta, j1 = min_to[j], j
            # Shift the potentials so at least one new zero appears
            for j in range(n + 1):
                if used[j]:
                    u[match[j]] += delta
                    v[j] -= delta
                else:
                    min_to[j] -= delta
            j0 = j1
            if match[j0] == 0:
                break
        # Flip the alternating path so hunter i gets a quest
        while j0:
            j1 = way[j0]
            match[j0] = match[j1]
            j0 = j1

    assignment = [0] * n
    for j in range(1, n + 1):
        assignment[match[j] - 1] = j - 1
    return assignment


# Example: three hunters, three quests
quest_costs = [
    [4, 1, 3],
    [2, 0, 5],
    [3, 2, 2]
]
assignment = assign_hunters(quest_costs)
print("Assignment:", assignment)  # [1, 0, 2]
print("Total cost:", sum(quest_costs[i][j] for i, j in enumerate(assignment)))  # 5
`,
    example: `costs = [[4, 1, 3], [2, 0, 5], [3, 2, 2]]
                quest 0  quest 1  quest 2
    hunter 0       4        1        3
    hunter 1       2        0        5
    hunter 2       3        2        2

  Add hunter 0: its cheapest quest is quest 1 (1) and it is free.
    hunter 0 takes quest 1; u = [1, 0, 0]
  Add hunter 1: it also wants quest 1 most (0), but hunter 0 holds it.
    delta 0 reaches quest 1 (held by hunter 0)
    delta 2 reaches quest 0, straight from hunter 1, and quest 0 is free
    hunter 1 takes quest 0, so hunter 0 keeps quest 1
  Add hunter 2: delta 2 reaches quest 2, which is free.
    hunter 2 takes quest 2
  Final potentials: u = [3, 2, 2], v = [0, -2, 0]
  Every matched cell has reduced cost 0, e.g. hunter 0, quest 1: 1 - 3 + 2 = 0.
  The potentials add up to 3 + 2 + 2 + 0 - 2 + 0 = 5, the optimal cost.

assign_hunters(costs) -> [1, 0, 2]
  Hunter 0 takes quest 1 (1), hunter 1 quest 0 (2), hunter 2 quest 2 (2)
  Total cost: 1 + 2 + 2 = 5

assign_hunters([[250, 400, 350], [400, 600, 350], [200, 400, 250]]) -> [1, 2, 0]
  A bigger ledger: total 400 + 350 + 200 = 950
`,
  },
  Greedy: {
    aliases: { activity_selection: "clear_most_quests" },
    implementation: `def clear_most_quests(activities):
    """Pick the most quests a hunter can clear, one at a time, as (start, end) pairs."""
    # Line quests up by the time they end
    by_end = sorted(activities, key=lambda x: x[1])

    cleared = []
    # Start before every quest, so quests with negative times still count
    free_at = float('-inf')

    for start, end in by_end:
        if start >= free_at:
            cleared.append((start, end))
            free_at = end

    return cleared


board = [(1, 3), (2, 5), (4, 6), (6, 8), (5, 9)]
print(f"Cleared quests: {clear_most_quests(board)}")
`,
    example: `clear_most_quests([(1, 3), (2, 5), (4, 6), (6, 8), (5, 9)]) -> [(1,3),(4,6),(6,8)]
  Clear the most quests from the board without being on two at once.
  Greedy choice: always take the quest that ends first. It leaves the most
  time for every other quest, so it is never worse than any other choice.

  Sorted by end time: (1,3) (2,5) (4,6) (6,8) (5,9)
    (1, 3): starts at 1, the hunter is free, take it, free at 3
    (2, 5): starts at 2 < 3, skip
    (4, 6): starts at 4 >= 3, take it, free at 6
    (6, 8): starts at 6 >= 6, take it, free at 8
    (5, 9): starts at 5 < 8, skip

clear_most_quests([(0, 2), (2, 4), (1, 3)]) -> [(0,2),(2,4)]
  (2, 4) starts exactly when (0, 2) ends, which counts as no overlap.
clear_most_quests([]) -> []

  Greedy fails when the locally best choice can block a better total: if
  quests pay different rewards, taking the earliest finish can miss the
  richest set. That is why a greedy rule needs a proof.
`,
  },
};

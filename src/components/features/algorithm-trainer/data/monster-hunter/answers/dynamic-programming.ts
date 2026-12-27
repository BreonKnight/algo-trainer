import type { MonsterHunterAnswer } from "./types";

export const dynamicProgrammingAnswers: Record<string, MonsterHunterAnswer> = {
  "Dynamic Programming": {
    aliases: { rob_top_down: "raid_top_down", rob: "raid_camps" },
    implementation: `from functools import lru_cache


def raid_top_down(houses):
    """Top down: ask for the best haul from each camp onward and remember every answer."""

    @lru_cache(maxsize=None)
    def best_haul(i):
        # best_haul(i) = most materials from camps[i:] without looting two neighbors
        if i >= len(houses):
            return 0
        return max(best_haul(i + 1), houses[i] + best_haul(i + 2))

    return best_haul(0)


def raid_camps(houses):
    """Bottom up: walk the row of camps from the first one forward."""
    looted, passed = 0, 0  # Best hauls with the last camp looted or passed by
    for materials in houses:
        looted, passed = passed + materials, max(looted, passed)
    return max(looted, passed)


camps = [2, 7, 9, 3, 1]
print(raid_top_down(camps), raid_camps(camps))  # 12 12 (loot the camps holding 2, 9 and 1)
`,
    example: `camps = [2, 7, 9, 3, 1]

raid_camps(camps) -> 12
  Bottom up (looted = best haul if this camp is looted, passed = if it is not):
    2: looted 2,  passed 0
    7: looted 7,  passed 2
    9: looted 11, passed 7
    3: looted 10, passed 11
    1: looted 12, passed 11
  max(12, 11) = 12, looting the camps holding 2, 9 and 1

raid_top_down(camps) -> 12
  best_haul(i) for i = 0..5: 12, 10, 10, 3, 1, 0
  best_haul(0) = max(best_haul(1), 2 + best_haul(2)) = max(10, 2 + 10) = 12

raid_camps([]) -> 0
  No camps on the map means no haul.
`,
  },
  "Dynamic Programming Iterative": {
    aliases: {
      climb_stairs: "count_cliff_routes",
      climb_stairs_optimized: "count_cliff_routes_rolling",
    },
    implementation: `def count_cliff_routes(n):
    """Count the routes up a cliff of n ledges, jumping one or two ledges at a time."""
    if n <= 1:
        return 1
    routes = [0] * (n + 1)
    routes[0] = routes[1] = 1  # standing on the ground, and the first ledge
    for ledge in range(2, n + 1):
        # the last jump was from one ledge below or two ledges below
        routes[ledge] = routes[ledge-1] + routes[ledge-2]
    return routes[n]

def count_cliff_routes_rolling(n):
    """Same count, keeping only the last two ledges in hand."""
    if n <= 1:
        return 1
    two_below, one_below = 1, 1
    for _ in range(2, n + 1):
        two_below, one_below = one_below, two_below + one_below
    return one_below
`,
    example: `count_cliff_routes(5) -> 8
  routes[i] = ways to reach ledge i, with routes[0] = 1 (the ground) and routes[1] = 1
    ledge:  0  1  2  3  4  5
    routes: 1  1  2  3  5  8
  routes[5] = routes[4] + routes[3] = 5 + 3 = 8

count_cliff_routes_rolling(5) -> 8
  (two_below, one_below) climbs through (1, 2), (2, 3), (3, 5), (5, 8)

count_cliff_routes(1) -> 1
  A cliff of one ledge has a single route: one jump.
`,
  },
  "Coin Change": {
    aliases: { coin_change: "fewest_spheres" },
    implementation: `def fewest_spheres(coins, amount):
    """Fewest spheres whose points add up to exactly amount, or -1 if none do."""
    # best[p] = fewest spheres that reach exactly p points
    best = [float('inf')] * (amount + 1)
    best[0] = 0

    for sphere in coins:
        for points in range(sphere, amount + 1):
            best[points] = min(best[points], best[points - sphere] + 1)

    return best[amount] if best[amount] != float('inf') else -1`,
    example: `fewest_spheres([1, 3, 4], 6) -> 2
  best after each sphere size (index = points 0..6):
    1 point:  [0, 1, 2, 3, 4, 5, 6]
    3 points: [0, 1, 2, 1, 2, 3, 2]
    4 points: [0, 1, 2, 1, 1, 2, 2]
  best[6] = 2 spheres (3 + 3); the 4 point sphere lowers best[4] and best[5] but not best[6]

fewest_spheres([2], 3) -> -1
  An odd upgrade cost cannot be paid with 2 point spheres, so best[3] stays ∞.
fewest_spheres([1], 0) -> 0
  An upgrade that costs nothing needs no spheres.
`,
  },
  "State Compression DP": {
    aliases: { min_cost_assignment: "assign_hunters_to_quests" },
    implementation: `def assign_hunters_to_quests(cost):
    """Give each of n hunters a different quest at the lowest total fee.

    cost[h][q] is what hunter h charges for quest q. The quests already
    taken form a bitmask, and the number of bits set says which hunter is
    next, so the whole state fits in one integer.
    """
    n = len(cost)
    INF = float("inf")
    board = [INF] * (1 << n)  # board[mask] = cheapest way to cover the quests in mask
    board[0] = 0

    for mask in range(1 << n):
        if board[mask] == INF:
            continue
        hunter = bin(mask).count("1")  # Hunters 0 .. hunter - 1 already have quests
        if hunter == n:
            continue
        for quest in range(n):
            if not mask & (1 << quest):
                new_mask = mask | (1 << quest)
                board[new_mask] = min(board[new_mask], board[mask] + cost[hunter][quest])

    return board[(1 << n) - 1]


fees = [
    [9, 2, 7, 8],
    [6, 4, 3, 7],
    [5, 8, 1, 8],
    [7, 6, 9, 4],
]
print(assign_hunters_to_quests(fees))  # 13
`,
    example: `cost = [[9, 2, 7, 8], [6, 4, 3, 7], [5, 8, 1, 8], [7, 6, 9, 4]]
assign_hunters_to_quests(cost) -> 13
  cost[h][q] is hunter h's fee for quest q. Masks are written with quest 3 on the left.
  Hunter 0 (mask 0000) can take any quest: board[0001] = 9, board[0010] = 2, board[0100] = 7, board[1000] = 8
  The cheapest full roster is built along this chain:
    mask 0000 (fee 0): hunter 0 takes quest 1 -> mask 0010, fee 0 + 2 = 2
    mask 0010 (fee 2): hunter 1 takes quest 0 -> mask 0011, fee 2 + 6 = 8
    mask 0011 (fee 8): hunter 2 takes quest 2 -> mask 0111, fee 8 + 1 = 9
    mask 0111 (fee 9): hunter 3 takes quest 3 -> mask 1111, fee 9 + 4 = 13
  Roster: hunter 0 -> quest 1, 1 -> 0, 2 -> 2, 3 -> 3

assign_hunters_to_quests([[1, 2], [3, 1]]) -> 2
  Hunter 0 takes quest 0 (1) and hunter 1 takes quest 1 (1).
`,
  },
  "Digit DP": {
    aliases: { count_numbers_without_consecutive_ones: "count_printable_quest_numbers" },
    implementation: `from functools import lru_cache


def count_printable_quest_numbers(n):
    """Count quest poster numbers from 0 to n that never show two 1 digits side by side."""
    s = str(n)
    n = len(s)

    @lru_cache(None)
    def clerk(pos, tight, prev):
        if pos == n:
            return 1
        limit = int(s[pos]) if tight else 9
        printable = 0
        for d in range(limit + 1):
            new_tight = tight and (d == limit)
            if prev == 1 and d == 1:
                continue  # Two 1s side by side are bad luck
            printable += clerk(pos + 1, new_tight, d)
        return printable

    return clerk(0, True, 0)
`,
    example: `count_printable_quest_numbers(12) -> 12
  The guild prints quest posters 0 to 12, skipping any number with two 1s side by side.
  The clerk writes "12" and fills digits left to right.

  State: (pos, tight, prev)
    pos   = which digit the clerk is choosing
    tight = the digits so far equal n's prefix, so this digit can be at most n's digit
    prev  = the digit just placed (to forbid 1 after 1)

  clerk(0, tight=True, prev=0): the first digit can be 0 or 1 (n starts with 1)
    first digit 0: clerk(1, False, 0) = 10   (00..09, the second digit is free)
    first digit 1: clerk(1, True, 1)  = 2    (10 and 12; still tight, and 11 is skipped)
  Total: 10 + 2 = 12, the 13 posters from 0 to 12 minus the banned 11

count_printable_quest_numbers(25) -> 25
  Only poster 11 is banned among 0 to 25.

count_printable_quest_numbers(120) -> 110
  Posters 11 and 110..119 are the 11 banned numbers out of 121.
`,
  },
  "Tree (Dynamic Programming)": {
    aliases: { TreeNode: "DenChamber", max_path_sum: "richest_trail" },
    implementation: `class DenChamber:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def richest_trail(root):
    """Largest supply total on any trail through the den, bending at most once."""
    best_trail = float('-inf')

    def scout(chamber):
        nonlocal best_trail
        if not chamber:
            return 0

        left = max(0, scout(chamber.left))
        right = max(0, scout(chamber.right))

        # Trail that bends at this chamber
        best_trail = max(best_trail, chamber.val + left + right)

        # Best downward trail reported to the parent
        return chamber.val + max(left, right)

    scout(root)
    return best_trail`,
    example: `den = DenChamber(-10, DenChamber(9), DenChamber(20, DenChamber(15), DenChamber(7)))
richest_trail(den) -> 42
          -10
          /  \\
         9    20
             /  \\
           15    7
  Post order: each chamber hears its children's best downward trails first.
    scout(9) = 9, scout(15) = 15, scout(7) = 7
    chamber 20: left gain 15, right gain 7
                bending trail = 15 + 20 + 7 = 42 (best so far)
                reports 20 + 15 = 35 upward
    entrance: left gain 9, right gain 35
              bending trail = 9 + (-10) + 35 = 34, which does not beat 42
  The best trail 15 -> 20 -> 7 never touches the entrance.

small = DenChamber(1, DenChamber(2, DenChamber(4), DenChamber(5)), DenChamber(3))
richest_trail(small) -> 11
  chamber 2 bends 4 + 2 + 5 = 11 and reports 7; the entrance bends 7 + 1 + 3 = 11, a tie.

richest_trail(DenChamber(-3)) -> -3
  best_trail starts at -∞, so a lone costly chamber is still a valid answer.
`,
  },
  "Probability DP": {
    aliases: { probability_at_least_k_heads: "chance_of_at_least_k_gems" },
    implementation: `def chance_of_at_least_k_gems(n, k):
    """Chance of at least k rare gems in n carves, each carve a 0.5 chance."""
    # odds[i][j] = chance of exactly j gems after i carves
    odds = [[0] * (n + 1) for _ in range(n + 1)]
    odds[0][0] = 1  # no carves yet, no gems yet

    for carve in range(1, n + 1):
        for gems in range(carve + 1):
            # this carve yields a gem
            if gems > 0:
                odds[carve][gems] += odds[carve-1][gems-1] * 0.5
            # this carve yields no gem
            odds[carve][gems] += odds[carve-1][gems] * 0.5

    # add up every row entry with k or more gems
    # a k of 0 or less is always met; clamp it so a negative k never wraps to odds[n][-1]
    return sum(odds[n][gems] for gems in range(max(k, 0), n + 1))
`,
    example: `chance_of_at_least_k_gems(3, 2) -> 0.5
  odds rows (i carves; columns j = 0..3 gems):
    i=0: [1,     0,     0,     0]
    i=1: [0.5,   0.5,   0,     0]
    i=2: [0.25,  0.5,   0.25,  0]
    i=3: [0.125, 0.375, 0.375, 0.125]
  Chance of at least 2 gems = odds[3][2] + odds[3][3] = 0.375 + 0.125 = 0.5

chance_of_at_least_k_gems(4, 0) -> 1.0
  Every set of carves has at least 0 gems.
chance_of_at_least_k_gems(10, 8) -> 0.0546875
  (45 + 10 + 1) / 1024 = 56 / 1024
`,
  },
  "Bitwise DP": {
    aliases: { tsp_bitwise_dp: "patrol_route_cost" },
    implementation: `def patrol_route_cost(n: int, cost: list[list[int]]) -> int:
    """Cheapest patrol that visits every camp once and returns to base camp 0."""
    if n == 1:
        return 0

    # best[mask][camp]: cheapest route from camp 0 that visited mask and stands at camp
    best = [[float('inf')] * n for _ in range(1 << n)]

    # The patrol starts at base camp 0
    best[1][0] = 0

    for mask in range(1 << n):
        for camp in range(n):
            # The hunter can only stand at a camp already visited
            if not (mask & (1 << camp)):
                continue

            for next_camp in range(n):
                # Each camp is visited only once
                if mask & (1 << next_camp):
                    continue

                new_mask = mask | (1 << next_camp)
                best[new_mask][next_camp] = min(
                    best[new_mask][next_camp],
                    best[mask][camp] + cost[camp][next_camp]
                )

    # Every camp visited: add the trip home to base camp
    all_camps = (1 << n) - 1
    cheapest = float('inf')

    for camp in range(1, n):
        cheapest = min(cheapest, best[all_camps][camp] + cost[camp][0])

    return cheapest
`,
    example: `cost = [[0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]]
patrol_route_cost(4, cost) -> 80
  Masks are written with camp 3 on the left and base camp 0 on the right.
  Start: best[0001][0] = 0
  One optimal chain of states:
    best[0101][2] = 15    (0 -> 2)
    best[1101][3] = 45    (0 -> 2 -> 3)
    best[1111][1] = 70    (0 -> 2 -> 3 -> 1)
  Full mask 1111, standing at camp 1, 2, 3: best = 70, 65, 75
  Adding the trip home: 70 + 10 = 80, 65 + 15 = 80, 75 + 20 = 95
  Shortest patrol: 80, for example 0 -> 2 -> 3 -> 1 -> 0

patrol_route_cost(3, [[0, 10, 15], [10, 0, 20], [15, 20, 0]]) -> 45
  best[011][1] = 10 and best[101][2] = 15, then best[111][2] = 30 and best[111][1] = 35
  Home again: 30 + 15 = 45 and 35 + 10 = 45
patrol_route_cost(2, [[0, 3], [4, 0]]) -> 7
  Walk 0 -> 1 (3) and back 1 -> 0 (4).
patrol_route_cost(1, [[0]]) -> 0
`,
  },
  "Edit Distance": {
    aliases: { edit_distance: "rewrite_notice" },
    implementation: `def rewrite_notice(word1, word2):
    """Fewest single letter strokes to turn one carved notice word into another."""
    m, n = len(word1), len(word2)
    strokes = [[0] * (n + 1) for _ in range(m + 1)]

    # Carving down to nothing, or up from nothing
    for i in range(m + 1):
        strokes[i][0] = i
    for j in range(n + 1):
        strokes[0][j] = j

    # Fill the scribe's table
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if word1[i-1] == word2[j-1]:
                strokes[i][j] = strokes[i-1][j-1]
            else:
                strokes[i][j] = 1 + min(
                    strokes[i-1][j],    # scrape a letter off
                    strokes[i][j-1],    # carve a letter in
                    strokes[i-1][j-1]   # recarve a letter
                )

    return strokes[m][n]
`,
    example: `rewrite_notice("TIGREX", "TIGER") -> 2
  strokes table (rows: "", T, I, G, R, E, X; columns: "", T, I, G, E, R)
          ""  T  I  G  E  R
      ""   0  1  2  3  4  5
      T    1  0  1  2  3  4
      I    2  1  0  1  2  3
      G    3  2  1  0  1  2
      R    4  3  2  1  1  1
      E    5  4  3  2  1  2
      X    6  5  4  3  2  2
  T, I and G match, so those cells copy the diagonal 0.
  One path of 2 strokes: TIGREX -> TIGEX (scrape off the R) -> TIGER (recarve X as R)

rewrite_notice("RATHALOS", "RATHALOS") -> 0
  Every letter matches, so the diagonal stays 0.

rewrite_notice("", "KIRIN") -> 5
  Only the first row is used: five letters carved in.
`,
  },
  Fibonacci: {
    aliases: { fibonacci_dp: "forecast_population" },
    implementation: `def forecast_population(n):
    """Monster count in season n, where each season is the sum of the two before it."""
    if n < 0:
        raise ValueError("n must be non negative")
    if n <= 1:
        return n

    seasons = [0] * (n + 1)
    seasons[1] = 1

    for season in range(2, n + 1):
        seasons[season] = seasons[season-1] + seasons[season-2]

    return seasons[n]`,
    example: `forecast_population(6) -> 8
  seasons = [0, 1, 0, 0, 0, 0, 0]
  season 2: 1 + 0 = 1
  season 3: 1 + 1 = 2
  season 4: 2 + 1 = 3
  season 5: 3 + 2 = 5
  season 6: 5 + 3 = 8

forecast_population(10) -> 55
forecast_population(1) -> 1
forecast_population(0) -> 0
  Seasons 0 and 1 return the season number without building a table.
`,
  },
};

export const guideChecks: Record<string, string> = {
  "Digit DP": `count_printable_quest_numbers(12) -> 12
str(12) -> '12'
int(str(12)[0]) -> 1
int(str(12)[1]) -> 2
  position 0 is the first digit; tight starts True and previous digit 0
count_printable_quest_numbers(9) -> 10
  first digit 0: the second digit runs 0 to 9 freely, giving 10 numbers
list(range(0, 9 + 1)) -> [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
count_printable_quest_numbers(12) - count_printable_quest_numbers(9) -> 2
  first digit 1: second digit 0 to 2, skipping 1, gives 10 and 12
[10 + d for d in range(0, 2 + 1) if d != 1] -> [10, 12]
10 + 2 -> 12
len(range(0, 12 + 1)) -> 13
[x for x in range(0, 13) if '11' in str(x)] -> [11]
13 - 1 -> 12`,
  "Tree (Dynamic Programming)": `deep = DenChamber(20, DenChamber(15), DenChamber(7))
entrance = DenChamber(-10, DenChamber(9), deep)
richest_trail(entrance) -> 42
richest_trail(deep) -> 42
15 + 20 + 7 -> 42
richest_trail(DenChamber(20, DenChamber(15))) -> 35
  the best downward trail from 20 is 20 plus 15
20 + max(15, 7) -> 35
-10 + 9 + 35 -> 34
max(42, 34) -> 42`,
  "Binary Search Tree": `reg = RankRegistry()
for r in [50, 30, 70, 20, 40]: reg.insert(r)
reg.root.value -> 50
reg.root.left.value -> 30
reg.root.left.right.value -> 40
reg.search(40) is reg.root.left.right -> True
reg.min() -> 20
reg.root.left.left.value -> 20
reg.root.right.value -> 70
reg.root.right.left is None -> True
  70 is the smallest rank in the right branch of 50
reg.delete(50)
reg.root.value -> 70
reg.root.right is None -> True
reg.search(50) is None -> True`,
  "Rabin-Karp": `scent_search("RATHALOS", "THA") -> 2
h = pow(256, 3 - 1) % 101
sig = lambda w: sum(ord(c) * 256 ** (len(w) - 1 - i) for i, c in enumerate(w)) % 101
roll = lambda s, out, inn: (256 * (s - ord(out) * h) + ord(inn)) % 101
sig("RAT") == sig("THA") -> False
roll(sig("RAT"), "R", "H") == sig("ATH") -> True
sig("ATH") == sig("THA") -> False
roll(sig("ATH"), "A", "A") == sig("THA") -> True
"RATHALOS"[2:2 + 3] -> 'THA'`,
  "Exponential Search": `markers = [2, 3, 5, 8, 13, 21, 34, 55, 89]
leap_trail_search(markers, 34) -> 6
markers[0] -> 2
markers[0] == 34 -> False
[(i, markers[i]) for i in (1, 2, 4, 8)] -> [(1, 3), (2, 5), (4, 13), (8, 89)]
markers[8] > 34 -> True
(8 // 2, min(8, len(markers) - 1)) -> (4, 8)
search_stretch(markers, 34, 4, 8) -> 6
markers[6] -> 34`,
  "Selection Sort": `swap = lambda a, i, j: [a[j] if k == i else a[i] if k == j else v for k, v in enumerate(a)]
pick = lambda a, i: min(range(i, len(a)), key=lambda k: (a[k], k))
step = lambda a, i: swap(a, i, pick(a, i))
s0 = [29, 10, 14, 37, 13]
s1 = step(s0, 0)
s0[pick(s0, 0)] -> 10
s1 -> [10, 29, 14, 37, 13]
s2 = step(s1, 1)
s1[pick(s1, 1)] -> 13
s2 -> [10, 13, 14, 37, 29]
pick(s2, 2) -> 2
s2[2] -> 14
s3 = step(s2, 2)
s3 == s2 -> True
s4 = step(s3, 3)
s3[pick(s3, 3)] -> 29
s4 -> [10, 13, 14, 29, 37]
smallest_monster_first([29, 10, 14, 37, 13]) -> [10, 13, 14, 29, 37]
  passes 1, 2, 3 and 4 are i = 0, 1, 2 and 3
[i + 1 for i in range(4)] -> [1, 2, 3, 4]`,
  "Sieve of Sundaram": `cull_odd_quest_numbers(20) -> [2, 3, 5, 7, 11, 13, 17, 19]
(20 - 1) // 2 -> 9
cross = lambda i, j: i + j + 2 * i * j
cross(1, 1) -> 4
cross(1, 2) -> 7
cross(1, 3) > 9 -> True
cross(2, 2) -> 12
cross(2, 2) > 9 -> True
[i for i in range(1, 9 + 1) if i not in (4, 7)] -> [1, 2, 3, 5, 6, 8, 9]
[(p - 1) // 2 for p in cull_odd_quest_numbers(20)[1:]] -> [1, 2, 3, 5, 6, 8, 9]
[2 * i + 1 for i in [1, 2, 3, 5, 6, 8, 9]] -> [3, 5, 7, 11, 13, 17, 19]
cull_odd_quest_numbers(20) == [p for p in range(2, 20 + 1) if all(p % q for q in range(2, p))] -> True`,
  "Matrix Traversal": `ground = [[1, 2, 3], [4, 5, 6]]
sweep_by_rows(ground) -> [1, 2, 3, 4, 5, 6]
sweep_by_columns(ground) -> [1, 4, 2, 5, 3, 6]`,
  "DFS (Binary Tree)": `den = DenChamber(2, DenChamber(1), DenChamber(3))
logs = explore_den(den)
logs['preorder'] -> [2, 1, 3]
logs['inorder'] -> [1, 2, 3]
logs['postorder'] -> [1, 3, 2]
sorted(logs) -> ['inorder', 'postorder', 'preorder']`,
  "Kruskal's Algorithm": `trails = {"A": {"C": 1, "B": 4}, "B": {"C": 2, "D": 5}, "C": {"D": 8}}
network = cheapest_trail_network(trails)
network -> [("A", "C", 1), ("B", "C", 2), ("B", "D", 5)]
("A", "B", 4) in network -> False
("C", "D", 8) in network -> False
sum(cost for _, _, cost in network) -> 8
1 + 2 + 5 -> 8`,
  "Monotonic Stack": `sizes = [4, 2, 2, 5, 1]
next_bigger_monster([4, 2, 2]) -> [-1, -1, -1]
  4, 2 and 2 all wait on the stack
next_bigger_monster(sizes) -> [5, 5, 5, -1, -1]
previous_smaller_monster([4, 2, 2]) -> [-1, -1, -1]
  the second 2 pops the first 2, so nothing smaller is left before it
previous_smaller_monster(sizes) -> [-1, -1, -1, 2, -1]`,
  "B Tree": `2 * 2 - 1 -> 3
arc = ShelfArchive(2)
for r in [10, 20, 5]: arc.insert(r)
arc.root.keys -> [5, 10, 20]
len(arc.root.keys) == 2 * arc.t - 1 -> True
s = ArchiveShelf(2, False)
s.children.append(arc.root)
s.split_child(0, arc.root)
s.keys -> [10]
[c.keys for c in s.children] -> [[5], [20]]
s.insert_non_full(6)
[c.keys for c in s.children] -> [[5, 6], [20]]
full = ShelfArchive(2)
for r in [10, 20, 5, 6]: full.insert(r)
full.root.keys -> [10]
[c.keys for c in full.root.children] -> [[5, 6], [20]]
for r in [12, 30, 7, 17]: full.insert(r)
full.root.keys -> [10, 20]
[c.keys for c in full.root.children] -> [[5, 6, 7], [12, 17], [30]]`,
  "Karatsuba Multiplication": `three_strike_multiply(1234, 5678) -> 7006652
max(len(str(1234)), len(str(5678))) // 2 -> 2
divmod(1234, 10 ** 2) -> (12, 34)
divmod(5678, 10 ** 2) -> (56, 78)
three_strike_multiply(12, 56) -> 672
three_strike_multiply(34, 78) -> 2652
three_strike_multiply(12 + 34, 56 + 78) -> 6164
672 + 2652 -> 3324
6164 - 3324 -> 2840
three_strike_multiply(12 + 34, 56 + 78) - three_strike_multiply(12, 56) - three_strike_multiply(34, 78) -> 2840
672 * 10 ** 4 + 2840 * 10 ** 2 + 2652 -> 7006652`,
  "Grid Traversal": `zone_map = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
spiral_sweep(zone_map) -> [1, 2, 3, 6, 9, 8, 7, 4, 5]
diagonal_sweep(zone_map) -> [1, 2, 4, 7, 5, 3, 6, 8, 9]
zigzag_sweep(zone_map) -> [1, 2, 3, 6, 5, 4, 7, 8, 9]`,
  "Palindrome Partitioning": `knots = "aab"
mirrored = lambda i, j: knots[i:j + 1] == knots[i:j + 1][::-1]
[knots[i:j + 1] for i in range(3) for j in range(i, 3) if mirrored(i, j)] -> ['a', 'aa', 'a', 'b']
[knots[i:j + 1] for i in range(3) for j in range(i, 3) if not mirrored(i, j)] -> ['aab', 'ab']
symmetric_rope_cuts(knots[:0 + 1]) -> 0
symmetric_rope_cuts(knots[:1 + 1]) -> 0
mirrored(2, 2) -> True
symmetric_rope_cuts(knots[:1 + 1]) + 1 -> 1
symmetric_rope_cuts(knots[:2 + 1]) -> 1
symmetric_rope_cuts(knots) -> 1`,
  "Job Scheduling": `A = (2, 100)
B = (1, 19)
Cq = (2, 27)
D = (1, 25)
E = (3, 15)
quests = [A, B, Cq, D, E]
sorted(quests, key=lambda q: q[1], reverse=True) -> [(2, 100), (2, 27), (1, 25), (1, 19), (3, 15)]
result = book_quest_days(quests)
total = result[0]
plan = result[1]
total -> 142
plan -> [(2, 27), (2, 100), (3, 15)]
plan == [Cq, A, E] -> True
{q: plan.index(q) + 1 for q in plan} -> {(2, 27): 1, (2, 100): 2, (3, 15): 3}
set(quests) - set(plan) == {D, B} -> True
100 + 27 + 15 -> 142`,
  "Manacher's Algorithm": `'#' + '#'.join("abba") + '#' -> '#a#b#b#a#'
padded = '#' + '#'.join("abba") + '#'
padded[4] -> '#'
padded[4 - 1] + padded[4 + 1] -> 'bb'
scan_mirrored_tracks("abba")[4] -> 4
(4 - 4) // 2 -> 0
"abba"[0:0 + 4] -> 'abba'
find_mirrored_stretches("abba") -> ['a', 'b', 'abba']`,
  "Ternary Search": `damage = lambda x: 9 - (x - 3) ** 2
(0 + (6 - 0) / 3, 6 - (6 - 0) / 3) -> (2.0, 4.0)
(damage(2), damage(4)) -> (8, 8)
damage(2) < damage(4) -> False
find_sweet_spot(damage, 0, 6, precision=5) -> 2.0
  one step leaves [0, 4], whose midpoint is 2
(round(0 + (4 - 0) / 3, 2), round(4 - (4 - 0) / 3, 2)) -> (1.33, 2.67)
damage(4 / 3) < damage(8 / 3) -> True
find_sweet_spot(damage, 0, 4, precision=3) == (4 / 3 + 4) / 2 -> True
  one step drops the left third, leaving [1.33, 4]
round(find_sweet_spot(damage, 0, 6), 4) -> 3.0`,
  "Bubble Sort": `from functools import reduce
bubble_pass = lambda a: reduce(lambda acc, j: acc[:j] + sorted(acc[j:j + 2]) + acc[j + 2:], range(len(a) - 1), list(a))
p1 = bubble_pass([5, 1, 4, 2, 8])
p1 -> [1, 4, 2, 5, 8]
p2 = bubble_pass(p1)
p2 -> [1, 2, 4, 5, 8]
bubble_pass(p2) == p2 -> True
rank_lineup_sort([5, 1, 4, 2, 8]) -> [1, 2, 4, 5, 8]
seen = []
Rank = type("Rank", (int,), {"__gt__": lambda s, o: (seen.append(1), int(s) > int(o))[1]})
rank_lineup_sort([Rank(v) for v in [5, 1, 4, 2, 8]]) -> [1, 2, 4, 5, 8]
  3 passes compare 4 + 3 + 2 pairs; a 4th pass would add 1 more
len(seen) -> 9
4 + 3 + 2 -> 9`,
  "Chinese Remainder Theorem": `align_patrol_cycles([2, 3, 2], [3, 5, 7]) -> 23
3 * 5 * 7 -> 105
105 // 3 -> 35
extended_patrol_euclid(35, 3) -> (1, -1, 12)
(35 * -1) % 3 -> 1
(35 * 2) % 3 -> 1
-1 % 3 -> 2
2 * 35 * extended_patrol_euclid(35, 3)[1] -> -70
105 // 5 -> 21
3 * 21 * extended_patrol_euclid(21, 5)[1] -> 63
105 // 7 -> 15
2 * 15 * extended_patrol_euclid(15, 7)[1] -> 30
-70 + 63 + 30 -> 23
23 % 105 -> 23
(23 % 3, 23 % 5, 23 % 7) -> (2, 3, 2)`,
  "Matrix Spiral Recursive": `grid = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]]
(len(grid), len(grid[0])) -> (4, 4)
sorted(sum(grid, [])) == list(range(1, 16 + 1)) -> True
sweep_map_rings(grid, 0, 3, 0, 3) -> [1, 2, 3, 4, 8, 12, 16, 15, 14, 13, 9, 5, 6, 7, 11, 10]
sweep_map_rings(grid, 0, 3, 0, 3)[:12] -> [1, 2, 3, 4, 8, 12, 16, 15, 14, 13, 9, 5]
sweep_map_rings(grid, 1, 2, 1, 2) -> [6, 7, 11, 10]
  the inner rectangle is 2 by 2
(2 - 1 + 1, 2 - 1 + 1) -> (2, 2)
sweep_map_rings(grid, 2, 1, 2, 1) -> []`,
  Bridges: `import sys
cap = {}
probe = lambda name: (lambda f, e, a: cap.update(f.f_locals) if e == 'return' and f.f_code.co_name == name else None)
zones = {0: [1, 2], 1: [0, 2, 3], 2: [0, 1], 3: [1]}
sys.setprofile(probe('find_rope_bridges'))
found = find_rope_bridges(zones)
sys.setprofile(None)
found -> [(1, 3)]
cap['disc'] -> {0: 0, 1: 1, 2: 2, 3: 3}
cap['low'][2] -> 0
cap['low'][1] -> 0
cap['low'][3] -> 3
cap['low'][3] > cap['disc'][1] -> True
cap['disc'][1] -> 1`,
  "Kahn's Topological Sort": `board = QuestBoard(4)
for u, v in [(0, 1), (0, 2), (1, 3), (2, 3)]: board.add_edge(u, v)
[sum(v in board.adj_list[u] for u in range(4)) for v in range(4)] -> [0, 1, 1, 2]
board.adj_list[0] -> [1, 2]
  clear 0: quests 1 and 2 drop from 1 to 0
[1 - 1, 1 - 1] -> [0, 0]
  clear 1: quest 3 drops from 2 to 1, then clear 2: it drops to 0
board.adj_list[1] -> [3]
board.adj_list[2] -> [3]
2 - 1 - 1 -> 0
board.topological_sort() -> [0, 1, 2, 3]`,
  "Hopcroft-Karp's Algorithm": `A = 0
B = 1
Cq = 2
hk = LayeredQuestBoard(3, 4)
for h, q in [(A, 1), (A, 2), (B, 1), (Cq, 2), (Cq, 3)]: hk.add_edge(h, q)
  phase 1
hk._bfs() -> True
hk._dfs(A) -> True
hk.left_match[A] -> 1
hk._dfs(B) -> False
hk.dist[B] == float('inf') -> True
hk._dfs(Cq) -> True
hk.left_match -> [1, -1, 2]
  phase 2: layers B, then A through quest 1, then C through quest 2
hk._bfs() -> True
hk.dist -> [1, 0, 2]
hk._dfs(B) -> True
hk.left_match -> [2, 1, 3]
hk.right_match[1:] -> [1, 0, 2]
fresh = LayeredQuestBoard(3, 4)
for h, q in [(A, 1), (A, 2), (B, 1), (Cq, 2), (Cq, 3)]: fresh.add_edge(h, q)
fresh.find_max_matching() -> 3`,
  "Union Find": `uf = TrailRegions(5)
uf.parent -> [0, 1, 2, 3, 4]
uf.union(0, 1)
uf.parent[1] -> 0
uf.union(2, 3)
uf.parent[3] -> 2
(uf.find(1), uf.find(3)) -> (0, 2)
uf.rank[0] == uf.rank[2] -> True
uf.union(1, 3)
uf.parent[2] -> 0
uf.rank[0] -> 2
uf.parent[3] -> 2
uf.are_connected(3, 1) -> True
uf.parent[3] -> 0
uf.get_sets() -> [[0, 1, 2, 3], [4]]
uf.get_size(4) -> 1`,
  "Sparse Table": `log = [1, 3, 2, 5, 4, 6]
st = build_stamina_table(log)
[row[0] for row in st] -> [1, 3, 2, 5, 4, 6]
st[1][1] -> 2
min(3, 2) -> 2
3 - 1 + 1 -> 3
2 ** ((3).bit_length() - 1) -> 2
st[1][1] -> 2
st[3 - 2 + 1][1] -> 2
lowest_reading(st, 1, 3) -> 2
  column 0 is index 0
st[0][0] -> 1`,
  "Two Sum Dictionary": `material_pair_ledger([2, 7, 11, 15], 9) -> [0, 1]
9 - 2 -> 7
material_pair_ledger([2], 9) -> []
  at slot 0 nothing is in the ledger yet, so 2 is recorded at slot 0
9 - 7 -> 2`,
  Fibonacci: `import sys
cap = {}
probe = lambda name: (lambda f, e, a: cap.update(f.f_locals) if e == 'return' and f.f_code.co_name == name else None)
[forecast_population(n) for n in range(6 + 1)] -> [0, 1, 1, 2, 3, 5, 8]
forecast_population(6) -> 8
forecast_population(4) + forecast_population(5) -> 8
forecast_population(0) -> 0
forecast_population(1) -> 1
sys.setprofile(probe('forecast_population'))
forecast_population(1) -> 1
sys.setprofile(None)
'seasons' in cap -> False
raised = None
exec("try:\\n    forecast_population(-1)\\nexcept ValueError:\\n    raised = 'ValueError'")
raised -> 'ValueError'`,
  "Activity Selection": `quests = [(1, 4), (3, 5), (0, 6), (5, 7), (8, 9), (5, 9)]
sorted(quests, key=lambda q: q[1]) == quests -> True
pick_most_quests(quests) -> [(1, 4), (5, 7), (8, 9)]
[q for q in quests if q[0] < 4] -> [(1, 4), (3, 5), (0, 6)]
(5, 9)[0] < 9 -> True
len(pick_most_quests(quests)) -> 3`,
  "String Operations": `import sys
cap = {}
probe = lambda name: (lambda f, e, a: cap.update(f.f_locals) if e == 'return' and f.f_code.co_name == name else None)
sys.setprofile(probe('quest_log_edits'))
quest_log_edits() -> None
sys.setprofile(None)
cap['log'] -> "Hunt Rathalos"
cap['action'] -> "Hunt"
cap['log'][0:4] -> "Hunt"
cap['log'][4] -> " "
cap['index'] -> 5
cap['replaced'] -> "Hunt Rathian"
cap['log'] -> "Hunt Rathalos"
cap['parts'] -> ["Hunt", "Rathalos"]
" ".join(cap['parts']) -> "Hunt Rathalos"`,
  "Linear Search": `box = ["Iron Ore", "Monster Bone", "Rathalos Scale", "Monster Bone"]
box[0] -> "Iron Ore"
sweep_item_box(box, "Monster Bone") -> 1
box[3] -> "Monster Bone"
seen = []
Item = type("Item", (str,), {"__eq__": lambda s, o: (seen.append(str(s)), str(s) == str(o))[1], "__hash__": str.__hash__})
sweep_item_box([Item(x) for x in box], "Monster Bone") -> 1
len(seen) -> 2
  only slots 0 and 1 are compared; slot 3 is never examined`,
  "Merge Sort": `rewards = [5, 2, 4, 1]
sort_quest_board(rewards, 0, 1) -> [2, 5, 4, 1]
sort_quest_board(rewards, 2, 3) -> [2, 5, 1, 4]
merge_quest_halves(rewards, 0, 1, 3)
rewards -> [1, 2, 4, 5]
original = [5, 2, 4, 1]
sort_whole_board(original) is original -> True
original -> [1, 2, 4, 5]`,
  "Counting Sort": `from itertools import accumulate
sizes = [3, 1, 3, 2]
min(sizes) -> 1
counts = [sizes.count(v) for v in range(1, 3 + 1)]
counts -> [1, 1, 2]
totals = list(accumulate(counts))
totals -> [1, 2, 4]
  walking from the right, each size lands at its running total minus 1, minus the equal sizes already placed
[(v, totals[v - 1] - 1 - sizes[p + 1:].count(v)) for p, v in reversed(list(enumerate(sizes)))] -> [(2, 1), (3, 3), (1, 0), (3, 2)]
tally_monster_sizes(sizes) -> [1, 2, 3, 3]`,
  "Matrix Exponentiation": `season = [[1, 1], [1, 0]]
project_herd(season, 5) -> [[8, 5], [5, 3]]
5 % 2 -> 1
(5 - 1) // 2 -> 2
project_herd(season, 4) -> [[5, 3], [3, 2]]
combine_seasons(project_herd(season, 2), project_herd(season, 2)) -> [[5, 3], [3, 2]]
combine_seasons(project_herd(season, 4), season) -> [[8, 5], [5, 3]]
calls = []
plain_combine = combine_seasons
combine_seasons = lambda a, b: (calls.append(1), plain_combine(a, b))[1]
project_herd(season, 5) -> [[8, 5], [5, 3]]
len(calls) -> 3
5 - 1 -> 4`,
  BFS: `scout_rings(zones, 1) -> [1, 2, 3, 4, 5, 6]
zones[1] -> [2, 3]
zones[2] -> [1, 4, 5]
zones[3] -> [1, 4]
zones[5] -> [2, 6]
zones[6] -> [5]`,
  "Ford-Fulkerson Algorithm": `cart = SupplyCartRouter(4)
for u, v, c in [(0, 1, 3), (0, 2, 2), (1, 2, 1), (1, 3, 2), (2, 3, 3)]: cart.add_edge(u, v, c)
cart._augment(0, 3, float('inf'), [False] * 4) -> 1
(cart.capacity[0][1], cart.capacity[1][2], cart.capacity[2][3]) -> (2, 0, 2)
cart._augment(0, 3, float('inf'), [False] * 4) -> 2
(cart.capacity[0][1], cart.capacity[1][3]) -> (0, 0)
cart._augment(0, 3, float('inf'), [False] * 4) -> 2
(cart.capacity[0][2], cart.capacity[2][3]) -> (0, 0)
cart._augment(0, 3, float('inf'), [False] * 4) -> 0
1 + 2 + 2 -> 5
fresh = SupplyCartRouter(4)
for u, v, c in [(0, 1, 3), (0, 2, 2), (1, 2, 1), (1, 3, 2), (2, 3, 3)]: fresh.add_edge(u, v, c)
fresh.find_max_flow(0, 3) -> 5
3 + 2 -> 5`,
  "Topological Sort": `import sys
cap = {}
probe = lambda name: (lambda f, e, a: cap.update(f.f_locals) if e == 'return' and f.f_code.co_name == name else None)
sys.setprofile(probe('plan_crafting_order'))
plan_crafting_order(recipe) -> ['Mine Ore', 'Hunt Rathalos', 'Forge Ingot', 'Craft Blade']
sys.setprofile(None)
cap['finished'] -> ['Craft Blade', 'Forge Ingot', 'Hunt Rathalos', 'Mine Ore']
looped = dict(recipe, **{"Craft Blade": ["Mine Ore"]})
plan_crafting_order(looped) -> None`,
  "Queue Implementation": `line = QuestCounterLine()
for name in ["Aiko", "Ben", "Cara"]: line.enqueue(name)
line.dequeue() -> "Aiko"
line.front() -> "Ben"
line.size() -> 2
line.dequeue() -> "Ben"
line.dequeue() -> "Cara"
raised = None
exec("try:\\n    line.dequeue()\\nexcept IndexError:\\n    raised = 'IndexError'")
raised -> 'IndexError'`,
  "Doubly Linked List": `caravan = SupplyCaravan()
caravan.insert_at_tail("Potion")
caravan.insert_at_tail("Mega Potion")
caravan.insert_at_head("Antidote")
[caravan.head.data, caravan.head.next.data, caravan.tail.data] -> ["Antidote", "Potion", "Mega Potion"]
caravan.delete_at_tail() -> "Mega Potion"
caravan.tail.data -> "Potion"
caravan.tail.next is None -> True
caravan.delete_at_tail() -> "Potion"
caravan.delete_at_tail() -> "Antidote"
(caravan.head, caravan.tail) -> (None, None)`,
  "Sliding Window": `hauls = [2, 1, 5, 1, 3, 2]
sum(hauls[:3]) -> 8
2 + 1 + 5 -> 8
8 - 2 + 1 -> 7
7 - 1 + 3 -> 9
9 - 5 + 2 -> 6
[sum(hauls[i:i + 3]) for i in range(len(hauls) - 3 + 1)] -> [8, 7, 9, 6]
best_hunting_stretch(hauls, 3) -> 9`,
  "Dynamic Programming": `camps = [2, 7, 9, 3, 1]
raid_camps(camps) -> 12
raid_top_down(camps) -> 12
raid_top_down(camps) == max(raid_top_down(camps[0 + 1:]), camps[0] + raid_top_down(camps[0 + 2:])) -> True
all(raid_top_down(camps[i:]) == max(raid_top_down(camps[i + 1:]), camps[i] + raid_top_down(camps[i + 2:])) for i in range(5)) -> True
  take after the last camp = skip after four camps plus the last camp; skip = best of the first four
raid_camps(camps[:3]) + camps[4] -> 12
raid_camps(camps[:4]) -> 11
max(12, 11) -> 12
[camps[0], camps[2], camps[4]] -> [2, 9, 1]
sum([2, 9, 1]) -> 12
len(camps) -> 5
`,
  Greedy: `board = [(1, 3), (2, 5), (4, 6), (6, 8), (5, 9)]
clear_most_quests(board) -> [(1, 3), (4, 6), (6, 8)]
len(clear_most_quests(board)) -> 3
sorted(board, key=lambda x: x[1]) -> [(1, 3), (2, 5), (4, 6), (6, 8), (5, 9)]
clear_most_quests([(1, 3), (2, 5)]) -> [(1, 3)]
2 < 3 -> True
clear_most_quests([(4, 6), (6, 8)]) -> [(4, 6), (6, 8)]
clear_most_quests([(1, 3), (4, 6), (6, 8), (5, 9)]) -> [(1, 3), (4, 6), (6, 8)]
`,
  "Lowest Common Ancestor": `camp3 = main_camp
camp5 = main_camp.left
camp1 = main_camp.right
camp2 = main_camp.left.right
camp4 = main_camp.left.right.right
(camp3.val, camp5.val, camp1.val, camp2.val, camp4.val) -> (3, 5, 1, 2, 4)
shared_base_camp(camp5, camp5, camp1).val -> 5
shared_base_camp(camp1, camp5, camp1).val -> 1
shared_base_camp(camp3, camp5, camp1).val -> 3
shared_base_camp(camp3, camp5, camp4).val -> 5
shared_base_camp(camp1, camp5, camp4) is None -> True
`,
  "String Hashing": `scroll = InscriptionHash("RATHIAN")
other = InscriptionHash("RATHALOS")
len(scroll.hash) -> 8
len(scroll.power) -> 8
scroll.hash[0] -> 0
scroll.hash[7] == scroll.get_hash(0, 7) -> True
scroll.compare(other, 0, 3, 0, 3) -> True
scroll.get_hash(0, 3) == other.get_hash(0, 3) -> True
"RATHIAN"[0:3] -> 'RAT'
scroll.compare(other, 0, 5, 0, 5) -> False
`,
  "Fibonacci Search": `prints = [10, 22, 35, 40, 45, 50, 80, 82, 85, 90, 100]
golden_split_track(prints, 85) -> 8
len(prints) -> 11
_ = 0
class Probe(list):
    seen = []
    def __getitem__(self, i):
        Probe.seen.append(i)
        return list.__getitem__(self, i)
tracked = Probe(prints)
golden_split_track(tracked, 85) -> 8
list(dict.fromkeys(Probe.seen)) -> [4, 7, 9, 8]
[prints[i] for i in dict.fromkeys(Probe.seen)] -> [45, 82, 90, 85]
fib = [0, 1, 1, 2, 3, 5, 8, 13]
min(f for f in fib if f >= 11) -> 13
fib[-3:] -> [5, 8, 13]
  after probe 4 the offset is 4: next probe is 4 plus fib_m2 = 3
4 + 3 -> 7
  numbers 8, 5, 3 then 5, 3, 2 after probe 7: next probe 7 plus 2
7 + 2 -> 9
  too large at 9: fib_m = 2, fib_m1 = 3 minus 2 = 1, fib_m2 = 1; probe 7 plus 1
(2, 3 - 2, 2 - (3 - 2)) -> (2, 1, 1)
7 + 1 -> 8
`,
  "Radix Sort": `serials = [170, 45, 75, 90, 802, 24, 2, 66]
step = list(serials)
sort_by_digit(step, 1)
step -> [170, 90, 802, 2, 24, 45, 75, 66]
sort_by_digit(step, 10)
step -> [802, 2, 24, 45, 66, 170, 75, 90]
sort_by_digit(step, 100)
step -> [2, 24, 45, 66, 75, 90, 170, 802]
sort_material_serials(list(serials)) -> [2, 24, 45, 66, 75, 90, 170, 802]
`,
  "Fast Fourier Transform": `p1 = [1, 2, 3]
p2 = [4, 5, 6]
combine_volleys(p1, p2) -> [4, 13, 28, 27, 18]
len(combine_volleys(p1, p2)) -> 5
1 << (len(p1) + len(p2) - 1).bit_length() -> 8
fa = resonance_split([complex(x) for x in p1 + [0] * 5])
fb = resonance_split([complex(x) for x in p2 + [0] * 5])
fc = [x * y for x, y in zip(fa, fb)]
len(fc) -> 8
[round(x.real / 8) for x in resonance_split(fc, True)][:5] -> [4, 13, 28, 27, 18]
`,
  "Articulation Points": `zones = {"A": ["B", "C"], "B": ["A", "C"], "C": ["A", "B", "D"], "D": ["C", "E"], "E": ["D"]}
sorted(find_chokepoint_zones(zones)) -> ['C', 'D']
"A" in find_chokepoint_zones(zones) or "B" in find_chokepoint_zones(zones) -> False
  removing D leaves E alone; removing C leaves D and E cut off
sorted(find_chokepoint_zones({"C": ["D"], "D": ["C", "E"], "E": ["D"]})) -> ['D']
find_chokepoint_zones({"A": ["B", "C"], "B": ["A", "C"], "C": ["A", "B"]}) -> []
`,
  "Floyd-Warshall Algorithm": `trails = {"A": {"B": 5, "C": 2}, "B": {}, "C": {"B": 1}}
times = camp_to_camp_times(trails)
times["A"]["B"] -> 3
times["A"]["C"] -> 2
times["C"]["B"] -> 1
2 + 1 -> 3
3 < 5 -> True
camp_to_camp_times({"A": {"B": 5}, "B": {}})["A"]["B"] -> 5
[times[v][v] for v in "ABC"] -> [0, 0, 0]
times["B"]["B"] -> 0
times["B"]["A"] == float("inf") and times["B"]["C"] == float("inf") -> True
times["C"]["A"] == float("inf") -> True
`,
  "Prim's Algorithm": `import heapq
trails = {"A": {"B": 4, "C": 1}, "B": {"A": 4, "C": 2, "D": 5}, "C": {"A": 1, "B": 2, "D": 8}, "D": {"B": 5, "C": 8}}
popped = []
pushed = []
heappop = lambda h: (lambda x: (popped.append(x), x)[1])(heapq.heappop(h))
heappush = lambda h, x: (pushed.append(x), heapq.heappush(h, x))[1]
network = spread_from_base_camp(trails, "A")
network -> [('A', 'C', 1), ('C', 'B', 2), ('B', 'D', 5)]
sum(c for _, _, c in network) -> 8
pushed -> [(4, 'A', 'B'), (1, 'A', 'C'), (2, 'C', 'B'), (8, 'C', 'D'), (5, 'B', 'D')]
popped -> [(1, 'A', 'C'), (2, 'C', 'B'), (4, 'A', 'B'), (5, 'B', 'D')]
sorted(set(pushed) - set(popped)) -> [(8, 'C', 'D')]
`,
  "Circular Linked List": `_ = 0
def zones(ring):
    out, cur = [], ring.head
    while cur:
        out.append(cur.data)
        cur = cur.next
        if cur is ring.head:
            break
    return out
ring = PatrolRing()
for z in ["Forest", "Swamp", "Cave"]: ring.append(z)
zones(ring) -> ['Forest', 'Swamp', 'Cave']
ring.head.next.next.next.data -> 'Forest'
ring.append("Peak")
zones(ring) -> ['Forest', 'Swamp', 'Cave', 'Peak']
ring.head.next.next.next.data -> 'Peak'
ring.head.next.next.next.next.data -> 'Forest'
ring.prepend("Camp")
zones(ring) -> ['Camp', 'Forest', 'Swamp', 'Cave', 'Peak']
ring.head.next.next.next.next.next.data -> 'Camp'
ring.delete("Camp")
zones(ring) -> ['Forest', 'Swamp', 'Cave', 'Peak']
ring.head.next.next.next.next.data -> 'Forest'
`,
  Trie: `index = MonsterNameIndex()
for name in ["RATH", "RATHALOS", "RATHIAN"]: index.insert(name)
h = index.root.children["R"].children["A"].children["T"].children["H"]
h.isEndOfWord -> True
sorted(h.children) -> ['A', 'I']
len(index.root.children) -> 1
index.search("RATHA") -> False
h.children["A"].isEndOfWord -> False
index.delete("RATH")
h.isEndOfWord -> False
index.root.children["R"].children["A"].children["T"].children["H"] is h -> True
index.search("RATH") -> False
index.search("RATHALOS") and index.search("RATHIAN") -> True
`,
  "Two Pointers": `sweep_from_both_ends([1, 3, 4, 6, 9], 10) -> [0, 4]
1 + 9 -> 10
  target 12: 1 plus 9 is too small, so the left hunter steps right to 3
sweep_from_both_ends([1, 3, 4, 6, 9], 12) -> [1, 4]
arr = [2, 2, 3, 3, 3, 7]
sweep_out_duplicates([2, 2, 3]) - 1 -> 1
sweep_out_duplicates([2, 2, 3, 3, 3, 7]) - 1 -> 2
sweep_out_duplicates(arr) -> 3
arr[:3] -> [2, 3, 7]
`,
  "Coin Change": `fewest_spheres([1, 3, 4], 6) -> 2
fewest_spheres([], 0) -> 0
[fewest_spheres([], i) for i in range(1, 7)] -> [-1, -1, -1, -1, -1, -1]
[fewest_spheres([1], i) for i in range(7)] -> [0, 1, 2, 3, 4, 5, 6]
fewest_spheres([1, 3], 3) -> 1
fewest_spheres([1, 3], 6) -> 2
fewest_spheres([1, 3], 6) == fewest_spheres([1, 3], 3) + 1 -> True
fewest_spheres([1, 3, 4], 4) -> 1
fewest_spheres([1, 3, 4], 5) -> 2
`,
  Memoization: `nest_count(5) -> 5
_ = 0
class Ledger(dict):
    hits = []
    def __contains__(self, k):
        found = dict.__contains__(self, k)
        if found:
            Ledger.hits.append(k)
        return found
ledger = Ledger()
nest_count(5, ledger) -> 5
Ledger.hits -> [2, 3]
dict(sorted(ledger.items())) -> {2: 1, 3: 2, 4: 3, 5: 5}
(nest_count(1), nest_count(0)) -> (1, 0)
[nest_count(n) for n in (2, 3, 4)] -> [1, 2, 3]
inner = Ledger()
nest_count(4, inner) -> 3
3 in inner and 5 not in inner -> True
`,
  "Heavy Light Decomposition": `trail_map = [[1, 2, 3], [0, 4, 5], [0], [0, 6], [1], [1], [3]]
supplies = [1, 2, 3, 4, 5, 6, 7]
ledger = MainTrailLedger(trail_map, supplies)
[supplies[v] for v in range(7)] -> [1, 2, 3, 4, 5, 6, 7]
sorted(trail_map[0]) -> [1, 2, 3]
sorted(trail_map[1][1:]) -> [4, 5]
trail_map[3][1:] -> [6]
ledger.head -> [0, 0, 2, 3, 0, 5, 3]
[v for v in range(7) if ledger.head[v] == 0] -> [0, 1, 4]
[v for v in range(7) if ledger.head[v] == 3] -> [3, 6]
ledger.depth[3] > ledger.depth[ledger.head[4]] -> True
ledger._range_sum(ledger.pos[3], ledger.pos[6]) -> 11
4 + 7 -> 11
ledger.parent[3] -> 0
ledger._range_sum(ledger.pos[0], ledger.pos[4]) -> 8
1 + 2 + 5 -> 8
ledger.query_path(4, 6) -> 19
ledger.update(0, 10)
ledger.query_path(4, 6) -> 28
`,
  "Suffix Array": `_ = 0
class LoggedList(list):
    rounds = []
    def sort(self, *a, **kw):
        super().sort(*a, **kw)
        LoggedList.rounds.append([*self])
list = LoggedList
log = "banana"
sa = sort_track_log(log)
sa -> [5, 3, 1, 0, 4, 2]
len(LoggedList.rounds) -> 2
[log[i:i + 2] for i in LoggedList.rounds[0]] -> ['a', 'an', 'an', 'ba', 'na', 'na']
[log[i:i + 4] for i in LoggedList.rounds[1]] -> ['a', 'ana', 'anan', 'bana', 'na', 'nana']
len(set(log[i:i + 4] for i in LoggedList.rounds[1])) -> 6
track_log_lcp(log, sa) -> [1, 3, 0, 0, 2, 0]
`,
  "Interpolation Search": `sizes = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
size_guess_search(sizes, 70) -> 6
0 + int((9 * (70 - 10)) / (100 - 10)) -> 6
(9 * (70 - 10)) / (100 - 10) -> 6.0
sizes[6] -> 70
_ = 0
class Probe(list):
    seen = []
    def __getitem__(self, i):
        Probe.seen.append(i)
        return list.__getitem__(self, i)
size_guess_search(Probe(sizes), 70) -> 6
set(Probe.seen) - {0, 9} -> {6}
`,
  "Heap Sort": `pile = [4, 10, 3, 5, 1]
step = [4, 10, 3, 5, 1]
len(step) // 2 - 1 -> 1
sift_material_down(step, 5, 1)
step -> [4, 10, 3, 5, 1]
_ = 0
swaps = []
real = sift_material_down
def sift_material_down(arr, n, i):
    swaps.append(i)
    real(arr, n, i)
sift_material_down(step, 5, 0)
step -> [10, 5, 3, 4, 1]
swaps -> [0, 1, 3]
len(swaps) - 1 -> 2
sift_material_down = real
step[4], step[0] = step[0], step[4]
sift_material_down(step, 4, 0)
step -> [5, 4, 3, 1, 10]
material_pile_sort(pile) -> [1, 3, 4, 5, 10]
`,
  "Sieve of Atkin": `_ = 0
def flips(z, n):
    count, r = 0, int(n ** 0.5)
    for x in range(1, r + 1):
        for y in range(1, r + 1):
            count += 4 * x * x + y * y == z and z % 12 in (1, 5)
            count += 3 * x * x + y * y == z and z % 12 == 7
            count += x > y and 3 * x * x - y * y == z and z % 12 == 11
    return count
primes = crate_tag_sieve(100)
4 * 1 ** 2 + 3 ** 2 -> 13
13 % 12 -> 1
flips(13, 100) -> 1
13 in primes -> True
4 * 2 ** 2 + 3 ** 2 -> 25
25 % 12 -> 1
flips(25, 100) -> 1
flips(5, 100) % 2 -> 1
5 in primes -> True
[m for m in (25, 50, 75, 100) if m in primes] -> []
(flips(2, 100), flips(3, 100)) -> (0, 0)
primes[:2] -> [2, 3]
primes == crate_tag_sieve_wheel(100) -> True
`,
  "Matrix Spiral Traversal": `area_map = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]
(len(area_map), len(area_map[0])) -> (3, 4)
route = sweep_map_spiral(area_map)
route[:4] -> [1, 2, 3, 4]
route[4:6] -> [8, 12]
route[6:9] -> [11, 10, 9]
route[9:10] -> [5]
sweep_map_spiral([row[1:-1] for row in area_map[1:-1]]) -> [6, 7]
route -> [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]
`,
  "DFS Linked List": `first = TrailMarker(3, TrailMarker(7, TrailMarker(1)))
[first.val, first.next.val, first.next.next.val] -> [3, 7, 1]
first.next.next.next is None -> True
follow_marker_chain(first) -> [3, 7, 1]
first.next.next.next = first.next
follow_marker_chain(first) -> [3, 7, 1]
`,
  "Maximum Bipartite Matching": `accepts = [[1, 1], [1, 0]]
  hunter A is row 0 and hunter B is row 1; quest 1 is column 0 and quest 2 is column 1
asked = []
_ = 0
class Row(list):
    def __init__(self, hunter, cells):
        super().__init__(cells)
        self.hunter = hunter
    def __getitem__(self, v):
        asked.append(("AB"[self.hunter], v + 1))
        return list.__getitem__(self, v)
logged = [Row(0, accepts[0]), Row(1, accepts[1])]
pair_hunters_with_quests(logged, 1, 2) -> 1
asked -> [('A', 1)]
asked.clear()
pair_hunters_with_quests(logged, 2, 2) -> 2
asked -> [('A', 1), ('B', 1), ('A', 1), ('A', 2)]
pair_hunters_with_quests([[1, 1], [1, 0]], 2, 2) -> 2
`,
  "Heap Implementation": `heap = UrgentQuestHeap()
for k in [5, 3]: heap.insert(k)
heap.heap -> [3, 5]
heap.insert(8)
heap.heap -> [3, 5, 8]
swapped = []
real_swap = heap.swap
heap.swap = lambda i, j: (swapped.append((heap.heap[i], heap.heap[j])), real_swap(i, j))[1]
heap.heap.append(1)
heap.heap.index(1) -> 3
heap.parent(3) -> 1
heap._bubbleUp(3)
swapped -> [(1, 5), (1, 3)]
heap.heap -> [1, 3, 8, 5]
swapped.clear()
heap.extractMin() -> 1
swapped -> [(5, 3)]
heap.heap -> [3, 5, 8]
`,
  "Fenwick Tree": `_ = 0
class Logged(list):
    reads, writes = [], []
    def __getitem__(self, i):
        Logged.reads.append(i)
        return list.__getitem__(self, i)
    def __setitem__(self, i, v):
        Logged.writes.append(i)
        list.__setitem__(self, i, v)
tally = SeasonHaulTally(8)
tally.tree = Logged(tally.tree)
tally.update(3, 5)
Logged.writes -> [3, 4, 8]
3 + (3 & -3) -> 4
4 + (4 & -4) -> 8
(3 + 1, 4 + 4) -> (4, 8)
Logged.reads.clear()
tally.query(5) -> 5
Logged.reads -> [5, 4]
5 - (5 & -5) -> 4
4 - (4 & -4) -> 0
5 - 1 -> 4
tally.range_query(3, 5) == tally.query(5) - tally.query(2) -> True
tally.range_query(3, 5) -> 5
`,
  "Kadane's Algorithm": `hauls = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
best_hunting_streak(hauls) -> (6, [4, -1, 2, 1])
_max = max
calls = []
max = lambda a, b: (calls.append((a, b)), _max(a, b))[1]
best_hunting_streak_total(hauls) -> 6
max = _max
streak = [_max(a, b) for a, b in calls[0::2]]
streak -> [1, -2, 4, 3, 5, 6, 1, 5]
[a for a, b in calls[0::2] if a > b] -> [1, 4]
[b - a for a, b in calls[0::2] if a > b] -> [-2, -2]
streak.index(6) -> 5
_max(streak[streak.index(6) + 1:]) -> 5
5 < 6 -> True
hauls[-2:] -> [-5, 4]
`,
  Backtracking: `log = []
_ = 0
class TrackedSet(set):
    made = 0
    def __init__(self, *a):
        super().__init__(*a)
        self.which = TrackedSet.made
        TrackedSet.made += 1
    def add(self, v):
        log.append((self.which, v))
        super().add(v)
set = TrackedSet
plans = place_sentries(4)
set = TrackedSet.__mro__[1]
plans -> [[1, 3, 0, 2], [2, 0, 3, 1]]
len(plans) -> 2
placed = [(log[k + 2][1] - log[k][1], log[k][1]) for k in range(0, len(log), 3)]
  each placement is (row, column)
placed[:5] -> [(0, 0), (1, 2), (1, 3), (2, 1), (0, 1)]
  under (0, 0), (1, 2) nothing in row 2 is placed; under (0, 0), (1, 3) nothing in row 3 is placed
_max_row_before_col1 = max(r for r, c in placed[:placed.index((0, 1))])
_max_row_before_col1 -> 2
_ = 0
def attacked(row, queens):
    return [c for c in range(4) if any(c == qc or row - c == qr - qc or row + c == qr + qc for qr, qc in queens)]
attacked(2, [(0, 0), (1, 2)]) -> [0, 1, 2, 3]
attacked(3, [(0, 0), (1, 3), (2, 1)]) -> [0, 1, 2, 3]
`,
  "State Compression DP": `fees = [[9, 2, 7, 8], [6, 4, 3, 7], [5, 8, 1, 8], [7, 6, 9, 4]]
(len(fees), len(fees[0])) -> (4, 4)
assign_hunters_to_quests(fees) -> 13
  board[mask] with k bits set is the cheapest assignment of hunters 0 .. k minus 1 to the quests in mask
cheapest = lambda mask: assign_hunters_to_quests([[fees[h][q] for q in range(4) if mask >> q & 1] for h in range(bin(mask).count("1"))])
cheapest(0) -> 0
fees[0][1] -> 2
cheapest(0b0010) -> 2
bin(0b0010).count("1") -> 1
fees[1][0] -> 6
cheapest(0b0011) -> 8
2 + 6 -> 8
fees[2][2] -> 1
cheapest(0b0111) -> 9
fees[3][3] -> 4
cheapest(0b1111) -> 13
9 + 4 -> 13
from itertools import permutations
min(sum(fees[h][p[h]] for h in range(4)) for p in permutations(range(4))) -> 13
`,
  "Interval Scheduling": `quest_board = [(1, 4, 5), (3, 5, 1), (0, 6, 8), (4, 7, 4), (5, 9, 6), (8, 10, 3)]
ordered = sorted(quest_board, key=lambda q: q[1])
ordered -> [(1, 4, 5), (3, 5, 1), (0, 6, 8), (4, 7, 4), (5, 9, 6), (8, 10, 3)]
[plan_quests(ordered[:i])[0] for i in range(1, 7)] -> [5, 5, 8, 9, 11, 12]
[q for q in ordered[:3] if q[1] <= 4] -> [(1, 4, 5)]
4 + 5 -> 9
9 > 8 -> True
plan_quests(quest_board) -> (12, [(1, 4, 5), (4, 7, 4), (8, 10, 3)])
sum(r for _, _, r in plan_quests(quest_board)[1]) -> 12
`,
  "Knuth-Morris-Pratt": `study_track_pattern("ABABC") -> [0, 0, 1, 2, 0]
read_tracks("ABABABC", "ABABC") -> 2
seen = []
_ = 0
class Logged(str):
    def __getitem__(self, k):
        seen.append((self.tag, k))
        return str.__getitem__(self, k)
text = Logged("ABABABC")
text.tag = "T"
pattern = Logged("ABABC")
pattern.tag = "P"
read_tracks(text, pattern) -> 2
pairs = seen[[t for t, k in seen].index("T") - 1:]
steps = [(pairs[k + 1][1], pairs[k][1]) for k in range(0, len(pairs), 2)]
  each step is (text index i, pattern index j)
steps -> [(0, 0), (1, 1), (2, 2), (3, 3), (4, 4), (4, 2), (5, 3), (6, 4)]
"ABABABC"[4], "ABABC"[4] -> ('A', 'C')
study_track_pattern("ABABC")[3] -> 2
"ABABABC"[4] == "ABABC"[2] -> True
len("ABABC") -> 5
7 - 5 -> 2
`,
  "Jump Search": `sizes = [3, 7, 12, 18, 21, 25, 30, 34, 41, 47, 52, 58, 63, 70, 77, 85]
len(sizes) -> 16
int(len(sizes) ** 0.5) -> 4
waypoint_leap_search(sizes, 52) -> 10
_ = 0
class Probe(list):
    seen = []
    def __getitem__(self, i):
        Probe.seen.append(i)
        return list.__getitem__(self, i)
waypoint_leap_search(Probe(sizes), 52) -> 10
order = list(dict.fromkeys(Probe.seen))
order -> [3, 7, 11, 8, 9, 10]
[sizes[i] for i in order[:3]] -> [18, 34, 58]
18 < 52 and 34 < 52 and not 58 < 52 -> True
(order[3], order[2]) -> (8, 11)
[sizes[i] for i in order[3:]] -> [41, 47, 52]
`,
  "Insertion Sort": `ranks = [5, 2, 4, 6, 1]
slot_hunters([5, 2]) + ranks[2:] -> [2, 5, 4, 6, 1]
slot_hunters([5, 2, 4]) + ranks[3:] -> [2, 4, 5, 6, 1]
slot_hunters([5, 2, 4, 6]) + ranks[4:] -> [2, 4, 5, 6, 1]
_ = 0
class Logged(list):
    writes = []
    def __setitem__(self, i, v):
        Logged.writes.append(v)
        list.__setitem__(self, i, v)
slot_hunters(Logged([2, 4, 5, 6, 1])) -> [1, 2, 4, 5, 6]
Logged.writes[-5:] -> [6, 5, 4, 2, 1]
slot_hunters(list(ranks)) -> [1, 2, 4, 5, 6]
`,
  "Sieve of Eratosthenes": `n = 30
calls = []
_range = range
range = lambda *a: (calls.append(a) if len(a) == 3 else None, _range(*a))[1]
primes = prime_zone_survey(30)
range = _range
calls -> [(4, 31, 2), (9, 31, 3), (25, 31, 5)]
[list(range(*c)) for c in calls][0][:3] -> [4, 6, 8]
list(range(*calls[0]))[-1] -> 30
list(range(*calls[1]))[:3] -> [9, 12, 15]
list(range(*calls[1]))[-1] -> 30
4 in [c[2] for c in calls] -> False
list(range(*calls[2])) -> [25, 30]
int(30 ** 0.5) -> 5
6 * 6 > 30 -> True
primes -> [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
`,
  "Matrix Traversal Recursive": `zone_map = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
import io, contextlib
buf = io.StringIO()
calls = []
_real = explore_map_zones
explore_map_zones = lambda m, r, c, v: (calls.append((r, c)), _real(m, r, c, v))[1]
_ = 0
with contextlib.redirect_stdout(buf):
    explore_map_zones(zone_map, 0, 0, [[False] * 3 for _ in range(3)])
explore_map_zones = _real
buf.getvalue().split() -> ['1', '4', '7', '8', '5', '2', '3', '6', '9']
calls[1] -> (-1, 0)
calls[2] -> (1, 0)
zone_map[1][0], zone_map[2][0] -> (4, 7)
  from 7 (row 2, column 0): up is 4 visited, down and left off the map, right is 8
calls[calls.index((2, 0)) + 1: calls.index((2, 0)) + 5] -> [(1, 0), (3, 0), (2, -1), (2, 1)]
`,
  DFS: `zones = {1: [2, 3], 2: [1, 4, 5], 3: [1, 4], 4: [2, 3], 5: [2, 6], 6: [5]}
zones[1][0] -> 2
track_deep(zones, 1) -> [1, 2, 4, 3, 5, 6]
track_deep(zones, 2, {1}) -> [2, 4, 3, 5, 6]
track_deep(zones, 4, {1, 2}) -> [4, 3]
track_deep(zones, 3, {1, 2, 4}) -> [3]
track_deep(zones, 5, {1, 2, 3, 4}) -> [5, 6]
`,
  "Kosaraju's Algorithm": `trails = {"A": ["B"], "B": ["C"], "C": ["A", "D"], "D": ["E"], "E": ["D"]}
finished = []
_reversed = reversed
reversed = lambda seq: (finished.extend(seq), _reversed(seq))[1]
regions = find_trail_regions(trails)
reversed = _reversed
finished -> ['E', 'D', 'C', 'B', 'A']
regions -> [['A', 'C', 'B'], ['D', 'E']]
sorted(u for u in trails if "D" in trails[u]) -> ['C', 'E']
`,
  "Monotonic Queue": `sizes = [4, 2, 12, 3, 8, 1, 5]
k = 3
snapshots = []
_deque = deque
_ = 0
class deque(_deque):
    def append(self, x):
        super().append(x)
        snapshots.append([sizes[i] for i in self])
largest_recent_sighting(sizes, 3) -> [12, 12, 12, 8, 8]
deque = _deque
snapshots -> [[4], [4, 2], [12], [12, 3], [12, 8], [8, 1], [8, 5]]
sizes.index(12) -> 2
5 - 3 >= 2 -> True
`,
  "Red-Black Tree": `paints = []
_Entry = LedgerEntry
_ = 0
class LedgerEntry(_Entry):
    def __setattr__(self, name, value):
        if name == "color" and getattr(self, "key", None) is not None:
            paints.append((self.key, value))
        object.__setattr__(self, name, value)
ledger = ColorTaggedLedger()
rotations = []
_left = ledger.left_rotate
ledger.left_rotate = lambda x: (rotations.append(x.key), _left(x))[1]
ledger.insert(10)
ledger.insert(20)
ledger.level_order_traversal() -> [[{'key': 10, 'color': 'BLACK'}], [{'key': 20, 'color': 'RED'}]]
paints.clear()
ledger.insert(30)
rotations -> [10]
[p for p in paints if p[0] != 30] -> [(20, 'BLACK'), (10, 'RED'), (20, 'BLACK')]
ledger.root.key -> 20
ledger.level_order_traversal() -> [[{'key': 20, 'color': 'BLACK'}], [{'key': 10, 'color': 'RED'}, {'key': 30, 'color': 'RED'}]]
paints.clear()
ledger.insert(15)
[p for p in paints if p[0] != 15] -> [(10, 'BLACK'), (30, 'BLACK'), (20, 'RED'), (20, 'BLACK')]
ledger.level_order_traversal() -> [[{'key': 20, 'color': 'BLACK'}], [{'key': 10, 'color': 'BLACK'}, {'key': 30, 'color': 'BLACK'}], [{'key': 15, 'color': 'RED'}]]
LedgerEntry = _Entry
`,
  "Divide and Conquer": `reports = [38, 27, 43, 3, 9, 82, 10]
mid = len(reports) // 2
(reports[:mid], reports[mid:]) -> ([38, 27, 43], [3, 9, 82, 10])
sort_reports([38, 27, 43]) -> [27, 38, 43]
sort_reports([3, 9, 82, 10]) -> [3, 9, 10, 82]
merge_piles([27, 38, 43], [3, 9, 10]) -> [3, 9, 10, 27, 38, 43]
merge_piles([27, 38, 43], [3, 9, 10, 82]) -> [3, 9, 10, 27, 38, 43, 82]
sort_reports(reports) -> [3, 9, 10, 27, 38, 43, 82]
`,
  "Two Sum": `values = [4, 7, 2, 9]
forge_price_pair(values, 13) -> [0, 3]
_ = 0
class Probe(list):
    seen = []
    def __getitem__(self, i):
        Probe.seen.append(i)
        return list.__getitem__(self, i)
forge_price_pair(Probe(values), 13) -> [0, 3]
pairs = list(zip(Probe.seen[0::2], Probe.seen[1::2]))
pairs -> [(0, 1), (0, 2), (0, 3)]
[values[i] + values[j] for i, j in pairs] -> [11, 6, 13]
`,
  "Probability DP": `row = lambda i: [chance_of_at_least_k_gems(i, j) - chance_of_at_least_k_gems(i, j + 1) for j in range(i + 1)]
row(0) -> [1]
row(0)[0] -> 1
row(1) -> [0.5, 0.5]
row(2) -> [0.25, 0.5, 0.25]
row(3) -> [0.125, 0.375, 0.375, 0.125]
row(3)[2] + row(3)[3] -> 0.5
0.375 + 0.125 -> 0.5
chance_of_at_least_k_gems(3, 2) -> 0.5`,
  "Fractional Knapsack": `values = [60, 100, 120]
weights = [10, 20, 30]
[v / w for v, w in zip(values, weights)] == [6, 5, 4] -> True
pack_pouch(values[:1], weights[:1], 50) -> 60
50 - weights[0] -> 40
pack_pouch(values[:2], weights[:2], 50) -> 160
50 - weights[0] - weights[1] -> 20
pack_pouch([120], [30], 20) -> 80.0
4 * 20 -> 80
pack_pouch(values, weights, 50) - pack_pouch(values[:2], weights[:2], 50) -> 80.0
pack_pouch(values, weights, 50) -> 240.0
int(pack_pouch(values, weights, 50)) -> 240`,
  "Z Algorithm": `joined = list("aba") + [None] + list("ababa")
zz = track_z_array(joined)
zz[4:] -> [3, 0, 3, 0, 1]
[i for i, z in enumerate(zz) if z == 3] -> [4, 6]
[4 - 3 - 1, 6 - 3 - 1] -> [0, 2]
match_track_pattern("ababa", "aba") -> [0, 2]`,
  "Binary Search on Answer": `tested = []
lowest_winning_level(1, 16, lambda level: tested.append(level) or level >= 11) -> 11
tested -> [8, 12, 10, 11]
(1 + 16) // 2 -> 8
8 + 1 -> 9
(9 + 16) // 2 -> 12
(9 + 12) // 2 -> 10
10 + 1 -> 11
(11 + 12) // 2 -> 11
lowest_winning_level(1, 16, lambda level: level >= 11) -> 11`,
  "Shell Sort": `box = [9, 8, 3, 7, 5, 6, 4, 1]
len(box) // 2 -> 4
chain_pass = lambda a, g: (lambda r: [r.__setitem__(slice(k, None, g), wide_gap_box_sort(a[k::g])) for k in range(g)] and r)(list(a))
after4 = chain_pass(box, 4)
after4 -> [5, 6, 3, 1, 9, 8, 4, 7]
4 // 2 -> 2
after2 = chain_pass(after4, 2)
after2[0::2] -> [3, 4, 5, 9]
after2[1::2] -> [1, 6, 7, 8]
after2 -> [3, 1, 4, 6, 5, 7, 9, 8]
2 // 2 -> 1
wide_gap_box_sort(list(after2)) -> [1, 3, 4, 5, 6, 7, 8, 9]
wide_gap_box_sort(list(box)) -> [1, 3, 4, 5, 6, 7, 8, 9]`,
  "Extended Euclidean": `35 % 15 -> 5
15 % 5 -> 0
scale_balance(5, 0) -> (5, 1, 0)
scale_balance(15, 5) -> (5, 0, 1)
scale_balance(35, 15) -> (5, 1, -2)
35 * 1 + 15 * (-2) -> 5
scale_balance(3, 11)[0] -> 1
scale_balance(3, 11)[1] % 11 -> 4
balance_inverse(3, 11) -> 4
3 * 4 -> 12
12 % 11 -> 1`,
  "Matrix Operations": `a = [[1, 2], [3, 4]]
b = [[5, 6], [7, 8]]
add_ledgers(a, b) -> [[6, 8], [10, 12]]
multiply_ledgers(a, b)[0][0] -> 19
1 * 5 + 2 * 7 -> 19
multiply_ledgers(a, b) -> [[19, 22], [43, 50]]
flip_ledger(a) -> [[1, 3], [2, 4]]`,
  "BFS Linked List": `looping = Clearing(1, Clearing(2, Clearing(3)))
looping.next.next.next = looping.next
[looping.val, looping.next.val, looping.next.next.val] -> [1, 2, 3]
looping.next.next.next.val -> 2
walk_single_trail(looping) -> [1, 2, 3]`,
  "Graph Representation": `zm = ZoneMatrixMap(4)
zm.add_edge(0, 1, 3)
zm.add_edge(1, 2, 5)
[zm.matrix[0][1], zm.matrix[1][0]] -> [3, 3]
[zm.matrix[1][2], zm.matrix[2][1]] -> [5, 5]
zm.has_edge(0, 1) -> True
zl = ZoneListMap(4)
zl.add_edge(0, 1)
zl.add_edge(1, 2)
zl.adj_list -> [[1], [0, 2], [1], []]
zl.get_neighbors(1) -> [0, 2]
zl.get_neighbors(3) -> []
tl = TrailLogMap(4)
tl.add_edge(1, 2, 5)
tl.add_edge(0, 1, 3)
len(tl.get_edges()) -> 2
tl.sort_by_weight()
[t.weight for t in tl.get_edges()] -> [3, 5]`,
  "Hungarian Algorithm": `costs = [[4, 1, 3], [2, 0, 5], [3, 2, 2]]
[row.index(min(row)) for row in costs[:2]] -> [1, 1]
costs[1][0] - costs[1][1] -> 2
assign_hunters([[4, 1, 3], [2, 0, 5], [9, 9, 9]])[:2] -> [1, 0]
assign_hunters(costs) -> [1, 0, 2]
[costs[0][1], costs[1][0], costs[2][2]] -> [1, 2, 2]
sum(costs[i][j] for i, j in enumerate(assign_hunters(costs))) -> 5
1 + 2 + 2 -> 5`,
  "Stack Implementation": `pouch = ItemPouch()
pouch.push("Potion")
pouch.push("Trap")
pouch.push("Flash Bomb")
pouch.peek() -> 'Flash Bomb'
pouch.size() -> 3
pouch.pop() -> 'Flash Bomb'
pouch.pop() -> 'Trap'
pouch.size() -> 1
pouch.items -> ['Potion']`,
  "Inorder Traversal": `main = PatrolCamp(4)
main.left = PatrolCamp(2)
main.right = PatrolCamp(6)
main.left.left = PatrolCamp(1)
main.left.right = PatrolCamp(3)
[main.val, main.left.val, main.left.left.val] -> [4, 2, 1]
patrol_left_camp_right_iterative(main) -> [1, 2, 3, 4, 6]
patrol_left_camp_right(main) -> [1, 2, 3, 4, 6]`,
  "Two Sum Two Pointers": `bounties = [8, 3, 5, 1]
pairs = sorted((value, i) for i, value in enumerate(bounties))
pairs -> [(1, 3), (3, 1), (5, 2), (8, 0)]
pairs[0][0] + pairs[-1][0] -> 9
[pairs[0][1], pairs[-1][1]] -> [3, 0]
find_bounty_pair(bounties, 9) -> [0, 3]`,
  "Edit Distance": `[rewrite_notice("TIGREX"[:i], "") for i in range(7)] -> [0, 1, 2, 3, 4, 5, 6]
[rewrite_notice("", "TIGER"[:j]) for j in range(6)] -> [0, 1, 2, 3, 4, 5]
[rewrite_notice("TIGREX"[:i], "TIGER"[:i]) for i in range(1, 4)] -> [0, 0, 0]
rewrite_notice("TIGREX", "TIGEX") -> 1
rewrite_notice("TIGEX", "TIGER") -> 1
rewrite_notice("TIGREX", "TIGER") -> 2`,
  "Huffman Coding": `root = build_signal_tree({"Rathalos": 5, "Rathian": 2, "Kirin": 1, "Tigrex": 1})
[root.left.right.left.char, root.left.right.right.char, root.left.right.freq] -> ['Kirin', 'Tigrex', 2]
[root.left.left.char, root.left.left.freq, root.left.freq] -> ['Rathian', 2, 4]
[root.right.char, root.right.freq, root.freq] -> ['Rathalos', 5, 9]
codes = assign_signals(root)
codes -> {'Rathalos': '1', 'Rathian': '00', 'Kirin': '010', 'Tigrex': '011'}
sum(f * len(codes[m]) for m, f in {"Rathalos": 5, "Rathian": 2, "Kirin": 1, "Tigrex": 1}.items()) -> 15
(4 - 1).bit_length() -> 2
9 * 2 -> 18`,
  "Zigzag Traversal": `camp = ZoneNode(1, ZoneNode(2, ZoneNode(4), ZoneNode(5)), ZoneNode(3, ZoneNode(6), ZoneNode(7)))
switchback_sweep(camp)[0] -> [1]
switchback_sweep(camp)[1] -> [3, 2]
switchback_sweep(camp)[2] -> [4, 5, 6, 7]`,
  "Binary Search": `sizes = [12, 18, 25, 31, 40, 47, 55]
(0 + 6) // 2 -> 3
sizes[3] -> 31
[3 + 1, len(sizes) - 1] -> [4, 6]
(4 + 6) // 2 -> 5
sizes[5] -> 47
(4 + 4) // 2 -> 4
sizes[4] -> 40
crown_ledger_search(sizes, 40) -> 4`,
  "Quick Sort": `haul = [7, 2, 9, 4, 5]
haul[-1] -> 5
split_pile(haul, 0, 4) -> 2
[haul[i] for i in (0, 1, 4, 3, 2)] -> [2, 4, 9, 7, 5]
list(haul) -> [2, 4, 5, 7, 9]
[haul[:2], haul[3:]] -> [[2, 4], [7, 9]]
sort_material_haul([7, 2, 9, 4, 5]) -> [2, 4, 5, 7, 9]`,
  "Bucket Sort": `sizes = [42, 32, 23, 52, 25]
[min(sizes), max(sizes), max(sizes) - min(sizes), len(sizes)] -> [23, 52, 29, 5]
42 - 23 -> 19
int(19 / 29 * 4) -> 2
[int((s - 23) / 29 * (len(sizes) - 1)) for s in sizes] -> [2, 1, 0, 4, 0]
size_bucket_sort(sizes) -> [23, 25, 32, 42, 52]`,
  "Matrix Chain Multiplication": `p = [10, 30, 5, 60]
[(p[i], p[i + 1]) for i in range(3)] -> [(10, 30), (30, 5), (5, 60)]
ms = plan_table_chain(p)
m = ms[0]
s = ms[1]
m[0][1] -> 1500
10 * 30 * 5 -> 1500
10 * 5 * 60 -> 3000
m[0][1] + 10 * 5 * 60 -> 4500
30 * 5 * 60 + 10 * 30 * 60 -> 27000
m[1][2] + 10 * 30 * 60 -> 27000
m[0][2] -> 4500
write_table_order(s, 0, 2) -> '((A1 x A2) x A3)'`,
  "Bellman-Ford": `routes = {"A": {"B": 4, "C": 5}, "B": {}, "C": {"B": -3}}
relax = lambda g, d: ([d.__setitem__(v, d[u] + w) for u in g for v, w in g[u].items() if d[u] + w < d[v]], d)[1]
d = {"A": 0, "B": float("inf"), "C": float("inf")}
0 + 4 -> 4
5 + (-3) -> 2
relax(routes, d) -> {'A': 0, 'B': 2, 'C': 5}
relax(routes, dict(d)) == d -> True
stamina_routes(routes, "A") -> {'A': 0, 'B': 2, 'C': 5}
looped = {"A": {"B": 4, "C": 5}, "B": {"C": 1}, "C": {"B": -3}}
-3 + 1 -> -2
stamina_routes(looped, "A") -> None`,
  "Floyd Cycle Detection": `clearings = [Clearing(v) for v in range(1, 6)]
for here, there in zip(clearings, clearings[1:]):
    here.next = there
dead_end = clearings[0]
patrol_loops(dead_end) -> False
find_loop_start(dead_end) -> None
clearings[4].next = clearings[2]
patrol_loops(clearings[0]) -> True
find_loop_start(clearings[0]).val -> 3`,
  "Strongly Connected Components": `zone_map = [[1], [2, 3], [0], [4], [5], [3]]
[zone_map[0], zone_map[1][0], zone_map[2]] -> [[1], 2, [0]]
[zone_map[3], zone_map[4], zone_map[5]] -> [[4], [5], [3]]
3 in zone_map[1] -> True
regions = ledge_regions(zone_map)
regions[0] -> [5, 4, 3]
min(regions[0]) -> 3
regions[1] -> [2, 1, 0]
min(regions[1]) -> 0`,
  "Linked List": `train = CartTrain()
walk = lambda cart: [cart.data] + walk(cart.next) if cart else []
train.append("Potion")
train.append("Mega Potion")
train.prepend("Antidote")
walk(train.head) -> ['Antidote', 'Potion', 'Mega Potion']
train.insert("Herb", 1)
walk(train.head) -> ['Antidote', 'Herb', 'Potion', 'Mega Potion']
train.delete("Potion")
walk(train.head) -> ['Antidote', 'Herb', 'Mega Potion']
train.insert("Ration", 10)
walk(train.head) -> ['Antidote', 'Herb', 'Mega Potion']`,
  "Fast and Slow Pointers": `camps = CampChain()
for number in [1, 2, 3, 4, 5]:
    camps.append(number)
h = camps.head
[h.next.data, h.next.next.data] -> [2, 3]
[h.next.next.data, h.next.next.next.next.data] -> [3, 5]
h.next.next.next.next.next is None -> True
middle_camp(h).data -> 3
even = CampChain()
for number in [1, 2, 3, 4, 5, 6]:
    even.append(number)
middle_camp(even.head).data -> 4`,
  "Bit Manipulation": `0b0101 -> 5
[i for i in range(4) if ItemBoxFlags.get_bit(5, i)] -> [0, 2]
ItemBoxFlags.get_bit(5, 1) -> False
ItemBoxFlags.set_bit(5, 1) -> 7
ItemBoxFlags.clear_bit(7, 0) -> 6
ItemBoxFlags.toggle_bit(6, 3) -> 14
0b1110 -> 14
ItemBoxFlags.count_set_bits(14) -> 3`,
  "Dynamic Programming Iterative": `[count_cliff_routes(i) for i in range(6)] -> [1, 1, 2, 3, 5, 8]
[count_cliff_routes(0), count_cliff_routes(1)] -> [1, 1]
count_cliff_routes(4) + count_cliff_routes(3) -> 8
count_cliff_routes(5) -> 8
count_cliff_routes_rolling(5) -> 8`,
  "Bitwise DP": `cost = [[0, 10, 15], [10, 0, 20], [15, 20, 0]]
[cost[0][1], cost[0][2], cost[1][2]] -> [10, 15, 20]
[0b001, 0b011, 0b101, 0b111] -> [1, 3, 5, 7]
patrol_route_cost(1, [[0]]) -> 0
patrol_route_cost(2, [[0, 10], [0, 0]]) -> 10
patrol_route_cost(2, [[0, 15], [0, 0]]) -> 15
best111 = lambda c: patrol_route_cost(3, [[0, 10, 15], [0 if c == 1 else 10**9, 0, 20], [0 if c == 2 else 10**9, 20, 0]])
best111(2) -> 30
best111(1) -> 35
30 + 15 -> 45
35 + 10 -> 45
patrol_route_cost(3, cost) -> 45`,
  "AVL Tree": `led = HunterRankLedger()
n30 = RankNode(30)
n10 = RankNode(10)
n20 = RankNode(20)
n30.left = n10
n10.right = n20
led.update(n10)
led.update(n30)
led.balance(n30) -> 2
led.balance(n10) -> -1
led.height(n30) -> 3
top = led.rebalance(n30)
[top.key, top.left.key, top.right.key] -> [20, 10, 30]
top.height -> 2
zig = HunterRankLedger()
for rank in [30, 10, 20]:
    zig.insert(rank)
[zig.root.key, zig.root.left.key, zig.root.right.key, zig.root.height] -> [20, 10, 30, 2]`,
  "Suffix Tree": `t = ExpeditionLogArchive.__new__(ExpeditionLogArchive)
t.text = "abcab$"
t.root = LogNode(-1, [-1])
t.root.suffix_link = t.root
t.leaf_end = [-1]
t.active_node = t.root
t.active_edge = 0
t.active_length = 0
t.remaining = 0
for pos in range(3):
    t.extend(pos)
sorted(t.root.children) -> ['a', 'b', 'c']
t.remaining -> 0
t.extend(3)
[t.remaining, t.active_length, sorted(t.root.children)] -> [1, 1, ['a', 'b', 'c']]
t.extend(4)
[t.remaining, t.active_length] -> [2, 2]
t.extend(5)
sorted(t.root.children) -> ['$', 'a', 'b', 'c']
ab = t.root.children["a"]
t.text[ab.start:ab.end[0] + 1] -> 'ab'
sorted(ab.children) -> ['$', 'c']
ab.suffix_link is t.root.children["b"] -> True
sorted(t.root.children["b"].children) -> ['$', 'c']
c = t.root.children["c"]
t.text[c.start:c.end[0] + 1] -> 'cab$'
ExpeditionLogArchive("abcab").contains("cab") -> True`,
  Quickselect: `sizes = [7, 2, 9, 4, 1]
2 - 1 -> 1
picks = iter([3, 1])
snaps = []
saved_randint = random.randint
random.randint = lambda a, b: snaps.append(list(sizes)) or next(picks)
kth_smallest_monster(sizes, 2) -> 2
random.randint = saved_randint
[snaps[0][3], snaps[1][1]] -> [4, 1]
snaps[1] -> [2, 1, 4, 7, 9]
snaps[1].index(4) -> 2
sorted(snaps[1][:2]) -> [1, 2]
sizes -> [1, 2, 4, 7, 9]
[sizes.index(1), sizes[1]] -> [0, 2]`,
  "Stack Sort": `inp = SupplyCrate()
out = SupplyCrate()
for x in [3, 1, 2]:
    inp.push(x)
inp.peek() -> 2
step = lambda: (lambda held: ([inp.push(out.pop()) for _ in iter(lambda: not out.is_empty() and out.peek() < held, False)], out.push(held)))(inp.pop())
step()
[inp.items, out.items] -> [[3, 1], [2]]
step()
[inp.items, out.items] -> [[3], [2, 1]]
step()
[inp.items, out.items] -> [[1, 2], [3]]
step()
step()
[inp.items, out.items] -> [[], [3, 2, 1]]
two_crate_sort([3, 1, 2]) -> [1, 2, 3]`,
  "Miller-Rabin Primality Test": `221 - 1 -> 220
2**2 * 55 -> 220
[(220 & -220).bit_length() - 1, 220 >> 2] -> [2, 55]
forge_mod_power(137, 55, 221) -> 188
pow(188, 2, 221) -> 205
forge_mod_power(174, 55, 221) -> 47
pow(47, 2, 221) -> 220
13 * 17 -> 221
saved_randint = random.randint
random.randint = lambda a, b: 137
authenticate_material(221, 1) -> False
random.randint = lambda a, b: 174
authenticate_material(221, 1) -> True
random.randint = saved_randint`,
  "A* Search": `m = ExpeditionMap()
m.nodes = [{"x": 0, "y": 0}, {"x": 2, "y": 0}, {"x": 0, "y": 3}, {"x": 4, "y": 0}]
m.edges = [[0, 1], [1, 3], [0, 2], [2, 3]]
[m.cost(0, 1), m.cost(1, 3), m.cost(0, 2), m.cost(2, 3)] -> [2.0, 2.0, 3.0, 5.0]
[distance_to_nest(1, 3, m), distance_to_nest(2, 3, m)] -> [2.0, 5.0]
expanded = []
plain_neighbors = m.neighbors
m.neighbors = lambda node: expanded.append(node) or plain_neighbors(node)
pushes = []
plain_put = CampQueue.put
CampQueue.put = lambda self, item, priority: pushes.append((item, priority)) or plain_put(self, item, priority)
guided_route_to_nest(0, 3, m) -> [0, 1, 3]
pushes -> [(0, 0), (1, 4.0), (2, 8.0), (3, 4.0)]
[2 + 2, 3 + 5, 4 + 0] -> [4, 8, 4]
expanded -> [0, 1]
2 in expanded -> False`,
  "Dijkstra's Algorithm": `trails = {"A": {"B": 4, "C": 1}, "C": {"B": 2}, "B": {"D": 1}}
pops = []
plain_heappop = heappop
heappop = lambda pq: (lambda item: pops.append(item) or item)(plain_heappop(pq))
fastest_routes_from_camp(trails, "A") -> {'A': 0, 'B': 3, 'C': 1, 'D': 4}
pops -> [(0, 'A'), (1, 'C'), (3, 'B'), (4, 'B'), (4, 'D')]
1 + 2 -> 3
3 + 1 -> 4`,
  "Network Flow": `net = SupplyNetwork(4)
for fr, to, cap in [(0, 1, 3), (0, 2, 2), (1, 2, 1), (1, 3, 2), (2, 3, 3)]:
    net.add_edge(fr, to, cap)
levels = []
plain_bfs = net.bfs_level
net.bfs_level = lambda s, t, level: (lambda r: levels.append(list(level)) or r)(plain_bfs(s, t, level))
steps = []
plain_dfs = net.dfs_flow
net.dfs_flow = lambda v, t, f, level, ptr: (lambda d: (steps.append((v, d)) if d > 0 else None) or d)(plain_dfs(v, t, f, level, ptr))
net.dinic(0, 3) -> 5
levels[0] -> [0, 1, 1, 2]
levels[0][1] == levels[0][2] -> True
levels[1] -> [0, 1, 2, 3]
levels[2][3] -> -1
steps -> [(3, 2), (1, 2), (0, 2), (3, 2), (2, 2), (0, 2), (3, 1), (2, 1), (1, 1), (0, 1)]
2 + 2 + 1 -> 5`,
  "Hash Table": `box = ItemBoxDrawers()
box._hash = lambda key: 517
box.put("Rathalos Scale", 3)
box.table[517] -> [['Rathalos Scale', 3]]
box.put("Rathalos Scale", 5)
box.table[517] -> [['Rathalos Scale', 5]]
box.put("Kirin Horn", 1)
box.table[517] -> [['Rathalos Scale', 5], ['Kirin Horn', 1]]
len(box.table[517]) -> 2
box.get("Kirin Horn") -> 1
import contextlib
try:
    box.remove("Tigrex Fang")
    caught = None
except KeyError as e:
    caught = e.args[0]
caught -> 'Tigrex Fang'`,
  "Segment Tree": `st = ZoneMaterialTree([2, 5, 1, 4])
[st.tree[1], st.tree[2], st.tree[3]] -> [12, 7, 5]
st.query(0, 1) -> 7
st.query(2, 3) -> 5
[st.query_helper(5, 1, 1, 1, 2), st.query_helper(6, 2, 2, 1, 2)] -> [5, 1]
[st.query_helper(4, 0, 0, 1, 2), st.query_helper(7, 3, 3, 1, 2)] -> [0, 0]
st.query(1, 2) -> 6
st.update(2, 6)
[st.tree[6], st.tree[3], st.tree[1]] -> [6, 10, 17]`,
  "Prefix Sums": `hauls = [3, 1, 4, 1, 5]
prefix = haul_running_totals(hauls)
prefix -> [0, 3, 4, 8, 9, 14]
[prefix[4], prefix[1]] -> [9, 3]
prefix[4] - prefix[1] -> 6
sum(hauls[1:4]) -> 6
1 + 4 + 1 -> 6`,
  Recursion: `calls = []
plain_orders = quest_orders
quest_orders = lambda n: calls.append(n) or plain_orders(n)
quest_orders(4) -> 24
calls -> [4, 3, 2, 1]
[plain_orders(1), plain_orders(2), plain_orders(3)] -> [1, 2, 6]
[2 * 1, 3 * 2, 4 * 6] -> [2, 6, 24]`,
};

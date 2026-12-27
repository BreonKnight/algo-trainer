import { PATTERN_KEYS, PatternKey } from "@/components/features/algorithm-trainer/types/types";

export const monsterHunterExplanations: Partial<
  Record<
    PatternKey,
    {
      title: string;
      description: string;
      example: string;
      tips: string[];
    }
  >
> = {
  "Digit DP": {
    title: "Quest Number Ledger",
    description:
      "The guild numbers its quest posters from 0 up to n, but any number with two 1 digits side by side is bad luck and never printed. The clerk counts the printable numbers by choosing digits left to right with memoized recursion over three facts: the position, whether the digits so far still match n exactly (the tight flag), and the previous digit.",
    example:
      'For n = 12 the clerk writes "12" and starts at position 0, tight, previous digit 0. A first digit of 0 frees every later choice, so the second digit can be 0 to 9. A first digit of 1 keeps the tight flag, so the second digit can only be 0 to 2, and 1 is skipped because it would follow a 1. That leaves 10 numbers from the first branch and 2 (10 and 12) from the second, so the answer is 12: the 13 numbers from 0 to 12 minus the banned 11.',
    tips: [
      "The count includes 0, because leading zeros are allowed and an all zero string still reaches the end",
      "Tight stays true only while every digit so far equals n's digit; one smaller digit releases the cap to 9 for every later position",
      "Memoize on (pos, tight, prev); there are only d * 2 * 10 states, so the work is O(d) for a fixed alphabet of 10 digits",
      "Leading zeros act as prev = 0, which is safe here because 0 never forbids a following 1",
      "To count a range [a, b], compute the count up to b and subtract the count up to a minus 1",
    ],
  },
  "Dynamic Programming": {
    title: "Camp Raid Planner",
    description:
      "A row of supply camps each holds some materials, but looting two neighboring camps alerts the guild. The planner picks camps for the largest haul, which is House Robber, solved with dynamic programming: each camp's answer is built from the answers just after it, and each answer is stored so it is computed once.",
    example:
      "Camps hold [2, 7, 9, 3, 1]. The top down planner asks best(i) = max(best(i + 1), camp i plus best(i + 2)) and caches every answer. The bottom up planner walks the row keeping two totals: take (this camp looted) and skip (not looted). After all five camps take is 12 and skip is 11, so the best haul is 12: camps holding 2, 9 and 1.",
    tips: [
      "State: best(i) is the most loot from camp i to the end; past the last camp it is 0",
      "The recurrence is a choice: skip this camp, or loot it and jump two camps ahead",
      "Without the cache the top down recursion branches twice per camp and grows exponentially",
      "Both versions take O(n) time; the top down cache uses O(n) space, while the bottom up take and skip pair uses O(1)",
      "Update take and skip together (take, skip = skip + money, max(take, skip)) so the new take uses the old skip",
    ],
  },
  "Probability DP": {
    title: "Lucky Carve Odds",
    description:
      "Each carve from a defeated monster has a 0.5 chance of yielding a rare gem. The guild asks for the chance of at least k gems in n carves, and builds a table where dp[i][j] is the probability of exactly j gems after i carves. It is dynamic programming over probabilities: each cell combines two cells from the previous row.",
    example:
      "For n = 3 carves start with dp[0][0] = 1. After carve 1 the row is [0.5, 0.5]; after carve 2 it is [0.25, 0.5, 0.25]; after carve 3 it is [0.125, 0.375, 0.375, 0.125]. The chance of at least 2 gems is 0.375 plus 0.125, which is 0.5.",
    tips: [
      "dp[i][j] = 0.5 * dp[i minus 1][j minus 1] (gem) plus 0.5 * dp[i minus 1][j] (no gem); skip the first term when j is 0",
      "Each row sums to 1, which is a quick sanity check on the table",
      "A k of 0 or less is always met; the code clamps it to 0 so a negative index never wraps to the end of the row",
      "Time and space are O(n^2); only the previous row is ever read, so one row would be enough if you need less memory",
      "With a different chance p per carve, replace each 0.5 with p for a gem and 1 minus p for no gem",
    ],
  },
  "Tree (Dynamic Programming)": {
    title: "Richest Trail Through the Den",
    description:
      "Chambers of a monster den form a binary tree, and each chamber gives or costs supplies. The hunter wants the trail with the largest total, where a trail may climb up to one chamber and back down another branch. A post order DFS returns each chamber's best downward trail to its parent and updates a global best with the trail that bends at that chamber.",
    example:
      "The entrance is worth minus 10, with a side chamber worth 9 and a deeper chamber worth 20 that leads to chambers worth 15 and 7. At the 20 chamber the bending trail is 15 plus 20 plus 7 = 42, which becomes the global best. It reports 20 plus 15 = 35 upward. At the entrance the bending trail is minus 10 plus 9 plus 35 = 34, so the answer stays 42.",
    tips: [
      "Clamp each child's gain at 0 so a branch that loses supplies is simply left out",
      "The value returned to the parent uses only one side; the value used for the global best may use both sides",
      "Start the global best at negative infinity, so a den where every chamber is negative still returns its best single chamber",
      "Each chamber is visited once, so time is O(n); the recursion stack is O(h), which is O(n) for a den shaped like a single corridor",
    ],
  },
  Greedy: {
    title: "Quest Board Scheduler",
    description:
      "A hunter wants to clear as many quests from the board as possible, but can only be on one quest at a time. The greedy choice is to sort quests by end time and always take the next quest that starts after the last one taken ends. Finishing earliest leaves the most time for everything else, which is why this choice is optimal.",
    example:
      "The quests run (1, 3), (2, 5), (4, 6), (6, 8) and (5, 9). Sorted by end time, take (1, 3); skip (2, 5) because it starts before 3; take (4, 6); take (6, 8) because starting exactly at 6 is allowed; skip (5, 9). Three quests are cleared.",
    tips: [
      "Sort by end time, not start time or length: an early start can block many shorter quests",
      "The check is start >= last end, so a quest may begin at the moment the previous one ends",
      "The last end starts at negative infinity so a quest with a negative start time is still accepted",
      "The sort costs O(n log n) and the scan is O(n)",
      "Greedy works here because of a provable exchange argument; when quests carry different rewards you need weighted interval scheduling with dynamic programming instead",
    ],
  },
  "Fractional Knapsack": {
    title: "Pouch Packing on a Supply Run",
    description:
      "A hunter's pouch holds a fixed weight, and materials like ore and honey can be split into any portion. Pack by value per unit of weight: sort materials from the highest ratio to the lowest, take whole ones while they fit, then a fraction of the next to fill the pouch exactly. This greedy choice is optimal only because splitting is allowed.",
    example:
      "The pouch holds 50. Materials are worth 60, 100 and 120 with weights 10, 20 and 30, so their ratios are 6, 5 and 4. Take the first whole (value 60, room left 40), the second whole (value 160, room left 20), then 20 of the 30 units of the third for 4 * 20 = 80 more. The total is 240.",
    tips: [
      "Sorting by ratio costs O(n log n) and dominates the single pass that follows",
      "Stop after the first partial item; nothing else can fit",
      "An item with weight 0 gets an infinite ratio so it is taken first and never divides by zero",
      "This greedy fails for the 0/1 knapsack, where items cannot be split; that version needs dynamic programming",
    ],
  },
  "Binary Search Tree": {
    title: "Hunter Rank Registry",
    description:
      "The guild files hunters by rank in a binary search tree: every rank in a node's left branch is lower and every rank in its right branch is equal or higher, so insert, search and delete each follow one path down from the root. The registry supports insert, search, min, max and delete, but it never rebalances.",
    example:
      "Insert ranks 50, 30, 70, 20, 40. Searching for 40 starts at 50, goes left to 30, then right to 40. The lowest rank is the leftmost node, 20. To delete 50, which has two children, copy in the smallest rank of its right branch (70), then delete 70 from that branch.",
    tips: [
      "Equal ranks go to the right, so duplicates are kept rather than rejected",
      "Operations are O(log n) on average but O(n) when ranks arrive in sorted order, since the tree becomes a single line",
      "Deleting a node with one child just replaces it with that child; only two children require the successor copy",
      "An inorder walk of the registry lists ranks in sorted order",
      "Choose a self balancing tree such as AVL or Red-Black when inputs may be sorted",
    ],
  },
  "Lowest Common Ancestor": {
    title: "Shared Base Camp Finder",
    description:
      "Camps on an expedition map form a binary tree branching from the main camp. Given two camps p and q, find the deepest camp from which both can be reached going downward, where a camp counts as reachable from itself. One recursive search returns whatever target it finds below each camp, and the camp where both sides report back is the answer.",
    example:
      "From the main camp 3, camp 5 is on the left and camp 1 on the right; camp 2 sits under 5 and camp 4 under 2. For camps 5 and 1, the left search returns 5 and the right returns 1, so camp 3 is the answer. For camps 5 and 4, the search stops as soon as it reaches 5 and returns it; the right side returns nothing, so camp 5 is the answer.",
    tips: [
      "Return the current camp immediately when it is p or q; there is no need to look below it",
      "Targets are compared by identity, not by value, so two camps with the same label are different camps",
      "The search assumes both camps are on the map; if only one is present it returns that one, and if neither is it returns None",
      "Time is O(n) and the recursion stack is O(h), the height of the tree",
      "On a binary search tree you can instead walk down using the values and stop where p and q split",
    ],
  },
  "Z Algorithm": {
    title: "Track Pattern Matcher",
    description:
      "A scout has a pattern of footprints and a long trail of prints, and wants every spot where the pattern appears. Join pattern, a separator that matches nothing, and trail into one sequence, then compute the Z array: z[i] is how far the sequence starting at i matches the start of the sequence. Every position whose Z value equals the pattern length is a match.",
    example:
      "The pattern is aba and the trail is ababa. The joined sequence is a, b, a, separator, a, b, a, b, a. Its Z values at the trail positions are 3, 0, 3, 0, 1. The two 3s sit at joined positions 4 and 6, so the pattern appears at trail positions 0 and 2, overlapping matches included.",
    tips: [
      "Keep a window [left, right] of the farthest match with the prefix; inside it, copy z from the mirrored position when that value ends before right",
      "Only extend with fresh comparisons when the copied value reaches the window edge; right never moves backward, which gives O(n + m)",
      'The separator is None, which equals no character, so a trail containing "$" cannot fake a longer match',
      "A trail position is the joined index minus m minus 1, where m is the pattern length",
      "An empty pattern matches at every position from 0 to the trail length",
    ],
  },
  "Rabin-Karp": {
    title: "Scent Signature Search",
    description:
      "A scout looks for a monster's scent pattern in a long trail by giving every stretch of trail a numeric signature, a rolling hash. Each new window's hash comes from the previous one in O(1) by removing the left character and adding the next. Only when the hashes match does the scout compare the letters one by one.",
    example:
      "Search the trail RATHALOS for THA. Hash THA and the first window RAT. RAT does not match, so roll: drop R, shift, add H to get the hash of ATH. That fails too, so roll again to THA; the hashes match, the letters match, and the search returns index 2.",
    tips: [
      "Equal hashes can be a collision, so always confirm with a letter by letter check before returning",
      "Precompute h = d^(m minus 1) mod q, the weight of the leftmost character, so it can be subtracted when the window rolls",
      "In other languages the subtraction can leave a negative hash; add q to fix it",
      "Average time is O(n + m), but many collisions push it to O(nm); this code uses a small prime, 101, so collisions are common on long texts",
      "Return minus 1 at once when the pattern is longer than the trail",
    ],
  },
  "String Hashing": {
    title: "Inscription Fingerprints",
    description:
      "The guild archives long scroll inscriptions and wants to compare any two passages instantly. It precomputes a polynomial prefix hash and the powers of the base, so the hash of any passage s[l:r] comes out in O(1) as hash[r] minus hash[l] * power[r minus l], taken mod a large prime.",
    example:
      "For the scroll RATHIAN, build hash[0..7] and power[0..7] in one pass. To compare RAT (positions 0 to 3) with another scroll's opening RAT, compute both passage hashes with the formula and compare them. Equal hashes mean the passages are almost certainly equal.",
    tips: [
      "Preprocessing is O(n) time and space; each passage hash and comparison afterward is O(1)",
      "Slices are half open: get_hash(l, r) covers s[l] through s[r minus 1]",
      "Equal hashes almost always mean equal passages, but collisions are possible; a large prime modulus keeps them rare",
      "Two hashers can only be compared when they use the same base and modulus, which this class fixes for every instance",
      "Prefix hashes pair well with binary search, for example to find the longest common prefix of two passages in O(log n)",
    ],
  },
  "Binary Search on Answer": {
    title: "Smallest Weapon Level That Wins",
    description:
      "A smith wants the lowest weapon level that still lets a hunter beat a quest. A check(level) test is false for every level below the answer and true from the answer on, so the smith binary searches the range of levels instead of trying each one. The search returns the first level that passes.",
    example:
      "Levels run from 1 to 16 and the true answer is 11. Test 8: it fails, so left becomes 9. Test 12: it passes, so right becomes 12. Test 10: it fails, so left becomes 11. Test 11: it passes, so right becomes 11, left meets right, and the answer is 11.",
    tips: [
      "The check must be monotonic; if passing levels and failing levels interleave, binary search gives a wrong answer",
      "When check(mid) passes keep mid (right = mid) because it could be the answer; when it fails move past it (left = mid plus 1)",
      "The loop is while left < right, so it always ends with left equal to right",
      "If no level in the range passes, the code still returns max_val; check it again if that is possible",
      "Total time is O(C * log R), where C is the cost of one check and R the size of the range",
    ],
  },
  "Exponential Search": {
    title: "Leaping Trail Search",
    description:
      "Trail markers are numbered in sorted order, and a scout wants one marker without walking the whole trail. The scout leaps to marker 1, 2, 4, 8 and so on until passing the target, then runs a binary search on the last stretch. exponential_search knows the trail length; find_in_unbounded_array never asks for it and treats any marker past the end as larger than the target.",
    example:
      "Markers read [2, 3, 5, 8, 13, 21, 34, 55, 89] and the target is 34. Marker 0 is 2, not the target. Leap to index 1 (3), 2 (5), 4 (13), then 8 (89), which is past 34. Binary search indexes 4 to 8 and finds 34 at index 6.",
    tips: [
      "Check index 0 first, since doubling starts at 1 and would never look at it",
      "Doubling takes O(log i) leaps where i is the target's position, so a target near the start is found faster than a plain binary search over the whole trail",
      "The bounded version caps the right end at n minus 1; the unbounded version catches IndexError and treats it as infinity",
      "The final range is from i // 2 to i, because the previous leap was still at or below the target",
      "Uses O(1) extra space",
    ],
  },
  "Fibonacci Search": {
    title: "Golden Split Tracking",
    description:
      "A tracker searches a sorted line of footprints using Fibonacci numbers to choose where to look next, cutting the remaining stretch into unequal parts. The probe index is found with additions and subtractions only, and each step removes the part that cannot hold the target. It runs in O(log n) time with O(1) space.",
    example:
      "Footprints read [10, 22, 35, 40, 45, 50, 80, 82, 85, 90, 100] and the target is 85. The smallest Fibonacci number at least 11 is 13, with 8 and 5 before it. Probe index 4 (45): too small, so offset becomes 4 and the numbers step down to 8, 5, 3. Probe index 7 (82): too small, offset 7, numbers 5, 3, 2. Probe index 9 (90): too large, step down by two to 2, 1, 1. Probe index 8: 85, found.",
    tips: [
      "The probe is min(offset plus fib_m2, n minus 1), so it never runs past the last footprint",
      "Target larger than the probe: move offset to the probe and step down one Fibonacci number; smaller: step down two",
      "When fib_m reaches 1, one footprint may remain at offset plus 1; check it before returning minus 1",
      "Offset starts at minus 1, meaning nothing has been eliminated from the front yet",
      "Like binary search it needs sorted input; its appeal is avoiding division when computing the probe",
    ],
  },
  "Shell Sort": {
    title: "Wide Gap Item Box Sort",
    description:
      "A hunter sorts a long item box by first comparing items far apart, then closer, then neighbors. Each round is an insertion sort on items a gap apart, and the gap halves every round until it is 1, where a plain insertion sort finishes an almost sorted box. It sorts in place with O(1) extra space.",
    example:
      "The box holds [9, 8, 3, 7, 5, 6, 4, 1], so the first gap is 4. Sorting items 4 apart gives [5, 6, 3, 1, 9, 8, 4, 7]. With gap 2 the even positions become 3, 4, 5, 9 and the odd ones 1, 6, 7, 8, giving [3, 1, 4, 6, 5, 7, 9, 8]. The gap 1 round only needs a few short shifts to finish.",
    tips: [
      "Large gaps move an item far across the box in one shift, which plain insertion sort cannot do",
      "The last round must use gap 1; that is what guarantees the box is fully sorted",
      "With the n/2, n/4 gap sequence the worst case is O(n^2) and no tight average bound is known; better sequences such as Knuth's lower the worst case",
      "It is not stable, since a long jump can carry an item past an equal one",
    ],
  },
  "Selection Sort": {
    title: "Smallest Monster First",
    description:
      "A hunter lines up captured monsters by size: each pass scans the unsorted part for the smallest one and swaps it to the front of that part. The sorted front grows by one each pass and never changes again. It always makes n(n minus 1)/2 comparisons, even on sorted input, and it is not stable.",
    example:
      "Monster sizes are [29, 10, 14, 37, 13]. Pass 1 finds 10 and swaps it to the front: [10, 29, 14, 37, 13]. Pass 2 finds 13: [10, 13, 14, 37, 29]. Pass 3 finds 14 already in place and swaps it with itself. Pass 4 swaps 29 forward: [10, 13, 14, 29, 37].",
    tips: [
      "Time is O(n^2) in every case, because the scan for the minimum never stops early",
      "It makes at most one swap per pass, so it suits cases where moving an item is costly",
      "This code swaps even when the minimum is already at i; skipping the swap when min_idx equals i saves that work",
      "The long distance swap can carry a monster past another of the same size, so equal sizes may change order",
    ],
  },
  "Radix Sort": {
    title: "Digit by Digit Material Sort",
    description:
      "Materials carry integer serial numbers, and the guild sorts them one digit at a time: ones digit first, then tens, then hundreds, with a stable counting sort on each digit. It never compares two serials directly. Negative serials are sorted separately by absolute value and placed, reversed, in front.",
    example:
      "Serials are [170, 45, 75, 90, 802, 24, 2, 66]. Sorting by ones gives [170, 90, 802, 2, 24, 45, 75, 66]. Sorting by tens gives [802, 2, 24, 45, 66, 170, 75, 90]. Sorting by hundreds gives [2, 24, 45, 66, 75, 90, 170, 802].",
    tips: [
      "Each digit pass must be stable, or it scrambles the order set by the lower digits",
      "The number of passes is the digit count of the largest value, found once with max",
      "Time is O(d * (n + b)) with base b = 10; it beats O(n log n) comparison sorts when d is small",
      "The counting sort fills the output from the right end so equal digits keep their order",
      "Negatives need the separate pass, since (value // exp) % 10 does not give digits of a negative number",
    ],
  },
  "Extended Euclidean": {
    title: "Two Weight Scale Balance",
    description:
      "A blacksmith has counterweights of a and b units and wants to know the smallest amount he can measure exactly, plus how many of each weight to place on either pan. The extended Euclidean algorithm returns gcd(a, b) along with integers x and y such that a*x plus b*y equals the gcd. The same coefficients give a modular inverse when the gcd is 1.",
    example:
      "For weights 35 and 15, recurse to (15, 5) and then (5, 0), where the gcd is 5 with x = 1, y = 0. On the way back the coefficients update to x = 1 and y = minus 2, and indeed 35 * 1 plus 15 * (minus 2) = 5. For the inverse of 3 mod 11, the gcd is 1 and x mod 11 is 4, since 3 * 4 = 12 leaves remainder 1.",
    tips: [
      "Base case: when b is 0 the gcd is a, with x = 1 and y = 0",
      "On the way back set x = y1 and y = x1 minus (a // b) * y1, using the coefficients from the call on (b, a mod b)",
      "x or y is often negative; take x mod m to get an inverse in the range 0 to m minus 1",
      "A modular inverse exists only when the gcd is 1; the code raises ValueError otherwise",
      "Time and recursion depth are both O(log min(a, b))",
    ],
  },
  "Sieve of Sundaram": {
    title: "Odd Number Culling",
    description:
      "The guild wants every prime quest number up to n. The Sieve of Sundaram works only with odd numbers: index i stands for 2i plus 1, and crossing out every i plus j plus 2ij (with 1 <= i <= j) removes exactly the indexes whose odd number is composite. Each surviving index gives an odd prime, and 2 is added by hand.",
    example:
      "For n = 20, k = (20 minus 1) // 2 = 9. With i = 1, cross out 4 (j = 1) and 7 (j = 2); larger values pass 9. With i = 2 the first value is already 12, so nothing more is crossed. The survivors 1, 2, 3, 5, 6, 8, 9 give 3, 5, 7, 11, 13, 17, 19, and with 2 in front that is every prime up to 20.",
    tips: [
      "It works because 2(i plus j plus 2ij) plus 1 = (2i plus 1)(2j plus 1), the product of two odd numbers",
      "Start j at i to avoid crossing the same pair twice",
      "Return an empty list for n below 2; otherwise always start the result with 2",
      "This version is O(n log n) time and O(n) space, slightly worse than the Sieve of Eratosthenes at O(n log log n)",
    ],
  },
  "Fast Fourier Transform": {
    title: "Resonance Splitting for Bowgun Shots",
    description:
      "Two volleys of shots are described as polynomials, and the guild wants their product. The FFT turns coefficients into values at the complex roots of unity by splitting into even and odd coefficients, transforming each half recursively, and combining with a butterfly. Multiplying values pointwise and transforming back gives the product in O(n log n) instead of O(n^2).",
    example:
      "Multiply 1 plus 2x plus 3x^2 by 4 plus 5x plus 6x^2. The product has 5 coefficients, so pad both to length 8. Transform both, multiply the 8 values pairwise, run the inverse transform and divide by 8. Rounding the real parts and keeping the first 5 gives [4, 13, 28, 27, 18].",
    tips: [
      "The recursive fft only accepts a power of two length and raises ValueError otherwise",
      "The butterfly writes y[k] = y0[k] plus w*y1[k] and y[k plus n/2] = y0[k] minus w*y1[k], then multiplies w by the root",
      "The inverse uses the opposite sign in the root, and the caller must divide every value by n",
      "Floating point error leaves tiny fractions, so round the real parts for integer coefficients",
      "Pad to a power of two at least the product length len(p1) plus len(p2) minus 1, or the product wraps around",
    ],
  },
  "Matrix Operations": {
    title: "Supply Ledger Tables",
    description:
      "The guild stores supply counts as tables, a list of rows per camp ledger. It can add two ledgers cell by cell, multiply ledgers with the standard triple loop, and transpose a ledger so rows become columns. Add and multiply raise ValueError when the shapes do not fit; there is no determinant.",
    example:
      "Ledgers A = [[1, 2], [3, 4]] and B = [[5, 6], [7, 8]] add to [[6, 8], [10, 12]]. For the product, cell (0, 0) is 1 * 5 plus 2 * 7 = 19, and the full result is [[19, 22], [43, 50]]. The transpose of A is [[1, 3], [2, 4]].",
    tips: [
      "Addition needs equal shapes; multiplication needs A's column count to equal B's row count",
      "Each product cell C[i][j] sums A[i][k] * B[k][j] over k, so an n by n product costs O(n^3); addition costs O(n^2)",
      "Multiplication is not commutative: A times B usually differs from B times A",
      "Transpose turns an m by n table into n by m and always builds a new matrix",
    ],
  },
  "Matrix Traversal": {
    title: "Sweeping the Hunting Grounds",
    description:
      "A survey team checks every square of a rectangular hunting ground with two nested loops. matrix_traversal sweeps row by row; matrix_traversal_columnwise swaps the loops and sweeps column by column. Each square is visited exactly once.",
    example:
      "The ground is [[1, 2, 3], [4, 5, 6]]. Row by row the team records 1, 2, 3, 4, 5, 6. Column by column it records 1, 4, 2, 5, 3, 6.",
    tips: [
      "Return an empty list for an empty matrix or a matrix with empty rows before reading matrix[0]",
      "Swapping the loop order is the only difference between row and column order; the index stays matrix[i][j]",
      "Time is O(m*n); the walk itself needs O(1) extra space, and the returned list holds all m*n values",
      "Both functions read the column count from the first row, so every row must have the same length",
    ],
  },
  "Articulation Points": {
    title: "Chokepoint Zones",
    description:
      "Some zones on a map are chokepoints: if a monster blocks one, parts of the map can no longer reach each other. A DFS gives each zone a discovery time and a low value, the earliest discovery time its subtree can reach through a back edge. A zone is a chokepoint when some child's low value is not earlier than the zone's own discovery time.",
    example:
      "Zones A, B and C form a triangle, C connects to D, and D connects to E. DFS from A finds A, B, C, D, E. E cannot reach above D, so D is a chokepoint, and D's subtree cannot reach above C, so C is one too. A and B are not, because the triangle gives another way around.",
    tips: [
      "The DFS root is special: it is a chokepoint only when it has two or more DFS children",
      "For any other zone u, test low[v] >= disc[u] for each child v; the test for bridges uses strict greater than",
      "Ignore the edge back to the parent when updating low, or every zone looks connected to its parent",
      "Run DFS from every unvisited zone so disconnected parts of the map are covered",
      "Time is O(V plus E) and space is O(V) for the times, low values and recursion",
    ],
  },
  "BFS Linked List": {
    title: "Single Trail Walk",
    description:
      "A hunter follows a trail where each clearing has at most one exit, recording each clearing's name in order. The code uses a queue as in breadth first search, but since each clearing has one next clearing the queue never holds more than one, so it is a plain linear walk. A visited set stops it from circling forever on a looping trail.",
    example:
      "Clearings run 1 to 2 to 3, and 3 leads back to 2. Dequeue 1, record it, enqueue 2. Record 2, enqueue 3. Record 3, enqueue 2. Clearing 2 is already visited, so it is skipped, the queue is empty, and the result is [1, 2, 3].",
    tips: [
      "Return an empty list for an empty head",
      "The visited set is what ends the walk on a cyclic list; without it the loop never stops",
      "Time is O(n); space is O(n) for the visited set and the result",
      "Floyd's cycle detection can detect a loop in O(1) extra space if you do not need to record the clearings",
    ],
  },
  "DFS (Binary Tree)": {
    title: "Three Logbooks of the Den",
    description:
      "A hunter explores a den shaped like a binary tree, going as deep as possible down the left passage before the right. A single depth first search fills three logbooks: preorder records a chamber on arrival, inorder between its left and right passages, and postorder after both.",
    example:
      "The den has chamber 2 with chamber 1 on the left and chamber 3 on the right. Preorder records 2, 1, 3. Inorder records 1, 2, 3. Postorder records 1, 3, 2. The function returns all three lists in one dictionary.",
    tips: [
      "Where you append decides the order: before both calls, between them, or after both",
      "Inorder on a binary search tree gives sorted order; postorder suits work that needs children first, like freeing a tree",
      "The visited set only matters if a chamber is reachable twice; a true tree never triggers it",
      "Time is O(n); the recursion stack is O(h), which reaches O(n) on a tree shaped like one long passage",
    ],
  },
  "Floyd-Warshall Algorithm": {
    title: "Every Camp to Every Camp",
    description:
      "The guild wants the shortest travel time between every pair of camps on a map with one way trails. Floyd-Warshall fills a distance table and then allows each camp k in turn as a stopover, improving any pair whose route through k is shorter. Negative trail times are allowed, but if any camp can reach itself at negative cost the function returns None.",
    example:
      "Camp A reaches B in 5 and C in 2, and C reaches B in 1. The table starts with those values, 0 on the diagonal and infinity elsewhere. With C as the stopover, A to B becomes 2 plus 1 = 3, shorter than 5. B has no outgoing trails, so its row stays infinity except 0 to itself.",
    tips: [
      "The stopover k must be the outermost loop; putting it inside gives wrong answers",
      "Time is O(V^3) and space is O(V^2), so it suits dense maps or small camp counts",
      "A negative value on the diagonal after the loops means a negative cycle",
      "Every camp must be a key in the graph, even one with no outgoing trails",
      "For distances from one source only, Dijkstra (no negative weights) or Bellman-Ford is cheaper",
    ],
  },
  "Graph Representation": {
    title: "Three Ways to Draw the Map",
    description:
      "The guild can record which zones connect in three ways. An adjacency matrix is a V by V table where cell [u][v] holds the trail's weight or None; an adjacency list keeps each zone's neighbors; an edge list is a flat list of (from, to, weight) records. The matrix and list classes store every trail in both directions, while the edge list stores it once.",
    example:
      "Map 4 zones with trails 0 to 1 (weight 3) and 1 to 2 (weight 5). The matrix sets [0][1] and [1][0] to 3 and [1][2] and [2][1] to 5, so has_edge(0, 1) is one cell read. The list stores 0: [1], 1: [0, 2], 2: [1], 3: [], so zone 1's neighbors come back directly. The edge list holds two records, which sort_by_weight orders 3 then 5, ready for Kruskal.",
    tips: [
      "The matrix uses O(V^2) space even for a sparse map but answers has_edge and get_weight in O(1)",
      "The list uses O(V plus E) space and returns neighbors in O(1), but has_edge scans the neighbors in O(degree)",
      "The matrix marks no trail with None, so a trail of weight 0 still counts as a trail",
      "The edge list costs O(E) to find one trail but sorts in O(E log E), which is what Kruskal needs",
      "Pick by the operation you run most: lookups (matrix), neighbor scans for BFS or DFS (list), or sorting trails (edge list)",
    ],
  },
  "Kruskal's Algorithm": {
    title: "Cheapest Trail Network by Trail",
    description:
      "The guild wants to connect every camp with the least total trail building cost. Kruskal's algorithm sorts all trails by cost and takes each one unless it joins two camps that are already connected, which a union find structure checks in near constant time. The trails taken form a minimum spanning tree.",
    example:
      "Trails cost A to C 1, B to C 2, A to B 4, B to D 5 and C to D 8. Take A to C, then B to C. Skip A to B because A and B are already joined through C. Take B to D, and skip C to D. The network costs 1 plus 2 plus 5 = 8.",
    tips: [
      "List each undirected trail once as (weight, u, v) with u < v, even when the input stores it in only one direction; vertex names must be comparable",
      "Union by rank and path compression keep each find nearly O(1), so the O(E log E) sort dominates",
      "Skipping a trail whose ends share a set is exactly what prevents cycles",
      "On a disconnected map it returns a minimum spanning forest, one tree per region",
      "Kruskal suits sparse maps given as edge lists; Prim suits dense maps given as adjacency lists",
    ],
  },
  "Prim's Algorithm": {
    title: "Spreading Out From Base Camp",
    description:
      "Starting from one camp, the guild grows a trail network by always building the cheapest trail from a connected camp to an unconnected one. A min heap holds candidate trails, and a popped trail is skipped if its far camp is already connected. The result is a minimum spanning tree.",
    example:
      "Start at A, whose trails to B (4) and C (1) go on the heap. Pop A to C and connect C, pushing C to B (2) and C to D (8). Pop C to B and connect B, pushing B to D (5). A to B (4) comes off next, but B is already connected, so it is skipped. Pop B to D and connect D. Only C to D is left on the heap, and every camp is connected, so the network is A to C, C to B, B to D, cost 8.",
    tips: [
      "The heap can hold stale trails to camps already connected; skip them when popped instead of trying to delete them",
      "Only push trails to camps not yet connected, which keeps the heap smaller",
      "Time is O((V plus E) log V) with a binary heap; space is O(V plus E)",
      "It only reaches camps connected to the start, so on a disconnected map it returns a tree for that region only",
      "The loop stops early once every camp is connected, even if the heap is not empty",
    ],
  },
  "Hungarian Algorithm": {
    title: "Hunter to Quest Assignment",
    description:
      "The guild has n hunters and n quests, with a cost for each hunter on each quest, and must give each hunter a different quest for the lowest total cost. The Hungarian algorithm keeps a potential for every hunter and quest so that every reduced cost (cost minus both potentials) is never negative, then matches along zero reduced costs. It adds hunters one at a time and runs in O(n^3).",
    example:
      "Costs are hunter 0: [4, 1, 3], hunter 1: [2, 0, 5], hunter 2: [3, 2, 2]. Hunters 0 and 1 both want quest 1 most, so when hunter 1 is added the search shifts potentials by 2 until quest 0 opens up, so hunter 1 takes quest 0 and hunter 0 keeps quest 1. The final assignment is [1, 0, 2]: hunter 0 takes quest 1, hunter 1 quest 0 and hunter 2 quest 2, for a total of 1 plus 2 plus 2 = 5.",
    tips: [
      "The matrix must be square; pad with dummy rows or columns of cost 0 when hunters and quests differ in number",
      "Costs may be negative, because the potentials absorb any constant",
      "Each new hunter grows an alternating path to a free quest, then flips it so the new hunter is matched",
      "Choosing the unused quest with the smallest reduced cost and shifting potentials by it is what keeps the search O(n^2) per hunter",
      "To maximize total reward instead, negate the matrix or subtract each value from the largest",
    ],
  },
  "Monotonic Stack": {
    title: "Bigger Monster Lookout",
    description:
      "Monsters pass a lookout in a line, and for each one the scout wants the next monster to its right that is larger, or the previous one to its left that is smaller. A monotonic stack of indices keeps its values in sorted order and pops from the top when a new value would break that order. Each index is pushed and popped at most once, so the scan is O(n).",
    example:
      "Sizes are [4, 2, 2, 5, 1]. For next greater, 4, 2 and 2 stay on the stack because none is strictly greater than the top; then 5 pops all three and becomes their answer, giving [5, 5, 5, minus 1, minus 1]. For previous smaller, the second 2 pops the first 2 because equal values are popped, so it has no smaller value before it; the result is [minus 1, minus 1, minus 1, 2, minus 1].",
    tips: [
      "next_greater_element pops only on a strictly greater value, so equal values stay and the stack is non increasing",
      "previous_smaller_element pops on greater or equal, so its stack is strictly increasing",
      "Store indices, not values, so you know which result slot to fill when an index is popped",
      "Positions with no answer keep minus 1",
      "The inner while loop looks quadratic, but the total number of pops over the whole scan is at most n",
    ],
  },
  "Circular Linked List": {
    title: "Patrol Ring",
    description:
      "A monster's patrol is a ring of zones where the last zone leads back to the first, so there is no end marker. The list keeps only a head pointer; append, prepend and delete each walk around the ring to find the last zone, and traversal stops when it comes back to the head.",
    example:
      "The ring is Forest, Swamp, Cave, and Cave leads back to Forest. Appending Peak walks to Cave and links Cave to Peak and Peak to Forest. Prepending Camp does the same walk, links the last zone to Camp and makes Camp the head. Deleting the head relinks the last zone to the new head.",
    tips: [
      "A single zone points to itself, not to None",
      "Without a tail pointer, append, prepend and deleting the head are O(n); keeping a tail would make append and prepend O(1)",
      "Traverse must stop when it returns to the head; a check for None would loop forever",
      "Deleting the only zone must set head to None, which the code checks with head.next == head",
      "Deleting a value that is not in the ring walks the whole ring once and changes nothing",
    ],
  },
  "Stack Implementation": {
    title: "Item Pouch Stack",
    description:
      "A hunter's quick pouch works last in, first out: the item put in most recently is the first one taken out. The stack keeps items in a growable list whose last element is the top, so push and pop are O(1). Pop and peek raise IndexError on an empty pouch.",
    example:
      "Push a potion, then a trap, then a flash bomb. Peek shows the flash bomb without removing it. Pop returns the flash bomb, then the trap. The size is now 1, and only the potion is left.",
    tips: [
      "Use the end of the list as the top; popping from the front of a Python list is O(n)",
      "Push is O(1) amortized because the list occasionally resizes",
      "Check isEmpty before pop or peek, or be ready to handle IndexError",
      "Stacks fit undo history, matching brackets and iterative versions of DFS",
    ],
  },
  "B Tree": {
    title: "Wide Shelf Archive",
    description:
      "The guild archive keeps sorted quest records on wide shelves (nodes) so the archive stays shallow and balanced. With minimum degree t, every shelf except the root holds t minus 1 to 2t minus 1 records. Insertion splits any full shelf on the way down, moving its middle record up, so the archive only grows taller when the root splits. This version supports search and insert, not delete.",
    example:
      "With t = 2 each shelf holds at most 3 records. Insert 10, 20 and 5 to fill the root as [5, 10, 20]. Inserting 6 splits it: 10 moves up and the children are [5] and [20], and 6 lands in [5, 6]. After also inserting 12, 30, 7 and 17, the root is [10, 20] with children [5, 6, 7], [12, 17] and [30].",
    tips: [
      "Split a full child before stepping into it, so there is always room for a promoted record",
      "After a split, compare the key with the promoted record to choose the correct half",
      "The tree grows only at the root, which keeps every leaf at the same depth",
      "Search and insert touch O(log n) shelves; a larger t makes the tree shallower, which matters when each shelf is a disk read",
      "Deletion is not implemented here; it needs borrowing from or merging with sibling shelves",
    ],
  },
  Trie: {
    title: "Monster Name Index",
    description:
      "The guild indexes monster names letter by letter in a trie: each node maps a letter to a child and has a flag marking where a full name ends. Insert and search take O(m) for a name of length m, regardless of how many names are stored, and names that share a prefix share nodes.",
    example:
      "Insert RATH, RATHALOS and RATHIAN; all three share the path R, A, T, H, and the H node is flagged. Searching RATHA reaches a node with no flag, so it returns False. Deleting RATH only clears the flag on H, because RATHALOS and RATHIAN still pass through it.",
    tips: [
      "Search succeeds only if the last node is flagged; reaching the node is not enough",
      "Delete removes nodes on the way back up only while they have no children and end no other name",
      "Space is O(L) for L total letters across all names, minus what shared prefixes save",
      "Prefix questions such as listing every name starting with RATH are where a trie beats a hash set",
    ],
  },
  "Inorder Traversal": {
    title: "Left, Camp, Right Patrol",
    description:
      "A patrol visits every camp in a binary tree by covering the left branch, then the camp, then the right branch. On a binary search tree this lists camps in sorted order. The page gives a recursive version and an iterative version that uses an explicit stack instead of the call stack.",
    example:
      "The tree has camp 4 with 2 on the left (children 1 and 3) and 6 on the right. The iterative patrol pushes 4, 2, 1 while walking left, pops and records 1, pops 2 and records it, moves to 3 and records it, pops 4, then moves right to 6. The order is 1, 2, 3, 4, 6.",
    tips: [
      "The recursive version appends between its two recursive calls; moving the append gives preorder or postorder",
      "The iterative version walks left pushing camps, pops one, records it, then moves to its right child",
      "The iterative loop runs while there is a current camp or the stack is not empty; checking only one of them stops early",
      "Both use O(h) space; the iterative version avoids recursion limits on a very deep tree",
      "If the output of a supposed binary search tree is not sorted, the tree breaks the search property",
    ],
  },
  "Karatsuba Multiplication": {
    title: "Three Strike Multiplication",
    description:
      "To multiply two large reward totals, split each number into a high half and a low half. Karatsuba uses three half size multiplications instead of four: the highs, the lows, and the product of the two sums, from which the middle term is recovered by subtraction. That lowers the cost from O(n^2) digit operations to about O(n^1.585).",
    example:
      "For 1234 times 5678, split at m = 2: highs 12 and 56, lows 34 and 78. z2 = 12 * 56 = 672 and z0 = 34 * 78 = 2652. z1 = (12 plus 34)(56 plus 78) minus 672 minus 2652 = 6164 minus 3324 = 2840. The result is 672 * 10^4 plus 2840 * 10^2 plus 2652 = 7006652.",
    tips: [
      "Stop recursing when either number is a single digit and multiply directly",
      "Split both numbers at the same m, half the larger digit count, even when their lengths differ",
      "The sums low plus high can carry one extra digit; that is fine because the recursion handles any size",
      "It only pays off for large numbers; for small ones plain multiplication is faster in practice",
    ],
  },
  "Two Pointers": {
    title: "Two Hunter Sweep",
    description:
      "Two hunters sweep a sorted list of values from different positions so the scan takes one pass. In the opposite ends version, one starts at each end and they move inward to find a pair that adds to a target. In the same direction version, a slow hunter marks the end of the unique values while a fast hunter scans ahead, removing duplicates in place.",
    example:
      "Opposite ends on [1, 3, 4, 6, 9] with target 10: 1 plus 9 = 10, so return [0, 4] right away; had the sum been too small, the left hunter would step right. Same direction on [2, 2, 3, 3, 3, 7]: fast finds 3 and slow moves to index 1 and copies it; fast finds 7 and slow copies it to index 2. The function returns 3, and the first three slots read [2, 3, 7].",
    tips: [
      "The opposite ends version needs sorted input, or moving a pointer can skip the answer",
      "Sum too small moves the left pointer right; sum too large moves the right pointer left",
      "The same direction version only removes duplicates that are next to each other, so the input must be sorted too",
      "It returns the count of unique values; anything past that count in the list is leftover",
      "Both run in O(n) time and O(1) extra space",
    ],
  },
  "Two Sum Two Pointers": {
    title: "Paired Bounty Hunt",
    description:
      "The guild posts a list of bounties and wants two that add up exactly to a target, reported by their original positions. This version sorts (value, index) pairs so the original indices survive, then moves one pointer in from each end of the sorted list. Sorting makes it O(n log n), unlike the hash map version of Two Sum, which is O(n).",
    example:
      "Bounties are [8, 3, 5, 1] and the target is 9. Sorted pairs are (1, 3), (3, 1), (5, 2), (8, 0). The first and last values give 1 plus 8 = 9, so return their original indices 3 and 0, smaller first: [0, 3].",
    tips: [
      "Sort the (value, index) pairs, not the values alone, or the original positions are lost",
      "Return min(i, j) and then max(i, j), because sorting can reverse the original order",
      "Return an empty list when the pointers meet without a match",
      "It uses O(n) space for the pairs; if the input is already sorted and you only need sorted positions, you can skip that",
      "Prefer the hash map version when you need O(n) time; prefer this one when the list is already sorted",
    ],
  },
  "Grid Traversal": {
    title: "Map Sweep Patterns",
    description:
      "A scout covers a rectangular map of zones in three patterns. Spiral reads the outer ring and moves four bounds inward; diagonal reads each anti diagonal (cells where row plus column is the same), alternating direction; zigzag reads rows alternately left to right and right to left. Each zone is read once, O(n*m) in total.",
    example:
      "On the map [[1, 2, 3], [4, 5, 6], [7, 8, 9]], spiral reads 1, 2, 3, 6, 9, 8, 7, 4, 5. Diagonal reads 1, then 2, 4, then 7, 5, 3, then 6, 8, then 9. Zigzag reads 1, 2, 3, then 6, 5, 4, then 7, 8, 9.",
    tips: [
      "In spiral, check top <= bottom before reading the bottom row and left <= right before reading the left column, or a single remaining row or column is read twice",
      "There are m plus n minus 1 anti diagonals; even ones go up and right, odd ones go down and left",
      "Start each diagonal at the clamped edge (row min(d, m minus 1) or column min(d, n minus 1)) so the start stays inside the map",
      "Only the output list grows; the bounds and indexes use O(1) extra space",
      "Test non square maps such as 2 by 4, where off by one errors in the bounds usually show up",
    ],
  },
  "Coin Change": {
    title: "Sphere Point Budget",
    description:
      "The smithy needs an exact number of upgrade points, and your item box holds unlimited spheres in a few fixed point sizes. A dynamic programming table records, for every point total from 0 up to the target, the fewest spheres that reach it exactly, adding one sphere size at a time.",
    example:
      "Spheres come in 1, 3 and 4 points and the upgrade costs 6. Start with best[0] = 0 and every other total at infinity. With 1 point spheres only, best[i] = i. Adding the 3 point sphere drops best[3] to 1 and best[6] to best[3] + 1 = 2. Adding the 4 point sphere drops best[4] to 1 and best[5] to 2, but best[6] stays 2 (two 3 point spheres).",
    tips: [
      "Taking the biggest sphere first fails here: 4 + 1 + 1 uses three spheres, while 3 + 3 uses two",
      "The inner loop runs upward from the sphere's value, so best[i minus coin] may already include that same sphere; that is what allows unlimited copies",
      "A total no combination can reach stays at infinity, and the function returns -1 for it",
      "Runs in O(amount × number of sphere sizes) time and keeps only one row of O(amount) entries",
    ],
  },
  "Edit Distance": {
    title: "Quest Notice Rewrite",
    description:
      "A guild scribe must turn one carved word on the notice board into another using single letter insertions, deletions and substitutions, and wants the fewest strokes. This is the Levenshtein distance, solved with a dynamic programming table where dp[i][j] is the cheapest way to turn the first i letters into the first j letters.",
    example:
      "Turn TIGREX into TIGER. The first column costs i deletions and the first row costs j insertions. T, I and G match, so those cells copy the diagonal value 0. For the rest, each cell takes 1 plus the smallest of the cell above (delete), the cell to the left (insert) and the diagonal (substitute). The bottom right cell is 2: delete the R, then change X to R.",
    tips: [
      "When two letters match, copy the diagonal without adding 1; adding 1 there overcounts every shared letter",
      "Above means delete a letter of the first word, left means insert a letter of the second, diagonal means substitute",
      "Fill the base row and column first; turning a word into the empty word costs its full length",
      "Uses O(m × n) time and space; keeping the full table lets you trace back which edits were made",
    ],
  },
  "Palindrome Partitioning": {
    title: "Symmetric Rope Cuts",
    description:
      "A rope of colored supply knots must be cut into sections that each read the same from both ends, using as few cuts as possible. The code first fills a table saying which stretches are palindromes, then uses dynamic programming over prefixes to find the minimum number of cuts.",
    example:
      "Take the knots a a b. The palindrome table marks a, a, b and aa as symmetric, but not ab or aab. cuts[0] is 0 and cuts[1] is 0 because aa is a palindrome. For the full rope, the last section b is a palindrome, so cuts[2] = cuts[1] + 1 = 1: cut once to get aa | b.",
    tips: [
      "Fill the palindrome table by length so the inside s[i+1..j-1] is already known when you check s[i..j]",
      "If the whole prefix is a palindrome its cut count is 0; skip the search over last sections",
      "A prefix of length i+1 never needs more than i cuts, since single knots are always palindromes",
      "The function returns the number of cuts, not the sections themselves, and returns 0 for an empty rope",
      "Both the palindrome table and the cut search take O(n²) time; the table needs O(n²) space",
    ],
  },
  Memoization: {
    title: "Nest Count Ledger",
    description:
      "Each season a nest's hatchling count equals the counts of the previous two seasons added together, a Fibonacci sequence. The recursive top down solution writes every season's answer in a ledger (a dictionary memo) and reads it back instead of recounting, so each season is computed once.",
    example:
      "Ask for season 5. The clerk recurses into season 4, which recurses down to seasons 1 and 0 (base cases 1 and 0) and fills in seasons 2, 3 and 4 with 1, 2 and 3. When season 5 then needs season 3, it is already in the ledger, so the answer 5 comes from one lookup instead of a whole new recount.",
    tips: [
      "Without the ledger the same seasons are recounted over and over and the work grows exponentially; with it the work is O(n)",
      "The memo parameter defaults to None and a new dictionary is made per top level call; a default of {} would be one dictionary shared by every call",
      "Check the ledger before doing any work so a stored season returns immediately",
      "The recursion still goes n calls deep, so very large n hits Python's recursion limit; a bottom up loop avoids that",
    ],
  },
  "Huffman Coding": {
    title: "Sighting Signal Codes",
    description:
      "Guild scouts report monster sightings with short signal codes, and the most common monsters should get the shortest codes. Huffman coding greedily merges the two rarest entries from a min heap into a tree, then reads each monster's code from the path to its leaf: 0 for left, 1 for right.",
    example:
      "Sightings: Rathalos 5, Rathian 2, Kirin 1, Tigrex 1. Pop Kirin and Tigrex (both 1) and join them under a node of 2. Pop Rathian (2) and that node, and join them under 4. Pop 4 and Rathalos (5) and join them under the root, 9. The codes are Rathalos 1, Rathian 00, Kirin 010, Tigrex 011: 15 bits in total instead of 18 with fixed 2 bit codes.",
    tips: [
      "The first node popped becomes the left child (code 0) and the second the right child (code 1)",
      "A running counter breaks ties in the heap, so two tree nodes are never compared directly",
      "Monsters sit only at leaves, so no code is the start of another and messages decode without separators",
      "With only one kind of monster the tree is a single leaf; the code gives it the code 0 so it still has one",
      "Building the tree takes O(n log n) with the heap; different tie breaks can change codes but not the total length",
    ],
  },
  "Job Scheduling": {
    title: "One Day Quest Board",
    description:
      "Every quest on the board takes exactly one day, must be finished by its deadline day, and pays a reward. The greedy plan takes quests from the highest reward down and books each one into the latest free day at or before its deadline, skipping quests with no free day left.",
    example:
      "Quests as (deadline, reward): A (2, 100), B (1, 19), C (2, 27), D (1, 25), E (3, 15). In reward order, A takes day 2, C finds day 2 taken and takes day 1, D and B find day 1 taken and are dropped, and E takes day 3. The plan earns 142, run in day order as C, A, E.",
    tips: [
      "Booking the latest free day leaves earlier days open for quests with tighter deadlines",
      "The result lists quests in day order, not in the order they were chosen",
      "This only works when every quest takes one unit of time; quests of different lengths need weighted interval scheduling",
      "Time is O(n log n + n × d) for the sort and the backward slot scan; a disjoint set over the days can find the free slot faster",
    ],
  },
  "Heavy Light Decomposition": {
    title: "Main Trail Supply Ledger",
    description:
      "The guild's outposts form a tree of trails rooted at base camp 0, each outpost holds some supplies, and hunters ask for the total supplies on the path between two outposts while outposts restock. Heavy light decomposition follows each outpost's heavy child (the branch with the most outposts) to form main trails, numbers each trail consecutively, and answers path sums with one sum segment tree.",
    example:
      "Base camp 0 has branches 1, 2 and 3; outpost 1 leads to 4 and 5; outpost 3 leads to 6; supplies are 1 to 7 in outpost order. The main trails are 0, 1, 4 and 3, 6, plus single outposts 2 and 5. For the path from 4 to 6, the trail starting at 3 has the deeper head, so add 3 to 6 (4 + 7), then jump to 0; now 0 and 4 share a trail, so add 1 + 2 + 5. The total is 19, and after base camp restocks to 10 the same query gives 28.",
    tips: [
      "Every step onto a light branch at least halves the subtree size, so any path crosses O(log n) main trails",
      "Numbering the heavy child right after its parent is what makes each main trail one contiguous range in the segment tree",
      "Always lift the node whose trail head is deeper, then jump to the head's parent",
      "Preprocessing is O(n), a path query is O(log² n) and a point update is O(log n)",
      "The first pass uses an explicit stack, so deep trees do not hit Python's recursion limit",
    ],
  },
  "Zigzag Traversal": {
    title: "Switchback Zone Sweep",
    description:
      "A scout sweeps a tree of zones level by level from base camp, reading one level left to right, the next right to left, and so on. It is a breadth first search with a queue; the queue always stays left to right, and only the order values are written into each level's list flips.",
    example:
      "Base camp 1 has zones 2 and 3, and those lead to zones 4, 5, 6 and 7. Level one reads [1]. The flag flips, so the second level adds each value to the front and reads [3, 2]. The flag flips back and the third level reads [4, 5, 6, 7].",
    tips: [
      "Record the queue length at the start of each level so one pass of the loop handles exactly that level",
      "Always enqueue the left child before the right child; reversing the queue itself would scramble later levels",
      "Adding to the front of a deque is O(1), so the reversed levels cost nothing extra",
      "An empty tree returns an empty list; every zone is visited once, O(n) time and O(n) space",
    ],
  },
  "Manacher's Algorithm": {
    title: "Mirrored Track Scanner",
    description:
      "A trail of track marks is scanned for stretches that read the same both ways. Manacher's algorithm finds, in O(n) time, the longest palindrome centered at every mark and every gap, by copying the radius from the mirror position inside the palindrome that reaches furthest right instead of expanding from scratch.",
    example:
      "Take the marks a b b a. Insert # between and around them to get #a#b#b#a#, so even and odd palindromes both have a center. At the gap between the two b's (index 4) the radius grows to 4, which maps back to a palindrome of length 4 starting at (4 minus 4) // 2 = 0: abba. find_palindromes returns a, b and abba, one per center without duplicates.",
    tips: [
      "It does not list every palindromic substring: for abba it never reports bb, because bb is not the longest palindrome at any center",
      "Start p[i] at min(right minus i, p[mirror]) because the mirror copy is only guaranteed inside the known palindrome",
      "The right edge only moves forward, which is why the total expansion work is O(n)",
      "A radius p[i] in the padded string is the palindrome's length in the original string",
    ],
  },
  "Suffix Array": {
    title: "Sorted Track Log",
    description:
      "A scout's track log is a long string, and the guild wants every suffix of it sorted like entries on a quest board so patterns can be found by binary search. The code sorts suffixes by prefix doubling, ranking them by their first 1, 2, 4 and more characters, then builds the LCP array with Kasai's method.",
    example:
      "For the log banana, the first round sorts by two characters: a, then an (twice), ba, then na (twice). The next round compares four characters, which separates ana from anana and na from nana, so every rank is different and sorting stops. The suffix array is [5, 3, 1, 0, 4, 2], and the LCP array, comparing each suffix with the next in sorted order, is [1, 3, 0, 0, 2, 0].",
    tips: [
      "A suffix that runs out of characters sorts before a longer one with the same start",
      "Ranks only increase when the (rank[i], rank[i + k]) pair changes, so equal prefixes keep equal ranks",
      "Stop as soon as all ranks differ; otherwise double k",
      "Each round is a comparison sort, so building takes O(n log² n); Kasai's LCP is O(n) because the match length drops by at most one per step",
    ],
  },
  "Binary Search": {
    title: "Crown Size Ledger Search",
    description:
      "The guild keeps a ledger of recorded monster sizes sorted from smallest to largest, and a hunter wants to know where one size appears. Binary search checks the middle entry and throws away the half that cannot hold the size, so each check halves the range.",
    example:
      "The ledger holds [12, 18, 25, 31, 40, 47, 55] and you want 40. The middle is index 3 (31), which is too small, so search indexes 4 to 6. The middle is index 5 (47), too big, so search index 4. Index 4 holds 40, so return 4.",
    tips: [
      "The ledger must already be sorted; on unsorted data the answer is meaningless",
      "Move left to mid + 1 or right to mid minus 1, never to mid, or a two entry range can loop forever",
      "The loop runs while left <= right; once left passes right, return -1",
      "With repeated sizes it returns some matching index, not necessarily the first",
      "O(log n) time and O(1) extra space",
    ],
  },
  "Ternary Search": {
    title: "Sweet Spot Finder",
    description:
      "Ternary search splits a range with two midpoints and drops the third that cannot hold the answer. On a sorted ledger it works but makes more comparisons than binary search; its real use here is find_maximum, which finds the peak of a strictly unimodal function, such as damage that rises and then falls with distance from a monster.",
    example:
      "Suppose damage at distance x is 9 minus (x minus 3) squared, searched on [0, 6]. The midpoints are 2 and 4, both giving 8; since f(2) is not smaller, drop the right third and search [0, 4]. Now the midpoints are about 1.33 and 2.67; f(1.33) is smaller, so drop the left third. The range keeps shrinking toward 3 until it is narrower than the precision, and its midpoint is returned.",
    tips: [
      "The function must be strictly unimodal; a flat stretch can make the search drop the third that holds the peak",
      "On a sorted array each step costs two comparisons, so it does more work than binary search despite the log3 n steps",
      "Each step keeps two thirds of the range, so the steps grow as O(log3 n) and extra space is O(1)",
      "find_maximum stops on a precision, not on an exact match, so it returns an approximate location",
    ],
  },
  "Interpolation Search": {
    title: "Size Guess Search",
    description:
      "When recorded monster sizes are spread evenly through a sorted ledger, a hunter can guess where a size should be from its value, the way you open a book near the right page. Interpolation search probes that estimated position instead of the middle, then narrows the range like binary search.",
    example:
      "The ledger holds [10, 20, 30, 40, 50, 60, 70, 80, 90, 100] and you want 70. The estimate is 0 + (9 × (70 minus 10)) / (100 minus 10) = 6, rounded down. Index 6 holds 70, so the search ends after one probe.",
    tips: [
      "Average time is O(log log n) on evenly spread values, but skewed values such as 1, 2, 3, 4, 1000 make it crawl one index at a time, O(n)",
      "If all values in the range are equal the formula would divide by zero, so the code checks that case first",
      "Stop when the target falls outside the values at the ends of the range; it cannot be inside",
      "Like binary search it needs a sorted ledger and uses O(1) extra space",
    ],
  },
  "Quick Sort": {
    title: "Pivot Pile Split",
    description:
      "To sort a haul of materials by value, pick one as the pivot and split the rest into a pile of values at most the pivot and a pile of larger ones, then sort each pile the same way. This code uses the Lomuto partition: the last element of the range is the pivot, and the sort happens in place.",
    example:
      "Sort [7, 2, 9, 4, 5] with pivot 5. Scanning, 7 stays, 2 is swapped to the front, 9 stays, and 4 is swapped next, giving [2, 4, 9, 7, 5]. Swap the pivot into index 2 to get [2, 4, 5, 7, 9]; 5 is now in its final place. Recurse on [2, 4] and [7, 9].",
    tips: [
      "With the last element as pivot, already sorted input gives O(n²) time and O(n) recursion depth",
      "Many equal values also hurt, because every value equal to the pivot goes to the left pile",
      "Average time is O(n log n) with O(log n) stack; picking a random pivot makes the bad cases unlikely",
      "It is not stable: equal values can change their relative order",
    ],
  },
  "Bubble Sort": {
    title: "Hunter Rank Lineup",
    description:
      "Hunters stand in a line and are sorted by hunter rank by comparing neighbors and swapping any pair that is out of order. Each pass carries the highest remaining rank to the end of the line, and the sort stops early once a pass makes no swaps.",
    example:
      "Ranks [5, 1, 4, 2, 8]. Pass 1 swaps 5 past 1, 4 and 2, giving [1, 4, 2, 5, 8]. Pass 2 swaps 4 and 2, giving [1, 2, 4, 5, 8]. Pass 3 makes no swaps, so the sort stops.",
    tips: [
      "After pass i, the last i + 1 hunters are in their final places, so each pass stops one position earlier",
      "The swapped flag makes an already sorted line cost only one pass, O(n)",
      "Only a strictly greater left neighbor is swapped, so hunters with equal rank keep their order (stable)",
      "O(n²) in the average and worst case with O(1) extra space, so use it only for tiny or nearly sorted lines",
    ],
  },
  "Heap Sort": {
    title: "Material Pile Heap Sort",
    description:
      "Arrange a pile of materials as a max heap so the most valuable is always on top, then repeatedly move the top to the end of the array and repair the heap. The sorted part grows from the back while the heap shrinks, all inside the same array.",
    example:
      "Values [4, 10, 3, 5, 1]. Build the heap by heapifying index 1 (no change), then index 0, which swaps 4 down twice to give [10, 5, 3, 4, 1]. Swap 10 to the end and heapify the first four to get [5, 4, 3, 1, 10]. Repeating gives [1, 3, 4, 5, 10].",
    tips: [
      "Build the heap from index n // 2 minus 1 down to 0; leaves need no work",
      "Heapify swaps a node with its larger child and continues down from where it landed",
      "Always O(n log n), with no bad input as quick sort has",
      "This heapify is recursive, so it uses O(log n) stack; it is not stable",
    ],
  },
  "Bucket Sort": {
    title: "Size Bucket Sorting",
    description:
      "Quest reports list monster sizes spread fairly evenly between a smallest and a largest value. Bucket sort drops each size into one of n buckets by where it falls between the minimum and maximum, sorts each small bucket, and joins the buckets in order.",
    example:
      "Sizes [42, 32, 23, 52, 25] give min 23, max 52 and range 29, with 5 buckets. 42 goes to bucket int(19 / 29 × 4) = 2, 32 to bucket 1, 23 and 25 to bucket 0, and 52 to bucket 4. Sorting and joining the buckets gives [23, 25, 32, 42, 52].",
    tips: [
      "The maximum maps exactly to bucket n minus 1, so no index goes out of range",
      "When every value is equal the range is 0, and the code puts everything in bucket 0 instead of dividing by zero",
      "Average time is O(n) for evenly spread values; if most land in one bucket it falls back to list.sort, O(n log n)",
      "Uses O(n + k) space for the k buckets; arrays of length 0 or 1 are returned unchanged",
    ],
  },
  "Chinese Remainder Theorem": {
    title: "Patrol Cycle Alignment",
    description:
      "Three monsters patrol on cycles of 3, 5 and 7 days, and you know where each is in its cycle; find the day that fits all three. The Chinese Remainder Theorem solves these congruences when the cycle lengths are pairwise coprime, building the answer from modular inverses found with the extended Euclidean algorithm.",
    example:
      "You need a day x with x mod 3 = 2, x mod 5 = 3 and x mod 7 = 2, so M = 105. For the 3 day cycle Mi = 35, and the extended Euclidean step returns its inverse as minus 1 (the same as 2 mod 3), adding 2 × 35 × (minus 1) = minus 70. The 5 and 7 day cycles add 3 × 21 × 1 = 63 and 2 × 15 × 1 = 30. The sum 23 reduced mod 105 is day 23.",
    tips: [
      "The code checks every pair of cycle lengths first and raises ValueError if any share a factor, such as 4 and 6",
      "The answer is unique only modulo M, the product of the cycle lengths; adding M gives the next matching day",
      "The extended Euclidean algorithm can return a negative inverse, so the final step reduces the sum into 0 to M minus 1",
      "M grows as the product of all moduli, so the numbers get large quickly",
    ],
  },
  "Sieve of Atkin": {
    title: "Crate Tag Flipping",
    description:
      "The quartermaster wants every prime numbered crate up to n. The Sieve of Atkin flips a crate's tag each time its number solves one of three quadratic forms with the right remainder mod 12, keeps numbers flipped an odd number of times, then clears multiples of squares.",
    example:
      "Crate 13 = 4×1² + 3² and 13 mod 12 is 1; that is its only solution, so it is flipped once and stays tagged. Crate 25 = 4×2² + 3² is also flipped once, but crate 5 is tagged too, so the square pass clears every multiple of 25. Crates 2 and 3 are tagged by hand at the end.",
    tips: [
      "2 and 3 divide 12 (and the optimized version also adds 5, which divides 60), so the residue tests never mark them and they are added by hand",
      "The third form 3x² minus y² only counts when x > y",
      "This version tries every (x, y) pair up to sqrt(n), so it is O(n) and slower in Python than a plain Sieve of Eratosthenes",
      "sieve_of_atkin_optimized filters by residues mod 60 but loops over the same pairs, so it does the same amount of work",
    ],
  },
  "Matrix Chain Multiplication": {
    title: "Research Table Chain",
    description:
      "The guild's researchers must multiply a chain of data tables, and the order of multiplication changes the cost even though the result is the same. A dynamic programming table m[i][j] stores the fewest scalar multiplications for tables i to j, and s[i][j] stores the best split so the parenthesization can be rebuilt.",
    example:
      "Dimensions p = [10, 30, 5, 60] give tables 10×30, 30×5 and 5×60. Multiplying the first two first costs 10×30×5 = 1500, then 10×5×60 = 3000, for 4500 in total. The other order costs 30×5×60 + 10×30×60 = 27000. The table picks 4500 and prints ((A1 x A2) x A3).",
    tips: [
      "Fill the table by chain length so both halves of every split are already solved",
      "With 0 based indexes the split cost is p[i] × p[k + 1] × p[j + 1]",
      "The code only chooses the order; it never multiplies any tables",
      "O(n³) time for the three nested loops and O(n²) space for m and s",
    ],
  },
  "Matrix Spiral Recursive": {
    title: "Ring by Ring Map Sweep",
    description:
      "A hunter clears a grid map ring by ring from the outer edge inward. This recursive version reads the outer ring of the current rectangle, then calls itself on the inner rectangle, passing the same result list along.",
    example:
      "For a 4×4 grid numbered 1 to 16, the outer ring reads the top row 1, 2, 3, 4, the right column 8, 12, 16, the bottom row 15, 14, 13, and the left column 9, 5. The recursive call on the inner 2×2 rectangle reads 6, 7, 11, 10. Then it calls itself on an empty rectangle and stops.",
    tips: [
      "Read the bottom row only if it is a different row from the top, and the left column only if it differs from the right, or a single row or column is read twice",
      "Stop when start_row > end_row or start_col > end_col",
      "The recursion goes about min(m, n) / 2 levels deep, one per ring",
      "Every ring appends to one shared result list, so no level copies another's output and the sweep stays O(m*n)",
    ],
  },
  "Matrix Spiral Traversal": {
    title: "Closing Walls Map Sweep",
    description:
      "A hunter sweeps a grid map in a spiral with four walls, top, bottom, left and right, that close in after each side is read. This iterative version needs no recursion and no extra memory beyond the result.",
    example:
      "For a 3×4 grid with rows [1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], read the top row 1, 2, 3, 4 and move top down, then the right column 8, 12 and move right in. A row is still left, so read 11, 10, 9 and move bottom up; a column is left, so read 5 and move left in. On the next lap only the middle row remains: read 6, 7, and the walls cross, so the result is 1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7.",
    tips: [
      "Move each wall right after reading its side, so the next side starts at the correct corner",
      "Check top <= bottom before the bottom row and left <= right before the left column; without these checks a single remaining row or column is read twice",
      "Return an empty list for an empty grid or empty rows",
      "O(m × n) time and O(1) extra space besides the result list",
    ],
  },
  "Bellman-Ford": {
    title: "Stamina Route Planner",
    description:
      "Travelling between camps costs stamina, but some routes pass a hot spring and give stamina back, a negative edge weight. Bellman-Ford finds the cheapest cost from the starting camp to every camp by relaxing every route V minus 1 times, then makes one more pass to detect a loop that keeps giving stamina back, a negative cycle.",
    example:
      "Routes: A to B costs 4, A to C costs 5, C to B costs -3. After the first pass A is 0, C is 5, and B drops from 4 to 5 + (-3) = 2. The second pass changes nothing, and the extra check finds no improvement, so the result is A 0, B 2, C 5. Add a route B to C costing 1 and C, B, C becomes a loop worth -2, so the function returns None.",
    tips: [
      "V minus 1 passes are enough because a cheapest route without loops uses at most V minus 1 routes",
      "Only negative cycles reachable from the start are detected; unreachable camps stay at infinity",
      "Camps that only appear as a route destination are still included in the result",
      "It runs in O(V × E); when no weight is negative, Dijkstra's algorithm is faster",
    ],
  },
  Bridges: {
    title: "Rope Bridge Finder",
    description:
      "Find every trail whose collapse would split the map into disconnected parts, like a single rope bridge over a chasm. One depth first search gives each zone a discovery time and a low value, the earliest discovery time its part of the search can reach by a back trail; a trail from u to v is a bridge when low[v] > disc[u] (Tarjan's method).",
    example:
      "Zones 0, 1 and 2 form a triangle and zone 3 hangs off zone 1. The search reaches 0, 1, 2 at times 0, 1, 2; from 2 the trail back to 0 sets low[2] to 0, which passes up to low[1]. Zone 3 gets time 3 and has no other trail, so low[3] = 3 > disc[1] = 1, and trail 1 to 3 is the only bridge.",
    tips: [
      "The test is strict: low[v] > disc[u]; using >= instead finds articulation points, not bridges",
      "Only one trail back to the parent is skipped, so two parallel trails between the same zones form a cycle and are not bridges",
      "Run the search from every unvisited zone so separate regions are covered",
      "O(V + E) time; the search is recursive, so a very deep map can hit Python's recursion limit",
    ],
  },
  "DFS Linked List": {
    title: "Marker Chain Follower",
    description:
      "Trail markers each point to the next one, and a scout follows them recursively from the first, writing down each marker's value. A linked list never branches, so this depth first walk visits the same order as the breadth first version; a visited set stops the scout if the markers loop.",
    example:
      "Markers 3, 7, 1 are linked in that order. The scout records 3, recurses to 7, records it, recurses to 1, records it, and stops at the empty link, returning [3, 7, 1]. If marker 1 pointed back to 7, the scout would stop on reaching 7 again and still return [3, 7, 1].",
    tips: [
      "Each marker adds a stack frame, so a chain longer than Python's recursion limit (about 1000) raises RecursionError",
      "The visited set costs O(N) memory; Floyd's cycle detection finds a loop with O(1)",
      "Stop on an empty marker or one already visited before recording anything",
      "O(N) time and O(N) space for the recursion stack",
    ],
  },
  "Floyd Cycle Detection": {
    title: "Monster Patrol Loop Tracker",
    description:
      "A monster patrols by always taking the same trail out of each clearing, so its route either ends or falls into a loop. Two scouts follow the route at different speeds to learn whether it loops, then find the clearing where the loop begins, without marking a single clearing on the map.",
    example:
      "Send one scout one clearing per turn and a faster scout two clearings per turn. If the fast scout reaches a dead end, the patrol never loops. If the scouts meet, it loops. Send one scout back to the start and move both one clearing per turn; the clearing where they meet again is where the loop begins, the best place to lay a trap.",
    tips: [
      "The fast scout gains one clearing per turn, so inside a loop it always catches the slow one",
      "Check that the fast scout and its next clearing exist before every double step",
      "Meeting proves a loop exists; it does not mark where the loop begins",
      "For the start, reset one scout to the beginning and move both at the same speed",
      "Uses no extra memory, unlike recording every clearing visited",
    ],
  },
  "Kahn's Topological Sort": {
    title: "Quest Unlock Order",
    description:
      "Some quests unlock only after others are cleared, and the guild needs an order that clears every quest after its prerequisites. Kahn's algorithm counts each quest's prerequisites (its in degree), queues the quests with none, and each cleared quest lowers its dependents' counts.",
    example:
      "Quest 0 unlocks quests 1 and 2, and both unlock quest 3, so the counts are 0, 1, 1, 2. Clear 0: quests 1 and 2 drop to 0 and join the queue. Clear 1: quest 3 drops to 1. Clear 2: quest 3 drops to 0 and joins the queue. Clear 3, giving the order [0, 1, 2, 3].",
    tips: [
      "If fewer quests come out than exist, some quests depend on each other in a cycle, and the result is None",
      "Enqueue a quest the moment its count reaches 0, not before",
      "Many valid orders can exist; the queue order decides which one you get",
      "O(V + E) time and O(V) space for the counts and the queue",
    ],
  },
  "Maximum Bipartite Matching": {
    title: "Hunter Quest Pairing",
    description:
      "Hunters on one side and quests on the other: each hunter accepts some quests, each quest takes one hunter, and the guild wants as many pairings as possible. For each hunter a depth first search looks for an augmenting path: take a free quest, or bump the quest's current hunter onto another quest they accept.",
    example:
      "Hunter A accepts quests 1 and 2, and hunter B accepts only quest 1. A takes quest 1, the first free one. B wants quest 1, so the search asks A to move; A tries quest 2, finds it free and takes it, and B gets quest 1. The matching size is 2.",
    tips: [
      "The seen marks are cleared for each hunter, and within one search they stop a quest from being tried twice, which prevents loops",
      "The graph is an adjacency matrix, so each step scans all m quests and memory is O(n × m)",
      "Time is O(n × m × min(n, m)); Hopcroft-Karp is faster on large graphs because it finds many shortest augmenting paths per phase",
      "The function returns only the matching size; match_to holds which hunter took each quest",
    ],
  },
  "Strongly Connected Components": {
    title: "One Way Ledge Regions",
    description:
      "Some trails are one way ledges you can drop down but not climb back up, and the guild wants the groups of zones where every zone can reach every other. Tarjan's algorithm finds them in one depth first search by keeping the current search's zones on a stack and tracking low values, the smallest visit index each subtree can reach.",
    example:
      "Zones 0, 1, 2 form a loop, zones 3, 4, 5 form another, and a ledge drops from 1 to 3. Searching from 0 through 1, 2 and then 3, 4, 5, the edge from 5 back to 3 gives the second loop low value 3. When the search finishes zone 3, its low equals its index, so 5, 4, 3 are popped as one group. Later zone 0 finishes with low 0, and 2, 1, 0 are popped as the other group.",
    tips: [
      "Only edges to zones still on the stack lower a low value; zones in finished groups are ignored",
      "A zone whose low value equals its own index is the root of a group: pop the stack down to it",
      "Groups come out in reverse topological order, so a group appears before any group that can reach it",
      "One pass in O(V + E), unlike Kosaraju's two passes and a reversed graph; recursion depth can reach V",
    ],
  },
  "Hopcroft-Karp's Algorithm": {
    title: "Layered Quest Assignment",
    description:
      "Hunters and quests are paired as in plain bipartite matching, but Hopcroft-Karp works in phases. Each phase runs a breadth first search from all unpaired hunters to give hunters layers by alternating path length, then depth first searches that only step one layer deeper, so many shortest augmenting paths are applied per phase.",
    example:
      "Hunter A accepts quests 1 and 2, B accepts 1, C accepts 2 and 3. In phase 1 everyone is free: A takes quest 1, B finds no layered path and is marked a dead end, and C takes quest 2. In phase 2 the search starts from B: B, quest 1, A, quest 2, C, quest 3. Flipping that path gives B quest 1, A quest 2 and C quest 3, a matching of 3.",
    tips: [
      "The breadth first search only reports whether a free quest is reachable; if none is, the matching is maximum",
      "A hunter whose search fails gets distance infinity, so later searches in the same phase skip it",
      "Only O(√V) phases are needed, giving O(√V × E) total time",
      "It stores adjacency lists, O(V + E) space, unlike the adjacency matrix in the simpler matching page",
    ],
  },
  "Heap Implementation": {
    title: "Urgent Quest Queue",
    description:
      "The guild hands out the most urgent quest first, where a smaller number means more urgent. A min heap stores the quests in an array as a complete binary tree where every parent is at most its children, so the most urgent is always at index 0.",
    example:
      "Insert 5, 3, 8, 1. 3 bubbles above 5, giving [3, 5, 8]; 1 lands at index 3, swaps with its parent 5 and then with 3, giving [1, 3, 8, 5]. Extract min returns 1, moves the last value 5 to the root, and bubbles it down past the smaller child 3, giving [3, 5, 8].",
    tips: [
      "The children of index i are 2i + 1 and 2i + 2, and its parent is (i minus 1) // 2",
      "Extract min moves the last element to the root, then swaps it with the smaller child until neither child is smaller",
      "Peek and extract min return None on an empty heap",
      "Insert and extract are O(log n) and peek is O(1); this class is only a min heap, so store negated keys to get a max heap",
    ],
  },
  "Linked List": {
    title: "Supply Cart Train",
    description:
      "Supply carts are hitched one behind another, each knowing only the cart after it, and the guild keeps track of just the lead cart (the head). This singly linked list appends, prepends, inserts at a position and deletes the first cart with a given cargo by relinking carts.",
    example:
      "Append Potion, append Mega Potion, then prepend Antidote: Antidote, Potion, Mega Potion. insert(Herb, 1) walks to Antidote and hitches Herb behind it: Antidote, Herb, Potion, Mega Potion. delete(Potion) points Herb past Potion: Antidote, Herb, Mega Potion. insert(Ration, 10) is past the end and is ignored.",
    tips: [
      "There is no tail pointer, so append walks the whole train, O(n); prepend is O(1)",
      "Relinking is O(1) once you hold the cart before the spot, but insert and delete walk there first, which is O(n)",
      "Deleting the lead cart is a special case: move the head to the next cart",
      "delete removes only the first matching cart, and does nothing on an empty train",
    ],
  },
  "Union Find": {
    title: "Trail Linked Regions",
    description:
      "Zones of a map are joined into regions as scouts discover trails between them. Union Find (disjoint set union) gives each region one base camp as its root: find follows signposts to the base camp, union joins two regions under one camp, and path compression posts a direct signpost to base camp on every zone it passes.",
    example:
      "Start with zones 0 to 4, each its own camp. union(0, 1) makes 0 the camp of 1, and union(2, 3) makes 2 the camp of 3. union(1, 3) finds camps 0 and 2 with equal rank, so 2 goes under 0 and 0's rank rises to 2. are_connected(3, 1) follows 3 to 2 to 0, repoints 3 straight at 0, and returns True; zone 4 stays alone.",
    tips: [
      "Union by rank puts the shorter tree under the taller one, which keeps signpost chains short",
      "With path compression and union by rank, find, union and are_connected take O(α(n)) amortized time, nearly constant",
      "The number of zones is fixed at creation; there is no method to add a new one",
      "get_size and get_sets scan every zone, so they are O(n), not near constant",
    ],
  },
  "Fenwick Tree": {
    title: "Season Haul Tally",
    description:
      "Hunters log materials gathered on each day of a season, numbered from 1, and the guild wants totals up to any day while logs keep changing. A Fenwick tree (binary indexed tree) stores partial sums where tree[i] covers the last (i & -i) days ending at day i, so both an update and a prefix total take O(log n).",
    example:
      "With 8 days, adding 5 materials on day 3 updates tree[3], then day 4 (3 + 1), then day 8 (4 + 4). The total through day 5 reads tree[5], then tree[4] (5 minus 1), then stops at 0. The haul for days 3 to 5 is query(5) minus query(2).",
    tips: [
      "Days start at 1; day 0 would never move forward because 0 & -0 is 0, so the code raises IndexError for it",
      "i & -i is the lowest set bit: add it to move up during an update, subtract it to move down during a query",
      "update adds a delta; to set a day to a new value, add the new value minus the old one",
      "Both operations are O(log n) with O(n) space, and a range is query(r) minus query(l minus 1)",
    ],
  },
  "Fast and Slow Pointers": {
    title: "Two Pace Scouts",
    description:
      "Two scouts walk a chain of camps, one moving one camp per turn and the other two. This page uses the pair for two jobs: telling whether the chain loops (they meet only in a loop) and finding the middle camp (where the slow scout is when the fast one reaches the end).",
    example:
      "Camps 1 to 5 in a row: after one turn the scouts are at 2 and 3, after two turns at 3 and 5. Camp 5 has no next camp, so the fast scout stops and the middle is camp 3. With camps 1 to 6 the slow scout ends at camp 4, the second of the two middle camps.",
    tips: [
      "Check fast and fast.next before every double step, or the fast scout walks off the end",
      "Compare the camps themselves with is, not their values, since two camps can hold equal values",
      "For an even number of camps find_middle returns the second middle; find_middle returns None for an empty chain",
      "Meeting proves there is a loop but not where it starts; the Floyd Cycle Detection page adds that second phase",
      "O(n) time and O(1) space",
    ],
  },
  "Sparse Table": {
    title: "Fixed Log Range Lookup",
    description:
      "The guild's scouts filed a fixed log of stamina readings, and hunters keep asking for the lowest reading in a range of days. A sparse table precomputes the minimum of every block of length 2^j, then answers any range minimum query in O(1) by combining two overlapping blocks.",
    example:
      "The log is [1, 3, 2, 5, 4, 6]. Column 0 is the log itself, and column 1 holds minimums of pairs, such as min(3, 2) = 2 for days 1 and 2. For days 1 to 3 the length is 3, so use blocks of length 2: the one starting at day 1 (minimum 2) and the one ending at day 3 (minimum 2). The answer is 2.",
    tips: [
      "The two blocks may overlap, which is fine for minimum or maximum but would double count for a sum",
      "The log must not change; one update means rebuilding the table",
      "k is the largest power of two not longer than the range, found with bit_length minus 1",
      "O(n log n) time and space to build, O(1) per query",
    ],
  },
  "Kadane's Algorithm": {
    title: "Best Hunting Streak",
    description:
      "Each zone on a hunt gives a net haul, materials gathered minus supplies used, and you want the consecutive run of zones with the largest total. Kadane's algorithm keeps a running sum and restarts it at the current zone whenever that zone alone beats extending the run, tracking the best run and where it starts and ends.",
    example:
      "Hauls [-2, 1, -3, 4, -1, 2, 1, -5, 4]. The running sum restarts at 1, then at 4, because the run before each was negative. From 4 it extends to 3, 5 and 6, and 6 becomes the best with the run [4, -1, 2, 1]. The -5 drops the sum to 1, and the final 4 lifts it to 5, which never beats 6.",
    tips: [
      "Start both sums at the first value, not 0, so an all negative hunt returns its single best zone instead of 0",
      "Remember where a new run starts (temp_start), and copy it into start only when a new best is recorded",
      "The first version returns the sum and the run; the simple version returns only the sum; empty input gives (0, []) and 0",
      "One pass, O(n) time and O(1) extra space",
    ],
  },
  "Bit Manipulation": {
    title: "Item Box Flags",
    description:
      "Track which materials are in your item box with one integer, where bit i is 1 when material i is there. Masks built with 1 << i let you read, set, clear and flip a single bit, and a loop counts how many bits are set.",
    example:
      "The box value 5 (binary 0101) holds materials 0 and 2. get_bit(5, 1) is False. set_bit(5, 1) gives 7, clear_bit(7, 0) gives 6, and toggle_bit(6, 3) gives 14 (binary 1110). count_set_bits(14) returns 3.",
    tips: [
      "Clear a bit with num & ~(1 << i); AND with the plain mask would keep only that bit instead",
      "XOR with the mask flips a bit: it sets it when clear and clears it when set",
      "count_set_bits raises ValueError on a negative number, because shifting -1 right stays -1 forever in Python",
      "The single bit operations are O(1); counting set bits takes one loop per bit, O(number of bits)",
    ],
  },
  "Two Sum Dictionary": {
    title: "Material Pair Ledger",
    description:
      "A recipe needs two materials whose point values add up exactly to a target. Walking the item box once, you keep a dictionary (a hash map) from each value seen so far to its slot, and for each new material check whether its partner, target minus its value, is already in the ledger.",
    example:
      "Values [2, 7, 11, 15] and target 9. At slot 0 the partner 7 is not in the ledger, so record 2 at slot 0. At slot 1 the partner 2 is in the ledger, so return [0, 1].",
    tips: [
      "Check for the partner before storing the current value, so a material is never paired with itself",
      "Duplicates work: for [3, 3] and target 6, the first 3 is stored and the second finds it",
      "Unlike the two pointer approach, the input does not need to be sorted and the original slots are returned",
      "O(n) time and O(n) space; it returns an empty list when no pair exists",
    ],
  },
  Backtracking: {
    title: "Sentry Post Placement",
    description:
      "Place n ballista sentries on an n by n fort grid so that no two share a row, a column or a diagonal. Backtracking places one sentry per row, skips attacked squares, and undoes each choice before trying the next column; the subsets function uses the same choose, explore, undo steps.",
    example:
      "On a 4 by 4 fort, try row 0 column 0, then row 1 column 2. Every square in row 2 is attacked, so undo row 1 and try column 3, which also dead ends at row 3. After undoing back to row 0 and trying column 1, the search finds [1, 3, 0, 2], and later [2, 0, 3, 1], the only two solutions.",
    tips: [
      "Track used columns, diagonals (row minus col) and anti diagonals (row + col) in sets, so each attack check is O(1)",
      "Undo every part of a choice (the column list and all three sets) before trying the next column",
      "Save a copy of the current columns (cols[:]); saving the list itself leaves you with empty lists after the undos",
      "Time is usually exponential, O(b^d), but the recursion only goes d rows deep, O(d) space",
    ],
  },
  "Dynamic Programming Iterative": {
    title: "Cliff Ledge Route Counter",
    description:
      "A hunter climbs a cliff of n ledges and can jump up one or two ledges at a time; how many different routes reach the top? This page solves it bottom up: a table dp[i] counts the routes to ledge i, filled from the ground upward, and a second version keeps only the last two counts.",
    example:
      "For a cliff of 5 ledges, start with dp[0] = 1 (standing on the ground) and dp[1] = 1. Every ledge is reached by a last jump of one or two, so dp[2] = 2, dp[3] = 3, dp[4] = 5 and dp[5] = 8. The rolling version carries only the pair (prev, curr) up the cliff and also ends with 8.",
    tips: [
      "dp[0] = 1 counts the empty climb; setting it to 0 makes every later count wrong",
      "The recurrence comes from the last jump: either one ledge from i-1 or two ledges from i-2",
      "The table costs O(n) space; the rolling pair version needs only O(1), with the same O(n) time",
      "The counts are the Fibonacci numbers shifted by one: dp[n] equals F(n+1)",
      "Filling bottom up avoids the recursion depth limit a memoized top down version can hit for large n",
    ],
  },
  Fibonacci: {
    title: "Monster Population Forecast",
    description:
      "The guild models a monster population where each season's count is the sum of the two seasons before it. Instead of recomputing earlier seasons over and over, it fills a dynamic programming table dp[0..n] once, starting from dp[0] = 0 and dp[1] = 1.",
    example:
      "To forecast season 6, fill the table left to right: 0, 1, 1, 2, 3, 5, 8. Each entry is the two before it added together, so dp[6] = 8. Asking for season 0 or 1 returns the season number itself without building a table, and asking for season -1 raises an error.",
    tips: [
      "Plain recursion recomputes the same seasons and takes O(2^n) time; the table makes it O(n)",
      "A negative n raises ValueError instead of returning a wrong count",
      "This version keeps the whole table, O(n) space; keeping only the last two values would make it O(1)",
      "Python integers never overflow, but F(93) no longer fits in a signed 64 bit integer in other languages",
      "Compare with the stair climbing page: same recurrence, but the bases there are 1 and 1 instead of 0 and 1",
    ],
  },
  "State Compression DP": {
    title: "Quest Board Assignment",
    description:
      "The guild has n hunters and n quests, and cost[h][q] is what hunter h charges for quest q; every hunter gets a different quest at the lowest total cost. The set of quests already taken is stored as the bits of one integer (a bitmask), and because hunters are placed in order, the number of set bits says which hunter is next. The table has 2^n entries, so this only works for small n, about 20 at most.",
    example:
      "With the page's 4 by 4 costs, start at dp[0] = 0. Hunter 0 takes quest 1 for 2, so dp[0010] = 2. Hunter 1 (one bit set) takes quest 0 for 6, giving dp[0011] = 8; hunter 2 takes quest 2 for 1, giving 9; hunter 3 takes quest 3 for 4, giving dp[1111] = 13, the cheapest of all orders.",
    tips: [
      "The bit count of the mask tells you which hunter is next, so the state needs no separate hunter index",
      "Visiting masks in increasing order is safe because adding a quest always makes the mask larger",
      "Skip masks still at infinity; they cannot lead to a valid assignment",
      "O(n * 2^n) time and O(2^n) memory: fine for 15 hunters, hopeless for 40 (use the Hungarian method, O(n^3))",
      "The Bitwise DP page needs a (mask, last camp) state because a tour's cost depends on where it ends",
    ],
  },
  "Bitwise DP": {
    title: "Every Camp Patrol Route",
    description:
      "A hunter must visit every camp on the map exactly once, starting and ending at base camp 0, with the least total travel. This is the travelling salesman problem solved with bitmask dynamic programming: dp[mask][pos] is the cheapest route from camp 0 that has visited the camps in mask and stands at pos.",
    example:
      "Take 3 camps with travel costs 0 to 1 = 10, 0 to 2 = 15 and 1 to 2 = 20. Start with dp[001][0] = 0, then dp[011][1] = 10 and dp[101][2] = 15. Extending gives dp[111][2] = 30 and dp[111][1] = 35. Adding the trip home gives 30 + 15 = 45 and 35 + 10 = 45, so the shortest patrol is 45.",
    tips: [
      "The state must include the current camp, since the next leg's cost depends on where you stand",
      "The trip back to camp 0 is added only once the mask is full, over every last camp except 0",
      "O(n^2 * 2^n) time and O(n * 2^n) memory, so it is practical up to roughly 16 to 20 camps",
      "Masks without bit 0 are never reachable and simply stay at infinity",
      "A single camp returns 0 right away, because there is nowhere to travel",
    ],
  },
  "Activity Selection": {
    title: "Most Quests in One Day",
    description:
      "One hunter has a list of quests, each with a start and end time, and wants to finish as many as possible without two overlapping. The greedy rule is to sort by end time and always take the next quest that starts at or after the last one ended; ending early leaves the most room for the rest.",
    example:
      "Quests (1, 4), (3, 5), (0, 6), (5, 7), (8, 9) and (5, 9) are already in end time order. Take (1, 4), so the hunter is free at 4. Skip (3, 5) and (0, 6), which start before 4. Take (5, 7), free at 7; take (8, 9), free at 9; skip (5, 9). Three quests in total.",
    tips: [
      "Sort by end time; sorting by start time or by length can pick fewer quests",
      "The check is start >= last end, so a quest may begin the moment the previous one ends",
      "It maximizes the number of quests, not the reward; with rewards, use weighted interval scheduling",
      "The code sorts a copy, so the caller's list keeps its order",
      "O(n log n) for the sort, then a single O(n) pass",
    ],
  },
  "Interval Scheduling": {
    title: "Highest Reward Quest Plan",
    description:
      "Each quest now has a start, an end and a reward, and the hunter wants the largest total reward from quests that do not overlap. Greedy by end time fails here, so this page sorts by end time and uses dynamic programming: best[i] is the larger of skipping quest i or taking it plus best[p], where binary search finds p, the number of earlier quests that end by its start.",
    example:
      "Sorted by end, the quests are (1,4,5), (3,5,1), (0,6,8), (4,7,4), (5,9,6), (8,10,3). The table fills as 5, 5, 8, 9, 11, 12; for example (4,7,4) can follow only (1,4,5), so it gives 4 + 5 = 9, beating 8. Walking back from 12 takes (8,10,3), then (4,7,4), then (1,4,5), for a total of 12.",
    tips: [
      "One long quest worth 100 beats ten short quests worth 1 each, which is why the earliest end greedy fails",
      "bisect_right on the end times counts quests ending at or before the start, so touching quests are compatible",
      "best has n + 1 entries with best[0] = 0, so p = 0 means nothing fits before the quest",
      "The chosen quests are recovered by walking back through the table, not stored during the fill",
      "O(n log n): the sort plus one binary search per quest",
    ],
  },
  "AVL Tree": {
    title: "Balanced Hunter Rank Ledger",
    description:
      "The guild keeps hunter ranks in a binary search tree, and after each insert or delete every node on the path back up recomputes its stored height. If a node's left and right heights differ by more than 1, it rotates, so the tree stays an AVL tree with O(log n) height.",
    example:
      "Insert ranks 30, 10, then 20. Node 30 now has balance +2 (left heavy) while its left child 10 leans right, a left right shape. Rotate 10 left, then rotate 30 right, and 20 becomes the root with 10 and 30 as children, height 2 instead of 3.",
    tips: [
      "Heights are stored on the nodes, so reading a balance is O(1); a leaf has height 1 and an empty child 0",
      "A left right or right left shape needs two rotations: first at the child, then at the node",
      "Deleting a node with two children copies in the smallest key of its right subtree, then deletes that key below",
      "Inserting a key that is already present leaves the tree unchanged",
      "AVL keeps a stricter balance than a Red-Black tree, so lookups are slightly faster but updates rotate more often",
    ],
  },
  "String Operations": {
    title: "Quest Log Editing",
    description:
      "A hunter's quest log is text, and these are the everyday string tools for reading and rewriting it: concatenation, slicing, indexing, find, replace, split, join, strip and case changes. Python strings are immutable, so every edit builds a new string instead of changing the old one.",
    example:
      'Start with log = "Hunt Rathalos". log[0:4] is "Hunt" (the end index is excluded) and log.find("Rathalos") is 5. log.replace("Rathalos", "Rathian") gives "Hunt Rathian" while log itself is unchanged. log.split(" ") gives ["Hunt", "Rathalos"], and " ".join of that list rebuilds the original.',
    tips: [
      "len and indexing are O(1); slicing, find, replace, split, join, strip and case changes are O(n)",
      "Adding to a string with += inside a loop can cost O(n^2); collect the pieces in a list and join once",
      "find returns -1 when the text is missing, while index raises ValueError",
      "A slice past the end returns a shorter string, but indexing past the end raises IndexError",
      "Methods such as upper and strip return a new string; forgetting to assign the result changes nothing",
    ],
  },
  "Knuth-Morris-Pratt": {
    title: "Track Pattern Reader",
    description:
      "A scout reads a long line of monster tracks looking for a known sequence of prints. Before reading, it studies the sequence itself and builds the lps table: for each prefix, the length of the longest proper prefix that is also a suffix. On a mismatch the scout falls back through lps instead of stepping back in the tracks, so the whole search is O(n + m).",
    example:
      "Look for ABABC in the tracks ABABABC; its lps table is [0, 0, 1, 2, 0]. The first four prints match, then the fifth track A does not match C, so j drops to lps[3] = 2 and the same track A is compared again with pattern position 2. It matches, then B and C match, j reaches 5, and the search returns i minus j, which is 7 minus 5 = 2.",
    tips: [
      "The text index i never moves backward, which is what makes the scan linear",
      "On a mismatch with j > 0, do not advance i; compare the same track again after j = lps[j-1]",
      "lps uses proper prefixes only, so lps of a single character is always 0",
      "This version returns the first match; to find every match, set j = lps[j-1] after a match and keep going",
      "An empty pattern returns 0, matching str.find",
    ],
  },
  "Suffix Tree": {
    title: "Expedition Log Archive",
    description:
      "The guild archives a long expedition log so any phrase can be checked in time proportional to the phrase, not the log. It builds a suffix tree, a compressed trie of every suffix of the log, with Ukkonen's algorithm in O(n): one character per phase, a shared leaf end that grows every leaf at once, an active point marking where the next insertion starts, and suffix links to jump to the next shorter suffix. A '$' marker is appended, so the log must not contain '$'.",
    example:
      'Build for abcab. Phases for a, b and c each add a leaf at the root. The fourth character a is already on the root\'s a edge, so the phase stops early with one suffix waiting; b extends that match too. At $, the edge is split after ab and a leaf added, the suffix link moves to the edge for b, which is split the same way, and finally a $ leaf is added at the root. contains("cab") then walks c, a, b down one edge and returns True.',
    tips: [
      "Edges store start and end indexes into the text, not substrings, which keeps the tree O(n) in size",
      "Every leaf shares one end value, so extending all leaves by a character is a single assignment",
      "The early stop when the character is already on the path is what keeps construction linear",
      "A search costs O(m) for a pattern of length m, no matter how long the log is",
      "A suffix array answers the same questions with less memory if you can accept an extra log factor",
    ],
  },
  "Linear Search": {
    title: "Item Box Sweep",
    description:
      "To find a material in an unsorted item box, check each slot in order from the first. It returns the index of the first slot that holds the target, or -1 when the sweep reaches the end without a match.",
    example:
      "The item box holds [Iron Ore, Monster Bone, Rathalos Scale, Monster Bone] and you want Monster Bone. Slot 0 is Iron Ore, slot 1 is Monster Bone, so the search returns 1 and never looks at the second Monster Bone in slot 3.",
    tips: [
      "Works on unsorted data, which binary and jump search cannot",
      "Returns the first match only; collect every index if you need all of them",
      "O(n) time and O(1) extra space; a missing item costs a full sweep",
      "For many lookups in the same box, build a set or dictionary once, or sort and use binary search",
    ],
  },
  "Jump Search": {
    title: "Waypoint Leap Search",
    description:
      "Monster sizes are recorded in sorted order, and a scout checks only every floor(sqrt(n))th record until it passes the target, then walks forward inside that block. This jump search takes O(sqrt n) steps and only ever moves forward.",
    example:
      "Sixteen sorted sizes [3, 7, 12, 18, 21, 25, 30, 34, 41, 47, 52, 58, 63, 70, 77, 85]; look for 52 with a step of 4. The block ends 18 and 34 are below 52, but 58 at index 11 is not, so the target is in indexes 8 to 11. Walk forward: 41, 47, then 52 at index 10.",
    tips: [
      "The data must be sorted, or the block check sends the scout to the wrong block",
      "A step of sqrt(n) balances the number of jumps against the length of the final walk",
      "Binary search is faster at O(log n), but jump search never steps back, which helps when moving backward is costly",
      "If the jumps run past the end, or the walk leaves the block, return -1",
      "O(1) extra space",
    ],
  },
  Quickselect: {
    title: "Kth Smallest Monster Finder",
    description:
      "A quest asks for the kth smallest monster in a list of recorded sizes, without sorting the whole list. Quickselect partitions around a random pivot like quicksort, but then continues only into the side that holds position k-1, giving O(n) time on average and O(n^2) in the worst case.",
    example:
      "Find the 2nd smallest of [7, 2, 9, 4, 1], so the target index is 1. With pivot 4, the smaller sizes 2 and 1 move left and 4 lands at index 2. Index 1 is to the left, so continue in [2, 1]; with pivot 1 it lands at index 0, so continue in the single slot at index 1, which holds 2.",
    tips: [
      "k is 1 based; the code turns it into index k-1 before searching",
      "Only one side is searched, so the work is about n + n/2 + n/4, which is O(n) on average",
      "A random pivot makes the O(n^2) worst case very unlikely, but not impossible",
      "The list is reordered in place, so copy it first if the caller needs the original order",
      "For the k smallest values in a stream, a heap of size k is the usual alternative",
    ],
  },
  "Merge Sort": {
    title: "Split and Merge Quest Board",
    description:
      "The guild sorts its quest board by splitting the range at its midpoint, sorting each half recursively, and merging the two sorted halves. This version writes the result back into the same list, but each merge copies the two halves into temporary lists, so it still uses O(n) extra space; it is stable because the merge takes from the left half on ties.",
    example:
      "Sort reward values [5, 2, 4, 1]. Split into [5, 2] and [4, 1], and sort each into [2, 5] and [1, 4]. Merge by comparing fronts: 1 from the right, 2 from the left, 4 from the right, then copy the 5 that is left over, giving [1, 2, 4, 5] in the original list.",
    tips: [
      "O(n log n) in every case, unlike quicksort's O(n^2) worst case",
      "Using <= in the merge keeps equal rewards in their original order (stable)",
      "Sorting in place does not mean O(1) space: the L and R copies cost O(n)",
      "mid = left + (right-left) // 2 is a habit from languages where left + right can overflow",
      "Call merge_sort_wrapper, or pass 0 and len(arr)-1 yourself; the Divide and Conquer page returns new lists instead",
    ],
  },
  "Insertion Sort": {
    title: "Slotting Each New Hunter",
    description:
      "Hunters join a lineup one at a time, and each newcomer steps left past everyone with a higher rank, who each shift one place right, until it reaches its spot. The left part of the list is always sorted, and the sort works in place, keeps equal ranks in order, and can take new hunters as they arrive.",
    example:
      "Ranks [5, 2, 4, 6, 1]. Hunter 2 steps past 5: [2, 5, 4, 6, 1]. Hunter 4 steps past 5: [2, 4, 5, 6, 1]. Hunter 6 stays. Hunter 1 steps past 6, 5, 4 and 2: [1, 2, 4, 5, 6].",
    tips: [
      "On an already sorted list every newcomer stays put, so the best case is O(n)",
      "The strict > comparison stops at an equal rank, which keeps the sort stable",
      "Shift larger values right and write the saved key once, instead of swapping at every step",
      "O(n^2) on reversed input, but very fast on small or nearly sorted lists; Timsort uses it for short runs",
    ],
  },
  "Stack Sort": {
    title: "Two Crate Material Sort",
    description:
      "Materials sit in two crates where only the top item can be touched. Each item taken from the input crate goes onto the output crate, but first any smaller items on top of the output crate are moved back to the input crate, so the output always keeps its smallest item on top. Popping the output at the end gives ascending order.",
    example:
      "Push 3, 1, 2 onto the input crate, so 2 is on top. Pop 2 onto the empty output. Pop 1; the output top 2 is not smaller, so 1 goes on top. Pop 3; move 1 and then 2 back to input, and place 3. Pop 2 and then 1 onto the output, which now reads 3, 2, 1 from bottom to top, and popping it gives [1, 2, 3].",
    tips: [
      "Uses only push, pop, peek and empty, the usual constraint in this interview question",
      "Items moved back to the input crate are processed again, which is why it costs O(n^2)",
      "The output keeps its smallest item on top; flip the comparison to sort the other way",
      "Extra space is O(n) for the two stacks and the result list",
    ],
  },
  "Counting Sort": {
    title: "Monster Size Tally",
    description:
      "When monster sizes are small whole numbers, the guild can count how many of each size it has instead of comparing sizes. Counting sort keeps a count slot for every value from the minimum to the maximum, turns the counts into running totals, and places each value directly into its final position.",
    example:
      "Sizes [3, 1, 3, 2]: the minimum is 1, so counts for 1, 2, 3 are [1, 1, 2] and the running totals are [1, 2, 4]. Walk from the right: 2 goes to slot 1, the last 3 goes to slot 3, 1 goes to slot 0, and the first 3 goes to slot 2. The output is [1, 2, 3, 3].",
    tips: [
      "Shifting by the minimum lets negative values work",
      "O(n + k), where k is the value range; a few values spread over a million wide range waste time and memory",
      "Placing from right to left keeps equal values in their original order, which radix sort relies on",
      "It never compares two values, so it is not limited by the O(n log n) bound for comparison sorts",
      "Only works for integer keys, or keys that map to a small integer range",
    ],
  },
  "Sieve of Eratosthenes": {
    title: "Prime Zone Survey",
    description:
      "Zones are numbered 2 to n, and the guild wants every prime numbered zone. Start with every zone marked prime; each zone still marked crosses out its multiples, beginning at its own square, and the zones left marked at the end are the primes. A segmented version surveys only zones low to high, using the primes up to sqrt(high).",
    example:
      "For n = 30: zone 2 crosses out 4, 6, 8, up to 30; zone 3 crosses out 9, 12, 15, up to 30; 4 is already crossed out; zone 5 crosses out 25 and 30. Stop there, since 6 squared is past 30. The zones still marked are 2, 3, 5, 7, 11, 13, 17, 19, 23 and 29.",
    tips: [
      "Start crossing at i*i; any smaller multiple of i has a smaller prime factor and is already crossed out",
      "The outer loop only needs to reach sqrt(n)",
      "O(n log log n) time and O(n) memory, so the memory limit usually bites before the time does",
      "Use the segmented sieve when you need primes in a narrow range far from zero",
      "n below 2 returns an empty list",
    ],
  },
  "Miller-Rabin Primality Test": {
    title: "Rare Material Authentication",
    description:
      "The guild tests whether a number is prime the way it would authenticate a rare material: run k random checks, where a single failure proves it fake (composite) and passing every check means it is almost certainly genuine (probably prime). Each check writes n-1 as 2^s * d with d odd, picks a random base a, and squares a^d mod n up to s-1 times looking for n-1.",
    example:
      "Test n = 221: n-1 = 220 = 2^2 * 55, so s = 2 and d = 55. With a = 137, 137^55 mod 221 is 188, and squaring gives 205, never 220, so 221 is proven composite (it is 13 * 17). With a = 174, the values are 47 and then 220, so that base passes; this is why several rounds are run.",
    tips: [
      '"Composite" is always correct; "probably prime" is wrong with probability at most 4^-k after k rounds',
      "Use modular exponentiation (pow(a, d, n)); computing a^d in full is far too large",
      "Reaching 1 before n-1 during the squarings proves n composite",
      "Small cases (n <= 3 and even n) are handled first, because the random base needs the range 2 to n-2",
      "O(k log^3 n) time; fixed sets of bases make it deterministic for all 64 bit numbers",
    ],
  },
  "Matrix Exponentiation": {
    title: "Seasonal Herd Projection",
    description:
      "A herd's population changes each season by the same transition matrix, and the guild wants the state after p seasons. Instead of p multiplications, repeated squaring halves the power at each level, so it needs only O(log p) matrix multiplications, each the plain O(k^3) triple loop for a k by k matrix.",
    example:
      "Raise [[1, 1], [1, 0]] to the power 5. Since 5 is odd, compute the power 2 and square it to get the power 4, [[5, 3], [3, 2]], then multiply by the matrix once more for [[8, 5], [5, 3]]. The power 2 itself comes from squaring the power 1, so only three multiplications are needed in total, where multiplying one season at a time would take four.",
    tips: [
      "Power 0 returns the identity matrix, power 1 returns the matrix itself",
      "Compute the half power once and square it; calling the recursion twice would bring back p multiplications",
      "With [[1, 1], [1, 0]], the entry [0][1] of the pth power is the pth Fibonacci number",
      "Total cost is O(k^3 log p); for huge powers, reduce every entry mod some number so values stay small",
      "The recursion is about log p levels deep",
    ],
  },
  "Matrix Traversal Recursive": {
    title: "Grid Map Deep Exploration",
    description:
      "A hunter explores a grid map from the top left zone, recording each zone the first time it is entered, then trying up, down, left and right in that order and going as deep as possible before backing up. It is a recursive depth first traversal with a visited grid, so every zone is recorded exactly once.",
    example:
      "On the map [[1, 2, 3], [4, 5, 6], [7, 8, 9]], start at 1. Up is off the map, so go down to 4, then down to 7. From 7 only right is open, so go to 8, then up to 5, then up to 2, then right to 3, down to 6 and down to 9. The order printed is 1 4 7 8 5 2 3 6 9.",
    tips: [
      "Check the bounds before reading visited, or a negative index wraps around to the far side of the grid",
      "Mark the zone visited before recursing, or two neighbors will call back into each other forever",
      "The order depends entirely on the direction order up, down, left, right",
      "Recursion can go m*n calls deep; on large grids that hits Python's recursion limit, so use an explicit stack or BFS",
      "The code reads matrix[0], so an empty grid needs a separate check",
    ],
  },
  "A* Search": {
    title: "Guided Route to the Nest",
    description:
      "A hunter heads for a monster's nest and always expands the camp with the smallest f = g + h, where g is the distance travelled so far and h is the straight line distance to the nest. Because that heuristic never overestimates and is consistent, the first time the nest is closed the path is the shortest; older heap entries for a closed camp are simply skipped.",
    example:
      "Camps S(0,0), A(2,0), B(0,3) and nest G(4,0); trails S to A cost 2, A to G 2, S to B 3, B to G 5. Pop S, then push A with f = 2 + 2 = 4 and B with f = 3 + 5 = 8. Pop A and push G with f = 4 + 0 = 4. Pop G and stop: the path is S, A, G, and B was never expanded.",
    tips: [
      "If the heuristic ever overestimates, A* can return a path that is not the shortest",
      "With h = 0 everywhere it is exactly Dijkstra's algorithm, expanding many more camps",
      "Improvements push a new heap entry instead of updating the old one; the closed set skips the stale copies",
      "Record the parent on every improvement and follow parents back from the goal to rebuild the path",
      "Returns None when the queue empties without reaching the goal; O(E log E) time, O(V + E) space",
    ],
  },
  BFS: {
    title: "Expanding Scout Rings",
    description:
      "Scouts leave camp and survey every zone one trail away before any zone two trails away. Breadth first search keeps a queue of zones to survey and marks a zone visited the moment it is queued, so each zone is surveyed once in order of trail distance.",
    example:
      "With the page's map, start at zone 1 and queue it. Survey 1 and queue 2 and 3. Survey 2 and queue 4 and 5. Survey 3; its neighbor 4 is already queued. Survey 4, then 5, which queues 6, then 6. The order is [1, 2, 3, 4, 5, 6].",
    tips: [
      "Mark a zone visited when it is queued, not when it is surveyed, or it can be queued twice",
      "deque.popleft is O(1); list.pop(0) would make the whole search O(V^2)",
      "On an unweighted map, the first time a zone is reached uses the fewest trails",
      "Only zones connected to the start are surveyed; loop over all zones to cover a disconnected map",
      "O(V + E) time and O(V) space",
    ],
  },
  DFS: {
    title: "Deep Trail Tracking",
    description:
      "A hunter follows one trail as far as it goes before turning back to try the next. This recursive depth first search adds a zone to the order when it is first reached, then recurses into each unvisited neighbor in adjacency order, sharing one visited set across all calls.",
    example:
      "With the page's map, start at zone 1 and go to 2, its first neighbor. From 2, zone 1 is visited, so go to 4, and from 4 on to 3. Zone 3 has nothing new, so back up to 2 and go to 5, then 6. The order is [1, 2, 4, 3, 5, 6].",
    tips: [
      "visited defaults to None and is created inside, avoiding the shared mutable default argument bug",
      "The order changes if the adjacency lists are in a different order",
      "Recursion can go V calls deep; on a long chain that hits Python's recursion limit",
      "Like BFS it is O(V + E), but it does not find the fewest trails to a zone",
      "It is the base for cycle detection, topological sort and strongly connected components",
    ],
  },
  "Dijkstra's Algorithm": {
    title: "Fastest Routes from Base Camp",
    description:
      "The guild wants the shortest travel time from base camp to every zone, where every trail takes zero or more minutes. Dijkstra's algorithm keeps a min heap of (distance, zone) pairs, always settles the closest unsettled zone next, and relaxes its trails; stale heap entries are skipped when popped.",
    example:
      "Trails: A to B 4, A to C 1, C to B 2, B to D 1. Pop A at 0 and set B = 4 and C = 1. Pop C at 1; going through C makes B = 3, so push it. Pop B at 3 and set D = 4. The old entry B at 4 is popped and skipped, then D at 4. Result: A 0, B 3, C 1, D 4.",
    tips: [
      "Weights must be non negative; one negative trail can make a settled distance wrong (use Bellman-Ford)",
      "Pushing a new entry instead of decreasing the old one is simpler; skip pops larger than the known distance",
      "Zones that appear only as a trail's destination still get a distance entry",
      "Zones that cannot be reached keep a distance of infinity",
      "It returns distances only; store each zone's parent when relaxing if you need the actual routes",
    ],
  },
  "Ford-Fulkerson Algorithm": {
    title: "Supply Cart Routing",
    description:
      "Carts carry potions from the village (source) to the front line camp (sink), and each trail allows only so many carts. While depth first search can still find a trail path with spare room, the guild sends as many carts as the tightest trail allows and adds the same amount of reverse room so a later path can undo it. The capacities live in a matrix that doubles as the residual graph.",
    example:
      "Trails: 0 to 1 holds 3, 0 to 2 holds 2, 1 to 2 holds 1, 1 to 3 holds 2, 2 to 3 holds 3, with 0 the village and 3 the camp. DFS tries lower numbers first: send 1 along 0, 1, 2, 3, then 2 along 0, 1, 3, then 2 along 0, 2, 3. No path is left, so the maximum is 5, which matches the 3 + 2 room leaving the village.",
    tips: [
      "Reverse capacity is what lets a later path cancel an earlier bad choice; without it the answer can be too small",
      "O(E * f), where f is the maximum flow, so very large capacities can make it slow",
      "Capacities must be integers; with irrational capacities the loop may never finish",
      "add_edge uses +=, so two trails between the same pair of camps add their capacities",
      "Finding shortest paths with BFS instead is Edmonds-Karp, O(V E^2) regardless of capacities",
    ],
  },
  "Kosaraju's Algorithm": {
    title: "One Way Trail Regions",
    description:
      "Trails between zones are one way, and the guild wants the regions where every zone can reach every other (strongly connected components). Kosaraju's algorithm runs one DFS to record zones in finishing order, reverses every trail, then runs DFS on the reversed map from the last finished zone backward; each of those searches collects exactly one region.",
    example:
      "Trails: A to B, B to C, C to A, C to D, D to E, E to D. The first DFS from A finishes E, D, C, B, then A. On the reversed map, start from A: it reaches C and B, so {A, C, B} is one region. B and C are done; D reaches E (its reversed trail to C leads to a visited zone), giving {D, E}.",
    tips: [
      "The zone that finishes last is in a region with no trails coming in from other regions",
      "Reversing the trails keeps each region the same but stops the search from leaking into other regions",
      "Zones that appear only as a trail's destination must still get an entry",
      "Two full passes, O(V + E); Tarjan's algorithm finds the same regions in one pass using low link values",
      "Both passes are recursive, so very deep maps can hit Python's recursion limit",
    ],
  },
  "Network Flow": {
    title: "Guild Supply Network",
    description:
      "This page sends the most supplies from village to camp three ways, all on adjacency lists where every trail has a paired reverse trail. Ford-Fulkerson finds any path with DFS, Edmonds-Karp finds a shortest path with BFS, and Dinic's algorithm labels zones by BFS level and pushes flow only along trails that go exactly one level deeper until the camp is cut off.",
    example:
      "Trails: 0 to 1 holds 3, 0 to 2 holds 2, 1 to 2 holds 1, 1 to 3 holds 2, 2 to 3 holds 3. Dinic labels 0 at level 0, 1 and 2 at level 1, and 3 at level 2, so the sideways trail 1 to 2 is ignored; it sends 2 along 0, 1, 3 and 2 along 0, 2, 3. Relabeling puts 2 at level 2 through trail 1 to 2, and 1 more is sent along 0, 1, 2, 3. The total is 5.",
    tips: [
      "Each edge stores the index of its reverse in the other list, so updating the pair is O(1)",
      "Dinic's ptr array remembers the next trail to try at each zone, so dead ends are not scanned again",
      "Running times: Dinic O(V^2 E), Edmonds-Karp O(V E^2), Ford-Fulkerson O(E f) where f is the maximum flow",
      "Each algorithm changes the residual capacities, so build a fresh network before running another one",
      "The maximum flow equals the capacity of the smallest cut between village and camp",
    ],
  },
  "Topological Sort": {
    title: "Crafting Order Planner",
    description:
      "Crafting a weapon needs some steps done before others, and the planner wants an order where every requirement comes first, which exists only when there is no cycle. This page uses depth first search with three colors: a step turns gray while it is on the current path, black when everything after it is finished, and reversing the order steps turned black gives the plan.",
    example:
      "Steps: Mine Ore before Forge Ingot, Forge Ingot before Craft Blade, Hunt Rathalos before Craft Blade. Visiting in sorted order, Craft Blade finishes first, then Forge Ingot, Hunt Rathalos and Mine Ore. Reversed, the plan is Mine Ore, Hunt Rathalos, Forge Ingot, Craft Blade. If Craft Blade also had to come before Mine Ore, the search would meet a gray step and return None.",
    tips: [
      "Meeting a gray step means a cycle; meeting a black one is fine, it was finished on an earlier path",
      "A step is added only after everything it points to, which is why the finished list must be reversed",
      "Steps that appear only as targets are collected too, so they still get a place in the plan",
      "Starting from nodes in sorted order makes the result repeatable from run to run",
      "Kahn's algorithm gives an order without recursion by repeatedly removing steps with no incoming edges",
    ],
  },
  "Monotonic Queue": {
    title: "Largest Recent Sighting",
    description:
      "A lookout reports the largest monster among the last k sightings after each new sighting. It keeps a deque of indexes whose sizes decrease from front to back: expired indexes leave the front, and any smaller or equal sizes leave the back when a bigger monster appears, so the front is always the current maximum.",
    example:
      "Sizes [4, 2, 12, 3, 8, 1, 5] with k = 3. After 4 and 2 the deque holds both; 12 pushes them out, so the first window reports 12. Then 3 joins (report 12), 8 removes 3 (report 12), index 2 expires and 1 joins behind 8 (report 8), and 5 removes 1 (report 8). Output: [12, 12, 12, 8, 8].",
    tips: [
      "Store indexes, not sizes, so you can tell when the front has left the window",
      "Each index enters and leaves the deque once, so the whole pass is O(n) amortized",
      "Popping equal sizes too keeps the newest copy, which stays in the window longest",
      "Results start only once i >= k-1, when the first full window exists",
      "For the minimum, flip the comparison so sizes increase from front to back",
    ],
  },
  "Hash Table": {
    title: "Item Box Drawers",
    description:
      "The item box has a fixed number of drawers (1024 by default), and a material's name is hashed and taken mod the drawer count to pick its drawer. Each drawer holds a list of [key, value] pairs, so materials that land in the same drawer share it (separate chaining), and lookups scan only that one drawer.",
    example:
      'put("Rathalos Scale", 3) hashes to some drawer, say 517, and appends the pair there. put("Rathalos Scale", 5) finds the key in drawer 517 and replaces 3 with 5. If "Kirin Horn" also hashes to 517, it is appended to the same list, and get("Kirin Horn") scans just those two pairs. remove("Tigrex Fang") raises KeyError if it was never stored.',
    tips: [
      "Average cost is O(1 + n/size): with a fixed 1024 drawers that never resize, very many keys make every drawer long",
      "If every key lands in one drawer, each operation degrades to O(n)",
      "put checks for the key first, so a key never appears twice in a drawer",
      "Keys must be hashable; Python randomizes string hashes per process, so drawer numbers change between runs",
      "get and remove raise KeyError for a missing key; use contains to check first",
    ],
  },
  "Queue Implementation": {
    title: "Quest Counter Line",
    description:
      "Hunters wait at the quest counter and are served in the order they arrived, first in first out. The queue keeps them in a deque, so joining at the back and leaving from the front both take O(1).",
    example:
      "Enqueue Aiko, Ben and Cara. dequeue returns Aiko; front then shows Ben without removing him, and size is 2. Dequeue Ben and Cara, and one more dequeue raises IndexError because the line is empty.",
    tips: [
      "A plain list with pop(0) shifts every element, O(n) per dequeue; deque.popleft is O(1)",
      "dequeue and front raise IndexError on an empty queue instead of returning None, so check isEmpty first",
      "front peeks without removing, which is handy when you decide whether to serve the next hunter",
      "BFS is built on exactly this structure",
    ],
  },
  "Red-Black Tree": {
    title: "Color Tagged Guild Ledger",
    description:
      "The guild ledger is a binary search tree whose entries are tagged red or black so that no red entry has a red child and every path down holds the same number of black entries, which keeps the height O(log n). New entries are inserted red; a red uncle means recoloring and moving up, a black uncle means one or two rotations. This code supports search and insert only, with no delete.",
    example:
      "Insert 10, 20, 30. 10 is the black root and 20 is its red child. 30 is red under red 20 with a black (NIL) uncle, in a straight line, so 20 turns black, 10 turns red, and a left rotation at 10 makes 20 the root. Insert 15: its parent 10 and uncle 30 are both red, so they turn black and 20 turns red, then the root is painted black again.",
    tips: [
      "New entries are red so the black count on every path stays the same; only red under red needs fixing",
      "A red uncle is fixed by recoloring and continuing from the grandparent; a black uncle needs at most two rotations",
      "One shared black NIL sentinel stands in for every empty child, so the uncle's color can always be read",
      "Equal keys go to the right subtree, so duplicates are stored",
      "There is no delete here; deletion needs its own, longer fixup",
    ],
  },
  "Segment Tree": {
    title: "Zone Material Totals",
    description:
      "Zones along a route each hold a count of materials, and the guild asks for the total over a range of zones and sometimes changes one zone's count. A segment tree stores the sum of each range in an array, with the root at index 1 and children at 2v and 2v + 1, so both a range query and a single zone update take O(log n). Changing a whole range at once would need lazy propagation, which this code does not have.",
    example:
      "Counts [2, 5, 1, 4] build a root of 12 with children 7 (zones 0 to 1) and 5 (zones 2 to 3). query(1, 2) adds 5 from zone 1 and 1 from zone 2, returning 6, while zones 0 and 3 return 0 for no overlap. update(2, 6) sets that leaf to 6, its parent to 10 and the root to 17.",
    tips: [
      "A query returns 0 for no overlap, the stored sum for full overlap, and otherwise asks both children",
      "An array of 4n slots is always enough for this layout",
      "Prefix sums answer a range in O(1) but need O(n) to update; the segment tree makes both O(log n)",
      "Only single zone updates are supported; range updates need lazy propagation",
      "Building is O(n) because each node is computed once from its two children",
    ],
  },
  "Doubly Linked List": {
    title: "Supply Caravan Chain",
    description:
      "Supply carts are linked into a caravan where each cart knows the cart ahead and the cart behind, and the guild tracks the first cart (head), the last cart (tail) and the size. Because of the back links and the tail pointer, carts can be added or removed at either end in O(1).",
    example:
      'insert_at_tail("Potion"), then insert_at_tail("Mega Potion"), then insert_at_head("Antidote") gives Antidote, Potion, Mega Potion. delete_at_tail returns "Mega Potion", moves the tail back to Potion and clears Potion\'s next link. Deleting twice more empties the caravan, setting head and tail to None.',
    tips: [
      "Every insert or delete updates two links; forgetting the prev side breaks backward traversal",
      "The first insert into an empty list must set both head and tail",
      "Removing the last node must clear both head and tail, not just one",
      "Deleting from an empty list returns None rather than raising",
      "Search is still O(n); the win over a singly linked list is O(1) removal at the tail",
    ],
  },
  "Divide and Conquer": {
    title: "Report Pile Split",
    description:
      "The guild master sorts a pile of quest reports by splitting it in half, handing each half to an assistant who does the same, and merging the two sorted halves. This is merge sort written as divide, conquer and combine: slices make new lists at each level, and the function returns a new sorted list while the input stays as it was.",
    example:
      "Sort [38, 27, 43, 3, 9, 82, 10]. Split into [38, 27, 43] and [3, 9, 82, 10], which sort into [27, 38, 43] and [3, 9, 10, 82]. Merge by taking the smaller front each time: 3, 9, 10, 27, 38, 43, then the remaining 82. Result: [3, 9, 10, 27, 38, 43, 82].",
    tips: [
      "A list of 0 or 1 reports is the base case and is returned unchanged",
      "Splitting in half and merging in linear time gives T(n) = 2T(n/2) + O(n), which is O(n log n)",
      "Slicing copies data, so this version uses O(n) extra memory plus O(log n) recursion depth",
      "Using <= in the merge keeps equal values in order (stable)",
      "Unlike the Merge Sort page, which writes back into the same list, this one returns a new list",
    ],
  },
  "Prefix Sums": {
    title: "Haul Ledger Running Totals",
    description:
      "A hunter logs the materials gathered each day and wants the total for any stretch of days instantly. One pass builds a prefix array one longer than the log, where prefix[i] is the total of the first i days, and any range total is then a single subtraction.",
    example:
      "Daily hauls [3, 1, 4, 1, 5] give prefix [0, 3, 4, 8, 9, 14]. The total for days 1 to 3 is prefix[4] minus prefix[1], which is 9 minus 3 = 6, the same as 1 + 4 + 1.",
    tips: [
      "The leading 0 means a range starting at day 0 needs no special case",
      "The range l..r uses prefix[r+1] minus prefix[l]; mixing up the +1 is the usual bug",
      "O(n) to build and O(1) per query, but changing one day means rebuilding; use a Fenwick or segment tree for updates",
      "Negative values work fine, unlike some sliding window tricks",
      "The same idea in two dimensions gives any rectangle's total with four lookups",
    ],
  },
  "Sliding Window": {
    title: "Best Stretch of Hunting Days",
    description:
      "A hunter wants the k consecutive days with the largest total haul. A fixed size sliding window sums the first k days, then moves one day at a time, subtracting the day that leaves and adding the day that enters, and keeps the best total seen.",
    example:
      "Hauls [2, 1, 5, 1, 3, 2] with k = 3. The first window is 2 + 1 + 5 = 8. Slide: drop 2, add 1 for 7; drop 1, add 3 for 9; drop 5, add 2 for 6. The best stretch totals 9.",
    tips: [
      "Each slide is one subtraction and one addition, so the pass is O(n) instead of O(n*k)",
      "This version uses O(1) extra space",
      "It returns None when no window fits (empty input, k <= 0, or k too large), so that case is never mistaken for a real total of 0",
      "The window size is fixed; problems like the longest stretch under a limit need a variable window with two pointers",
      "Negative hauls are fine here because the window never shrinks or grows",
    ],
  },
  "Two Sum": {
    title: "Forge Price Pair Check",
    description:
      "The forge needs two materials whose values add up exactly to its price, and you want their slots. This page uses the brute force approach: two nested loops try every pair once, with the second index always after the first.",
    example:
      "Values [4, 7, 2, 9] and a price of 13. Pair (0, 1) gives 11, (0, 2) gives 6, (0, 3) gives 13, so the answer is [0, 3] and the remaining pairs are never checked.",
    tips: [
      "Starting j at i + 1 means no material is used twice and no pair is checked twice",
      "It checks up to n(n-1)/2 pairs, so O(n^2) time, but uses O(1) extra space",
      "Returns the first matching pair in loop order, or an empty list when none exists",
      "A dictionary of values seen so far finds the pair in O(n) time at the cost of O(n) space",
      "Sorting and walking two pointers inward takes O(n log n) but loses the original indices unless you keep them",
    ],
  },
  Recursion: {
    title: "Quest Order Count",
    description:
      "The number of orders in which a hunter can take on n quests is n factorial: choose the first quest n ways, then order the remaining n-1. The function calls itself on n-1 until it reaches the base case n <= 1, then multiplies on the way back up, so the calls stack up n deep and use O(n) space.",
    example:
      "factorial(4) calls factorial(3), which calls factorial(2), which calls factorial(1). That call hits the base case and returns 1. The calls then return 2 * 1 = 2, 3 * 2 = 6 and 4 * 6 = 24 orders.",
    tips: [
      "Write the base case first; without it the calls never stop and Python raises RecursionError",
      "n <= 1 covers the factorials of both 0 and 1, which are 1",
      "A negative n raises ValueError, because no number of quests can be negative",
      "Factorial makes n calls, so O(n) time and O(n) stack; a loop computes it in O(1) extra space",
      "Python's default recursion limit is about 1000, so factorial(5000) fails without raising the limit",
    ],
  },
};

export function getMonsterHunterExplanation(patternKey: PatternKey) {
  return monsterHunterExplanations[patternKey];
}

export function checkMissingPatterns() {
  const missingPatterns = PATTERN_KEYS.filter((key) => !monsterHunterExplanations[key]);
  return missingPatterns;
}

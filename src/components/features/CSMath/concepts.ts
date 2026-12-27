import type { Category, Concept } from "@/components/features/CSMath/types";

export const CATEGORIES: Category[] = [
  "Notation and Logic",
  "Growth and Analysis",
  "Counting and Probability",
  "Numbers and Bits",
  "Graphs and Matrices",
];

export const allConcepts: Concept[] = [
  {
    slug: "sets",
    category: "Notation and Logic",
    title: "Sets: Union, Intersection, Difference",
    idea: "A set is a collection with no duplicates. Union keeps everything in either set, intersection keeps what both share, and difference keeps what is in the first set but not the second.",
    example:
      "Ana follows {python, graphs, sql} and Ben follows {graphs, rust}. The union is {python, graphs, sql, rust}, the intersection is {graphs}, and Ana minus Ben is {python, sql}. Graphs appears once in the union because a set holds each element once.",
    notation:
      "A ∪ B = {x | x ∈ A or x ∈ B}\nA ∩ B = {x | x ∈ A and x ∈ B}\nA - B = {x | x ∈ A and x ∉ B}\n|A ∪ B| = |A| + |B| - |A ∩ B|",
    breakdown: [
      "∪ is union: in either set.",
      "∩ is intersection: in both sets.",
      "A - B is difference: in A but not in B.",
      "|A| is the size of A. The last line stops shared elements being counted twice.",
    ],
    interview:
      "Python sets give average O(1) membership checks, so a set often turns an O(n²) search into O(n). Pair sum keeps the numbers seen so far in a set, and the common items of two lists are a set intersection.",
    patterns: ["Hash Table"],
    problems: ["pair-sum", "group-anagrams"],
    check: {
      question:
        "The lists [1, 2, 2, 3] and [2, 3, 3, 4] are turned into sets. What is the size of their union?",
      answer:
        "4. The sets are {1, 2, 3} and {2, 3, 4}, so |A| + |B| - |A ∩ B| = 3 + 3 - 2 = 4, giving {1, 2, 3, 4}.",
    },
    monsterHunter: {
      title: "Sets: Shared Monster Territories",
      example:
        "Rathalos appears in areas {1, 2, 3} and Rathian in areas {2, 3, 4}. The union {1, 2, 3, 4} is every area where you might meet either one. The intersection {2, 3} is where you could face both at once.",
    },
  },
  {
    slug: "subsets",
    category: "Notation and Logic",
    title: "Subsets and the Power Set",
    idea: "A is a subset of B when every element of A is also in B. A set with n elements has 2ⁿ subsets, because each element is either in or out.",
    example:
      "{a, b, c} has 8 subsets: {}, {a}, {b}, {c}, {a, b}, {a, c}, {b, c} and {a, b, c}. Each one matches a 3 bit number from 000 to 111, where bit i says whether element i is included. {a, b} is a proper subset of {a, b, c}; {a, b, c} is a subset of itself, but not a proper one.",
    notation: "A ⊆ B  ⇔  ∀x (x ∈ A ⇒ x ∈ B)\nA ⊂ B  ⇔  A ⊆ B and A ≠ B\n|P(S)| = 2^|S|",
    breakdown: [
      "⊆ means subset: A may equal B.",
      "⊂ means proper subset: A is strictly smaller than B.",
      "∀ means for all, and ⇒ means implies.",
      "P(S) is the power set: the set of all subsets of S.",
    ],
    interview:
      "Listing every subset costs O(2ⁿ · n), which is why subset problems only work for small n (about 20 or fewer). Backtracking builds subsets by choosing in or out for each element, and bitmask DP stores a subset as an integer.",
    patterns: ["Backtracking", "Bitwise DP"],
    problems: ["subsets"],
    check: {
      question: "How many subsets of {1, 2, 3, 4, 5} contain the element 1?",
      answer:
        "16. Fix 1 as included; each of the other 4 elements is in or out, so 2⁴ = 16. That is half of the 32 subsets.",
    },
    monsterHunter: {
      title: "Subsets: Packing Your Item Pouch",
      example:
        "You can bring any mix of three items: Potion, Flash Pod and Shock Trap. That gives 2³ = 8 loadouts, from bringing nothing to bringing all three. Every loadout is a subset of the items you own.",
    },
  },
  {
    slug: "logic",
    category: "Notation and Logic",
    title: "Logic: AND, OR, XOR, NOT",
    idea: "Logical operators combine true and false values. AND needs both, OR needs at least one, XOR needs exactly one, and NOT flips a value. The same operators work on each bit of an integer.",
    example:
      "A banner shows when the user is signed in AND the flag is on. A form is valid when it has an email OR a phone number. Two light switches at either end of a hallway act as XOR: flipping either one changes the light.",
    notation:
      "a ∧ b   AND\na ∨ b   OR\na ⊕ b   XOR (true when a ≠ b)\n¬a      NOT\n¬(a ∧ b) = ¬a ∨ ¬b\n¬(a ∨ b) = ¬a ∧ ¬b\nx ⊕ x = 0,  x ⊕ 0 = x",
    breakdown: [
      "∧, ∨, ⊕ and ¬ are AND, OR, XOR and NOT.",
      "The two middle lines are De Morgan's laws: pushing NOT inside swaps AND with OR.",
      "The last line is why XOR cancels pairs.",
    ],
    interview:
      "XOR finds the one number in a list where every other number appears twice: XOR everything and the pairs cancel. De Morgan's laws help when you rewrite a loop condition such as while not (done or failed).",
    patterns: ["Bit Manipulation"],
    problems: [],
    check: {
      question: "What is 5 ⊕ 3 ⊕ 5?",
      answer: "3. XOR does not depend on order, and 5 ⊕ 5 = 0, which leaves 0 ⊕ 3 = 3.",
    },
    monsterHunter: {
      title: "Logic: Status Effect Combos",
      example:
        "A monster topples when it is poisoned AND paralyzed, and slows down when it is poisoned OR paralyzed. A charm that only works when exactly one buff is active is XOR.",
    },
  },
  {
    slug: "floor-ceiling",
    category: "Notation and Logic",
    title: "Floor and Ceiling",
    idea: "Floor rounds down to the nearest integer and ceiling rounds up. They show up whenever you split things into whole groups.",
    example:
      "Packing 10 files into boxes of 3 needs ⌈10/3⌉ = 4 boxes, and ⌊10/3⌋ = 3 of them are full. The middle index of a list of 7 items is ⌊(0 + 6)/2⌋ = 3.",
    notation:
      "⌊x⌋ = the greatest integer ≤ x\n⌈x⌉ = the least integer ≥ x\n⌈a/b⌉ = ⌊(a + b - 1)/b⌋   for positive integers a, b\n⌊n/2⌋ + ⌈n/2⌉ = n",
    breakdown: [
      "⌊ ⌋ is floor and ⌈ ⌉ is ceiling.",
      "The third line computes a ceiling with integer division only, so no floats are needed.",
      "The last line says splitting n into two halves loses nothing.",
    ],
    interview:
      "Binary search picks mid = (lo + hi) // 2, which is a floor. Slowest speed to finish on time adds ⌈pile / speed⌉ hours for each pile. In Python, -(-a // b) is a common ceiling trick.",
    patterns: ["Binary Search", "Binary Search on Answer"],
    problems: ["eating-speed"],
    check: {
      question: "Using integer division only, how do you compute ⌈17/5⌉?",
      answer: "(17 + 5 - 1) // 5 = 21 // 5 = 4, which matches 17/5 = 3.4 rounded up.",
    },
    monsterHunter: {
      title: "Floor and Ceiling: Carrying Materials",
      example:
        "A monster leaves 10 scales and your pouch holds 3 per trip. You need ⌈10/3⌉ = 4 trips, and ⌊10/3⌋ = 3 of them carry a full pouch.",
    },
  },
  {
    slug: "summations",
    category: "Notation and Logic",
    title: "Summations and Series",
    idea: "∑ adds up a sequence of terms. Two sums come up constantly: 1 + 2 + ... + n, which is about n²/2, and the doubling series 1 + 2 + 4 + ... + 2ᵏ, which is just under twice its last term.",
    example:
      "A nested loop whose inner loop runs i times, for i from 1 to n, does 1 + 2 + ... + n = n(n + 1)/2 steps. For n = 100 that is 5,050, so the loop is O(n²). Growing an array by doubling from 1 slot to 1,024 copies 1 + 2 + ... + 512 = 1,023 items in total, less than 2 × 1,024.",
    notation:
      "∑_{i=1}^{n} i = n(n + 1)/2\n∑_{i=0}^{k} 2^i = 2^{k+1} - 1\n∑_{i=0}^{k} r^i = (r^{k+1} - 1)/(r - 1),   r ≠ 1\nprefix[j] = ∑_{i<j} a[i]",
    breakdown: [
      "∑_{i=1}^{n} means add the term for every i from 1 to n.",
      "The first line is the arithmetic series. It is why comparing every pair is O(n²).",
      "The second and third lines are geometric series.",
      "The last line defines a prefix sum array.",
    ],
    interview:
      "Counting pairs with i < j gives n(n - 1)/2, the cost of a brute force pair search. Geometric sums explain why appending to a dynamic array is O(1) on average. Prefix sums turn any range sum into prefix[r] - prefix[l].",
    patterns: ["Prefix Sums"],
    problems: ["product-except-self", "three-sum"],
    check: {
      question: "How many pairs (i, j) with i < j are there in a list of 10 items?",
      answer: "45. That is 10 × 9 / 2, the same as 9 + 8 + ... + 1.",
    },
    monsterHunter: {
      title: "Summations: Stacking Quest Rewards",
      example:
        "Each quest in a chain pays one more reward bag than the last: 1, 2, 3, up to 20. The total is 20 × 21 / 2 = 210 bags.",
    },
  },
  {
    slug: "logarithms",
    category: "Notation and Logic",
    title: "Logarithms",
    idea: "log₂ n asks how many times you can halve n before reaching 1, or how many times you double 1 to reach n. Anything that throws away half the work at each step runs in O(log n).",
    example:
      "A sorted list of 1,000,000 items needs about 20 binary search steps, since 2²⁰ = 1,048,576. A balanced binary tree with 1,000 nodes has height about 10. Merge sort halves the list lg n times, then merges O(n) items per level.",
    notation:
      "lg n = log₂ n\nlog_b(xy) = log_b x + log_b y\nlog_b(x^k) = k · log_b x\nlog_b x = log_c x / log_c b\nb^(log_b x) = x",
    breakdown: [
      "lg means log base 2, the usual base in CLRS. ln means log base e.",
      "Logs turn products into sums and powers into multiples.",
      "The change of base rule shows the base only changes a constant factor, so O(log n) needs no base.",
    ],
    interview:
      "Spot halving in loops: while n > 0: n //= 2 runs about lg n times. Binary search, heaps, balanced trees and divide and conquer all bring a log factor, and comparison sorting costs O(n log n).",
    patterns: ["Binary Search", "Merge Sort"],
    problems: ["search-rotated"],
    check: {
      question: "About how many times can you halve 1,000 (rounding down) before reaching 1?",
      answer: "9. 2⁹ = 512 ≤ 1,000 < 1,024 = 2¹⁰, so ⌊lg 1000⌋ = 9.",
    },
    monsterHunter: {
      title: "Logarithms: Tracking a Hidden Monster",
      example:
        "A monster hides in one of 64 areas, and each scout report rules out half of the areas left. lg 64 = 6 reports are enough to find it.",
    },
  },
  {
    slug: "big-o",
    category: "Growth and Analysis",
    title: "Big O, Big Omega and Big Theta",
    idea: "Big O gives an upper bound on how a cost grows with input size, ignoring constant factors. Ω gives a lower bound, and Θ means both at once: the cost grows at the same rate as the function.",
    example:
      "Checking every pair of n numbers for a target sum takes about n²/2 comparisons, which is Θ(n²). Keeping seen numbers in a set takes one pass, which is Θ(n). Both are O(n²), because O is only an upper bound, but only the second is O(n).",
    notation:
      "f(n) = O(g(n))  ⇔  ∃ c > 0, n₀ : 0 ≤ f(n) ≤ c·g(n) for all n ≥ n₀\nf(n) = Ω(g(n))  ⇔  ∃ c > 0, n₀ : 0 ≤ c·g(n) ≤ f(n) for all n ≥ n₀\nf(n) = Θ(g(n))  ⇔  f(n) = O(g(n)) and f(n) = Ω(g(n))\n1 < log n < n < n log n < n² < 2ⁿ < n!",
    breakdown: [
      "O: f grows no faster than g, up to a constant.",
      "Ω: f grows at least as fast as g.",
      "Θ: f grows at the same rate as g. It is a tight bound, not an exact count.",
      "∃ means there exists, and n₀ is the point after which the bound holds.",
      "The last line orders common growth rates from slowest to fastest.",
    ],
    interview:
      "Interviewers usually say Big O but mean the tight bound for the worst case. Give time and space, drop constants and smaller terms (3n² + 5n is O(n²)), and say which case you mean: quicksort is O(n log n) on average and O(n²) in the worst case.",
    patterns: ["Linear Search", "Two Sum Dictionary"],
    problems: ["pair-sum"],
    check: {
      question: "Is 3n² + 100n + 7 in O(n³)? Is it in Θ(n³)?",
      answer:
        "It is in O(n³), because n³ is an upper bound. It is not in Θ(n³): it grows like n², so it is Θ(n²).",
    },
    monsterHunter: {
      title: "Big O: Monster Attack Patterns",
      example:
        "A charge takes the same time wherever you stand: O(1). A burrow attack takes longer the farther the monster travels: O(n) in the distance. Checking every pair of hunters for a combo attack takes O(n²).",
    },
  },
  {
    slug: "recurrences",
    category: "Growth and Analysis",
    title: "Recurrence Relations",
    idea: "A recurrence describes the running time of a recursive function in terms of its smaller calls. Solving it gives the running time in closed form.",
    example:
      "Merge sort sorts two halves and merges them in linear time: T(n) = 2T(n/2) + n. The recursion tree has lg n levels that each do n work, so T(n) = Θ(n log n). Plain recursive Fibonacci makes two calls of nearly the same size and grows exponentially; memoization cuts it to O(n).",
    notation:
      "T(n) = 2T(n/2) + Θ(n)   ⇒  Θ(n log n)   merge sort\nT(n) = T(n/2) + Θ(1)    ⇒  Θ(log n)     binary search\nT(n) = T(n - 1) + Θ(1)  ⇒  Θ(n)         linear recursion\nT(n) = T(n - 1) + Θ(n)  ⇒  Θ(n²)        selection sort\nT(n) = 2T(n - 1) + Θ(1) ⇒  Θ(2ⁿ)        two calls on n - 1",
    breakdown: [
      "T(n) is the time for an input of size n.",
      "The T terms are the recursive calls; the added term is the work done outside them.",
      "Draw the recursion tree: total work is the work per level summed over the levels.",
      "A base case such as T(1) = Θ(1) is assumed.",
    ],
    interview:
      "Write the recurrence before naming a complexity for any recursive solution. Memoized recursion costs (number of distinct states) × (work per state), which is how coin change becomes O(amount × coins).",
    patterns: ["Merge Sort", "Recursion", "Memoization"],
    problems: ["coin-change", "word-break"],
    check: {
      question: "What is the running time of T(n) = T(n/2) + n?",
      answer: "Θ(n). The work is n + n/2 + n/4 + ..., a geometric series that stays below 2n.",
    },
    monsterHunter: {
      title: "Recurrences: Splitting the Search Party",
      example:
        "To search a region, you split your party in half and send each half to search half the region, then compare notes on every area. That is T(n) = 2T(n/2) + n, which adds up to n log n.",
    },
  },
  {
    slug: "master-theorem",
    category: "Growth and Analysis",
    title: "The Master Theorem",
    idea: "The master theorem solves divide and conquer recurrences of the form T(n) = aT(n/b) + f(n). It compares f(n) with n^(log_b a), the total work done at the leaves of the recursion tree.",
    example:
      "Merge sort has a = 2 and b = 2, so n^(log₂ 2) = n. That matches f(n) = n, so Case 2 gives Θ(n log n). Karatsuba multiplication has a = 3 and b = 2, so the leaves do n^(lg 3) ≈ n^1.585 work, which beats f(n) = n. Case 1 gives Θ(n^1.585).",
    notation:
      "T(n) = aT(n/b) + f(n),   a ≥ 1, b > 1\nLet c = log_b a.\nCase 1: f(n) = O(n^(c - ε)) for some ε > 0  ⇒  T(n) = Θ(n^c)\nCase 2: f(n) = Θ(n^c)  ⇒  T(n) = Θ(n^c log n)\nCase 3: f(n) = Ω(n^(c + ε)) for some ε > 0,\n        and a·f(n/b) ≤ k·f(n) for some k < 1  ⇒  T(n) = Θ(f(n))",
    breakdown: [
      "a is the number of subproblems, n/b is their size, and f(n) is the work to split and combine.",
      "n^c is the work done at the leaves.",
      "Case 1: the leaves dominate. Case 2: every level does equal work. Case 3: the top level dominates.",
      "ε means the gap must be a power of n, not just a log factor.",
    ],
    interview:
      "It is rarely asked by name, but it is the fastest way to justify a divide and conquer complexity out loud. It does not apply to T(n) = T(n - 1) + n, where the size shrinks by subtraction; use a recursion tree there.",
    patterns: ["Merge Sort", "Karatsuba Multiplication", "Divide and Conquer"],
    problems: [],
    check: {
      question: "Solve T(n) = 4T(n/2) + n.",
      answer:
        "Θ(n²). Here c = log₂ 4 = 2, and f(n) = n is smaller than n² by a power of n, so Case 1 applies.",
    },
    monsterHunter: {
      title: "Master Theorem: Coordinated Hunts",
      example:
        "A guild splits a large hunt into 4 hunts of half the size, plus a briefing that takes time in proportion to the hunt. The small hunts dominate, so the total effort grows like n².",
    },
  },
  {
    slug: "amortized-analysis",
    category: "Growth and Analysis",
    title: "Amortized Analysis",
    idea: "Amortized analysis averages the cost over a sequence of operations. An occasional expensive step is fine when the cheap steps around it pay for it.",
    example:
      "A dynamic array doubles its capacity when it is full. Appending 16 items costs 16 writes plus copies of 1 + 2 + 4 + 8 = 15 items: 31 steps, under 2 per append. So append is O(1) amortized, even though one append can cost O(n).",
    notation:
      "Amortized cost = (total cost of m operations) / m\nDoubling: n appends cost at most n + (1 + 2 + 4 + ... + n) < 3n  ⇒  O(1) each\nMonotonic stack: each element is pushed once and popped at most once  ⇒  O(n) total",
    breakdown: [
      "Amortized cost is a guarantee over a whole sequence, not an average over random inputs.",
      "The second line uses the geometric series from Summations and Series.",
      "The third line counts the total work per element, which is called the aggregate method.",
    ],
    interview:
      "Use it to explain why a loop with an inner while is still O(n): in a monotonic stack or a sliding window, each element enters and leaves once. Interviewers often check that you do not call this O(n²).",
    patterns: ["Monotonic Stack", "Sliding Window"],
    problems: ["warmer-days", "longest-unique-substring"],
    check: {
      question:
        "Days until a warmer day uses a while loop inside a for loop. Why is it O(n) and not O(n²)?",
      answer:
        "Each index is pushed onto the stack once and popped at most once, so the inner loop runs at most n times in total across the whole for loop.",
    },
    monsterHunter: {
      title: "Amortized Analysis: Growing the Item Box",
      example:
        "When your item box fills, you move everything into a box twice the size. Moving is slow, but it happens rarely enough that storing each item costs a small fixed amount on average.",
    },
  },
  {
    slug: "induction",
    category: "Growth and Analysis",
    title: "Induction and Loop Invariants",
    idea: "Induction proves a statement for every n: prove it for the smallest case, then show that whenever it holds for n it also holds for n + 1. A loop invariant applies the same idea to code.",
    example:
      "Claim: 1 + 2 + ... + n = n(n + 1)/2. Base case: n = 1 gives 1 = 1. Inductive step: if the claim holds for n, adding n + 1 gives n(n + 1)/2 + (n + 1) = (n + 1)(n + 2)/2, the claim for n + 1. For insertion sort, the invariant is that the first i items are sorted before step i.",
    notation:
      "Prove P(n) for all n ≥ n₀:\n  1. Base case: show P(n₀)\n  2. Inductive step: show P(k) ⇒ P(k + 1) for every k ≥ n₀\nLoop invariant:\n  Initialization: true before the first iteration\n  Maintenance: if true before an iteration, true after it\n  Termination: when the loop ends, it gives the result you want",
    breakdown: [
      "P(n) is the statement being proved for n.",
      "⇒ means implies.",
      "The three loop invariant steps mirror the base case, the inductive step and the conclusion.",
    ],
    interview:
      "You rarely write a formal proof, but stating an invariant is how you convince an interviewer that a binary search or two pointer loop is correct. For example: the target, if present, is always between lo and hi.",
    patterns: ["Binary Search", "Insertion Sort", "Two Pointers"],
    problems: ["search-rotated", "most-water"],
    check: {
      question: "In binary search over a sorted list, what invariant keeps it correct?",
      answer:
        "If the target is in the list, its index is always between lo and hi. Each step keeps the half that could hold it, so when lo passes hi, the target is not there.",
    },
    monsterHunter: {
      title: "Induction: Climbing the Hunter Ranks",
      example:
        "If you can clear the first quest, and clearing any quest makes you strong enough for the next one, then you can clear every quest in the chain.",
    },
  },
  {
    slug: "counting",
    category: "Counting and Probability",
    title: "Permutations and Combinations",
    idea: "Permutations count orderings, and combinations count selections where order does not matter. Most counting questions come down to the product rule: multiply the number of choices at each step.",
    example:
      "There are 3! = 6 ways to order the letters a, b and c. Choosing a team of 2 from 5 people gives C(5, 2) = 10 teams. If one is captain and the other is deputy, order matters, and there are 5 × 4 = 20 pairs.",
    notation:
      "n! = n · (n - 1) · ... · 1,   0! = 1\nP(n, k) = n! / (n - k)!\nC(n, k) = n! / (k! (n - k)!)\nC(n, k) = C(n - 1, k - 1) + C(n - 1, k)\n∑_{k=0}^{n} C(n, k) = 2ⁿ",
    breakdown: [
      "n! is n factorial: the number of orderings of n items.",
      "P(n, k) counts ordered picks of k items from n.",
      "C(n, k), read n choose k, counts picks where order does not matter.",
      "The fourth line is Pascal's rule, which makes a natural DP.",
      "The last line links combinations to subsets.",
    ],
    interview:
      "Counting tells you the size of the output before you write code: all permutations is n!, all subsets is 2ⁿ, and paths that make m right moves and n down moves number C(m + n, m). That count is also a lower bound on the time to list them.",
    patterns: ["Backtracking"],
    problems: ["combination-sum", "subsets"],
    check: {
      question:
        "How many paths go from the top left cell to the bottom right cell of a 3 × 3 grid, moving only right or down?",
      answer:
        "6. Every path makes 2 right moves and 2 down moves, and C(4, 2) = 6 picks which of the 4 moves go right.",
    },
    monsterHunter: {
      title: "Counting: Building a Hunting Party",
      example:
        "Picking 4 hunters from a guild of 6 gives C(6, 4) = 15 parties. If the order you enter the arena matters, there are 6 × 5 × 4 × 3 = 360 lineups.",
    },
  },
  {
    slug: "pigeonhole",
    category: "Counting and Probability",
    title: "The Pigeonhole Principle",
    idea: "If you put more than n items into n boxes, some box gets at least two. It proves that a repeat must exist, even when you cannot say where.",
    example:
      "Among 13 people, two share a birth month. A string of 27 lowercase letters must repeat a letter. A list of n + 1 numbers, each between 1 and n, must contain a duplicate.",
    notation:
      "If m items go into n boxes and m > n, some box holds at least 2 items.\nMore generally, some box holds at least ⌈m/n⌉ items.",
    breakdown: [
      "m is the number of items and n is the number of boxes.",
      "The general form uses the ceiling from Floor and Ceiling.",
    ],
    interview:
      "It bounds window sizes: the longest substring without repeats over lowercase letters has at most 26 characters. It also proves a duplicate exists among n + 1 numbers from 1 to n, which Floyd cycle detection then finds in O(1) space.",
    patterns: ["Floyd Cycle Detection", "Sliding Window"],
    problems: ["longest-unique-substring"],
    check: {
      question:
        "What is the longest possible substring with no repeated character, using only the digits 0 to 9?",
      answer: "10. An 11th character would have to repeat one of the 10 digits.",
    },
    monsterHunter: {
      title: "Pigeonhole: Crowded Hunting Grounds",
      example:
        "If 5 monsters roam a map with 4 areas, at least one area holds two monsters at once.",
    },
  },
  {
    slug: "expected-value",
    category: "Counting and Probability",
    title: "Expected Value",
    idea: "The expected value is the average outcome over many trials: each outcome weighted by its probability. Linearity of expectation lets you add expected values even when the events depend on each other.",
    example:
      "A game pays 1 point 80% of the time, 10 points 15% of the time and 100 points 5% of the time, so E = 0.8 + 1.5 + 5 = 7.3 points per play. Waiting for an event with a 1% chance takes 1 / 0.01 = 100 tries on average.",
    notation:
      "E[X] = ∑ x · P(X = x)\nE[X + Y] = E[X] + E[Y]   (always, even when X and Y depend on each other)\nTrials until the first success, with success probability p:  E = 1/p",
    breakdown: [
      "X is a random variable: a number that depends on chance.",
      "P(X = x) is the probability that X takes the value x.",
      "The second line is linearity of expectation.",
      "The last line is the mean of the geometric distribution.",
    ],
    interview:
      "Randomized quicksort and quickselect are analyzed with expected values: a random pivot gives O(n log n) and O(n) expected time. Linearity of expectation is the trick behind most questions that ask for an expected number of something.",
    patterns: ["Quick Sort", "Quickselect"],
    problems: ["top-k-frequent"],
    check: {
      question: "You roll a fair die until you get a 6. How many rolls do you expect?",
      answer:
        "6. Each roll succeeds with probability 1/6, and the expected number of trials is 1/p = 6.",
    },
    monsterHunter: {
      title: "Expected Value: Rare Drop Odds",
      example:
        "A rare plate drops with a 2% chance per carve. On average you need 1 / 0.02 = 50 carves to see one, though any single hunter may need more or fewer.",
    },
  },
  {
    slug: "independent-events",
    category: "Counting and Probability",
    title: "Independent Events and the Product Rule",
    idea: "Two events are independent when one happening does not change the chance of the other. The probability that independent events all happen is the product of their probabilities.",
    example:
      "Two fair coin flips both land heads with probability 1/2 × 1/2 = 1/4. If each of 3 servers is up 99% of the time, independently, all three are up with probability 0.99³ ≈ 0.970, so the chance at least one is down is about 0.030.",
    notation:
      "P(A ∩ B) = P(A) · P(B)   when A and B are independent\nP(A₁ ∩ ... ∩ Aₙ) = ∏ P(Aᵢ)   for mutually independent events\nP(at least one) = 1 - ∏ (1 - P(Aᵢ))\nP(A | B) = P(A ∩ B) / P(B)",
    breakdown: [
      "∩ here means both events happen.",
      "∏ multiplies terms the way ∑ adds them.",
      "The third line uses the complement: at least one happens unless none do.",
      "P(A | B) is the chance of A given that B happened. Independence means P(A | B) = P(A).",
    ],
    interview:
      "It comes up in probability DP and in questions like the chance that random hashes never collide. Check independence before multiplying: drawing cards without replacement is not independent.",
    patterns: ["Probability DP"],
    problems: [],
    check: {
      question:
        "Two cards are drawn without replacement from a 52 card deck. Is the chance both are aces (4/52)²?",
      answer: "No. The draws are not independent. The chance is 4/52 × 3/51 = 1/221.",
    },
    monsterHunter: {
      title: "Independent Events: Double Rare Drops",
      example:
        "A gem has a 5% chance from the tail carve and, independently, a 5% chance from the quest reward. The chance of getting both in one hunt is 0.05 × 0.05 = 0.0025.",
    },
  },
  {
    slug: "markov-chains",
    category: "Counting and Probability",
    title: "Markov Chains",
    idea: "A Markov chain moves between states, and the next state depends only on the current one. A transition matrix holds the probability of each move.",
    example:
      "Weather that stays sunny 80% of the time after a sunny day, and stays rainy 60% of the time after a rainy day, is a Markov chain. If today is sunny, tomorrow is sunny with probability 0.8 and rainy with probability 0.2.",
    notation:
      "P(Xₜ₊₁ = j | Xₜ = i) = Pᵢⱼ\nEach row of P sums to 1\nDistribution after k steps:  πₖ = π₀ · Pᵏ",
    breakdown: [
      "Xₜ is the state at step t.",
      "Pᵢⱼ is the chance of moving from state i to state j.",
      "π is a row of probabilities over the states.",
      "Pᵏ is the matrix to the power k; Vectors and Matrices shows how to compute it quickly.",
    ],
    interview:
      "Probability DP problems, such as the chance a knight stays on the board after k moves, are Markov chains computed one step at a time. Matrix exponentiation handles many steps in O(s³ log k) for s states.",
    patterns: ["Probability DP", "Matrix Exponentiation"],
    problems: [],
    check: {
      question:
        "Sunny stays sunny with probability 0.8, and rainy turns sunny with probability 0.4. If today is sunny, what is the chance it is sunny in two days?",
      answer:
        "0.72. Sunny then sunny is 0.8 × 0.8 = 0.64, and rainy then sunny is 0.2 × 0.4 = 0.08, for a total of 0.72.",
    },
    monsterHunter: {
      title: "Markov Chains: Monster Moods",
      example:
        "A calm monster stays calm 70% of the time and turns enraged 30% of the time. Its next mood depends only on its mood now, not on how it got there.",
    },
  },
  {
    slug: "modular-arithmetic",
    category: "Numbers and Bits",
    title: "Modular Arithmetic",
    idea: "a mod m is the remainder after dividing a by m. Modular arithmetic keeps numbers small, because sums and products can be reduced at every step.",
    example:
      "17 mod 5 = 2. A clock counts mod 12: 9 hours after 8 o'clock is (8 + 9) mod 12 = 5 o'clock. Problems that ask for an answer mod 1,000,000,007 want you to reduce after each step so the numbers stay small.",
    notation:
      "a mod m = a - m⌊a/m⌋\n(a + b) mod m = ((a mod m) + (b mod m)) mod m\n(a · b) mod m = ((a mod m) · (b mod m)) mod m\na ≡ b (mod m)  ⇔  m divides a - b",
    breakdown: [
      "mod gives the remainder, defined with the floor from Floor and Ceiling.",
      "≡ is read congruent: a and b leave the same remainder.",
      "Division does not reduce this way; it needs a modular inverse.",
    ],
    interview:
      "Rolling hashes in Rabin-Karp keep a running hash mod a large prime. Circular arrays step with (i + 1) % n. In Python, % takes the sign of m, so -1 % 5 == 4, unlike C or Java.",
    patterns: ["Rabin-Karp", "String Hashing"],
    problems: [],
    check: {
      question: "What is (123456 × 654321) mod 10, without multiplying it out?",
      answer: "6. Reduce first: 123456 mod 10 = 6 and 654321 mod 10 = 1, and 6 × 1 = 6.",
    },
    monsterHunter: {
      title: "Modular Arithmetic: Day and Night Cycles",
      example:
        "A hunting ground cycles through 4 time periods. 11 periods after dawn, which is period 0, the map is in period 11 mod 4 = 3.",
    },
  },
  {
    slug: "gcd",
    category: "Numbers and Bits",
    title: "Greatest Common Divisor",
    idea: "The greatest common divisor of two numbers is the largest number that divides both. Euclid's algorithm finds it quickly by replacing the pair (a, b) with (b, a mod b).",
    example:
      "gcd(48, 18): 48 mod 18 = 12, then 18 mod 12 = 6, then 12 mod 6 = 0, so the gcd is 6. A 48 × 18 rectangle can be tiled exactly with 6 × 6 squares, and the fraction 48/18 reduces to 8/3.",
    notation:
      "gcd(a, 0) = a\ngcd(a, b) = gcd(b, a mod b)\nlcm(a, b) = a · b / gcd(a, b)\n∃ x, y : ax + by = gcd(a, b)   (Bézout)",
    breakdown: [
      "gcd is the greatest common divisor, and lcm is the least common multiple.",
      "Euclid's algorithm takes O(log min(a, b)) steps.",
      "The last line is what the extended Euclidean algorithm computes. It gives modular inverses.",
    ],
    interview:
      "It reduces fractions and slopes, so points on the same line hash to the same key, and it finds when two repeating cycles line up again with lcm. Python has math.gcd and math.lcm.",
    patterns: ["Extended Euclidean"],
    problems: [],
    check: {
      question: "What is gcd(84, 36)?",
      answer: "12. 84 mod 36 = 12, then 36 mod 12 = 0.",
    },
    monsterHunter: {
      title: "GCD: Syncing Patrol Routes",
      example:
        "One monster circles its route every 12 minutes and another every 18. They meet at the nest every lcm(12, 18) = 36 minutes, since gcd(12, 18) = 6 and 12 × 18 / 6 = 36.",
    },
  },
  {
    slug: "primes",
    category: "Numbers and Bits",
    title: "Primes and the Sieve",
    idea: "A prime has exactly two divisors: 1 and itself. To test n you only need to try divisors up to √n. To list every prime up to n, the sieve of Eratosthenes crosses out multiples.",
    example:
      "To test 97, try 2, 3, 5 and 7 (since 10² = 100 > 97). None divide it, so 97 is prime. The sieve up to 30 crosses out multiples of 2, 3 and 5 and leaves 2, 3, 5, 7, 11, 13, 17, 19, 23 and 29.",
    notation:
      "n is composite  ⇒  n has a divisor d with 2 ≤ d ≤ √n\nSieve of Eratosthenes: O(n log log n) time, O(n) space\nNumber of primes ≤ n ≈ n / ln n",
    breakdown: [
      "If n = a · b, at least one of the factors is at most √n.",
      "log log n grows so slowly that the sieve is nearly linear.",
      "The last line is the prime number theorem.",
    ],
    interview:
      "Trial division up to √n is the expected answer for testing one number. Counting the primes below n uses the sieve; start crossing out at p², because smaller multiples of p are already gone.",
    patterns: ["Sieve of Eratosthenes", "Miller-Rabin Primality Test"],
    problems: [],
    check: {
      question: "To check whether 221 is prime, how far do you need to try divisors?",
      answer: "Up to 14, because √221 ≈ 14.9. Trying 13 finds 221 = 13 × 17, so it is not prime.",
    },
    monsterHunter: {
      title: "Primes: Indivisible Hunting Parties",
      example:
        "A guild of 7 hunters cannot split into equal teams of more than one, because 7 is prime. A guild of 12 can split into teams of 2, 3, 4 or 6.",
    },
  },
  {
    slug: "bits",
    category: "Numbers and Bits",
    title: "Binary and Bit Tricks",
    idea: "Integers are stored in binary, so bit operations act on every bit at once. A few identities cover most interview tricks.",
    example:
      "13 is 1101 in binary. 13 & 1 = 1, so 13 is odd. 13 & 12 = 12 clears the lowest set bit (1101 becomes 1100). 1 << 3 = 8 is a mask with only bit 3 set. A subset of 4 items fits in a 4 bit mask, such as 1010 for items 1 and 3.",
    notation:
      "x & 1           is x odd\nx & (x - 1)     clear the lowest set bit; 0 exactly when x is 0 or a power of 2\nx & -x          keep only the lowest set bit\nx | (1 << i)    set bit i\nx & ~(1 << i)   clear bit i\n(x >> i) & 1    read bit i\n-x = ~x + 1     two's complement",
    breakdown: [
      "& is AND, | is OR, ^ is XOR and ~ is NOT, applied to every bit.",
      "<< shifts left, which multiplies by 2. >> shifts right, which floor divides by 2.",
      "Two's complement is how negative integers are stored.",
    ],
    interview:
      "Counting set bits, checking for powers of two, finding the single number with XOR and listing subsets with masks are all common. Python integers have no fixed width, so ~x and shifts of negative numbers behave differently than in languages with 32 bit integers.",
    patterns: ["Bit Manipulation", "Bitwise DP", "State Compression DP"],
    problems: ["subsets"],
    check: {
      question: "How do you test whether a positive integer x is a power of 2 in one expression?",
      answer:
        "x & (x - 1) == 0. A power of 2 has a single set bit, and subtracting 1 turns that bit off and every lower bit on.",
    },
    monsterHunter: {
      title: "Bits: Decoration Slots",
      example:
        "A weapon with 4 decoration slots can record which ones are filled as a 4 bit number: 1011 means slots 0, 1 and 3 are filled. Filling slot 2 is 1011 | 0100 = 1111.",
    },
  },
  {
    slug: "graphs",
    category: "Graphs and Matrices",
    title: "Graphs: Vertices and Edges",
    idea: "A graph is a set of vertices joined by edges. Edges can be directed or undirected and can carry weights. Many problems become graph problems once you name the vertices and the edges.",
    example:
      "Direct flights form a graph: airports are vertices and flights are edges. Boston has direct flights to Chicago, Denver and Miami, so its degree is 3. Reaching Seattle means finding a path through other airports, and BFS finds the one with the fewest flights.",
    notation:
      "G = (V, E)\nUndirected:  |E| ≤ |V|(|V| - 1)/2\nDirected:    |E| ≤ |V|(|V| - 1)\n∑ deg(v) = 2|E|   (undirected)\nBFS and DFS run in O(|V| + |E|)",
    breakdown: [
      "V is the set of vertices and E is the set of edges.",
      "|V| and |E| are their sizes, often written n and m.",
      "deg(v) is the number of edges touching v.",
      "The degree sum counts every edge once from each end.",
    ],
    interview:
      "Say what the vertices and edges are before choosing an algorithm: courses and prerequisites (topological sort), cells and their neighbors (grid BFS), places and weighted roads (Dijkstra). Give complexity in terms of V and E.",
    patterns: ["BFS", "DFS", "Topological Sort", "Dijkstra's Algorithm"],
    problems: ["course-order", "network-delay", "rotting-oranges"],
    check: {
      question:
        "An undirected graph has 10 vertices, and every vertex has degree 3. How many edges does it have?",
      answer: "15. The degrees add up to 30, and that sum counts each edge twice.",
    },
    monsterHunter: {
      title: "Graphs: Monster Migration Routes",
      example:
        "Each area of a map is a vertex and each path between areas is an edge. A monster in area 1 that can walk directly to areas 2, 3 and 5 is on a vertex of degree 3.",
    },
  },
  {
    slug: "graph-representation",
    category: "Graphs and Matrices",
    title: "Adjacency Lists and Matrices",
    idea: "An adjacency list stores each vertex's neighbors. An adjacency matrix stores a V × V grid that marks which pairs are connected. Lists suit sparse graphs; matrices suit dense graphs and quick edge checks.",
    example:
      "For the edges (1, 2), (2, 3), (3, 4) and (1, 4), the adjacency list is {1: [2, 4], 2: [1, 3], 3: [2, 4], 4: [3, 1]}. The matrix is 4 × 4 with a 1 wherever an edge exists, so asking whether 1 and 3 are connected is one lookup. They are not.",
    notation:
      "Adjacency list:   O(|V| + |E|) space, neighbors of v in O(deg(v))\nAdjacency matrix: O(|V|²) space, edge check in O(1)\nA[i][j] = 1 if (i, j) ∈ E, else 0\n(Aᵏ)[i][j] = number of walks of length k from i to j",
    breakdown: [
      "A is the adjacency matrix.",
      "Sparse means |E| is close to |V|; dense means |E| is close to |V|².",
      "The last line links graphs to matrix multiplication.",
    ],
    interview:
      "Interview input is usually an edge list; build a dict of lists with collections.defaultdict(list). A grid is a graph you never build: each cell's neighbors are computed when you visit it.",
    patterns: ["Graph Representation", "Union Find"],
    problems: ["count-components", "course-order"],
    check: {
      question:
        "An undirected graph has 10,000 vertices and 20,000 edges. Which representation uses less memory?",
      answer:
        "The adjacency list: about 10,000 lists holding 40,000 entries (each edge is stored from both ends), against 100,000,000 cells for the matrix.",
    },
    monsterHunter: {
      title: "Graph Representation: Mapping the Hunting Grounds",
      example:
        "A field guide that lists the neighboring areas of each area is an adjacency list. A big table with every area along both edges, marked where a path exists, is an adjacency matrix.",
    },
  },
  {
    slug: "trees",
    category: "Graphs and Matrices",
    title: "Trees and Their Height",
    idea: "A tree is a connected graph with no cycles, and a tree with n nodes has n - 1 edges. In a binary tree, the height decides the cost of most operations.",
    example:
      "A binary tree of height 3 holds at most 1 + 2 + 4 + 8 = 15 nodes. A balanced tree with 1,000,000 nodes has height about 20, but inserting sorted keys into a plain binary search tree builds a chain of height 999,999.",
    notation:
      "A tree with n nodes has n - 1 edges\nBinary tree of height h: at most 2^(h+1) - 1 nodes and at most 2^h leaves\nBalanced: h = O(log n).  Worst case: h = n - 1\nHeap in an array: children of i at 2i + 1 and 2i + 2, parent at ⌊(i - 1)/2⌋",
    breakdown: [
      "Height counts the edges on the longest path from the root to a leaf.",
      "The node limit is the geometric series from Summations and Series.",
      "The heap parent index uses a floor.",
    ],
    interview:
      "Tree operations cost O(h), so only say O(log n) when the tree is balanced. A heap keeps its height at ⌊lg n⌋, which gives O(log n) push and pop and O(n log k) for keeping the top k items.",
    patterns: ["Binary Search Tree", "Heap Implementation", "DFS (Binary Tree)"],
    problems: ["top-k-frequent", "prefix-count"],
    check: {
      question: "What is the smallest possible height of a binary tree with 100 nodes?",
      answer: "6. Height 5 holds at most 2⁶ - 1 = 63 nodes, while height 6 holds up to 127.",
    },
    monsterHunter: {
      title: "Trees: Weapon Upgrade Trees",
      example:
        "A weapon upgrade tree branches out from one starting weapon and never loops back. With 15 weapons in the tree, exactly 14 upgrade paths connect them.",
    },
  },
  {
    slug: "matrices",
    category: "Graphs and Matrices",
    title: "Vectors and Matrices",
    idea: "A vector is a list of numbers, such as a direction (dx, dy). A matrix is a grid of numbers. Multiplying matrices combines steps, so a matrix power can jump many steps of a linear recurrence at once.",
    example:
      "Grid problems move with direction vectors (0, 1), (1, 0), (0, -1) and (-1, 0); adding (1, 0) to the cell (2, 3) gives (3, 3). Fibonacci numbers come from powers of [[1, 1], [1, 0]], and repeated squaring finds the nth power in O(log n) multiplications.",
    notation:
      "u + v = (u₁ + v₁, u₂ + v₂)\nu · v = u₁v₁ + u₂v₂\n(AB)ᵢⱼ = ∑ₖ Aᵢₖ Bₖⱼ\n[[1, 1], [1, 0]]ⁿ = [[Fₙ₊₁, Fₙ], [Fₙ, Fₙ₋₁]]\nMultiplying two n × n matrices directly: Θ(n³)",
    breakdown: [
      "u · v is the dot product.",
      "(AB)ᵢⱼ multiplies row i of A by column j of B and adds the results.",
      "Fₙ is the nth Fibonacci number.",
      "Repeated squaring computes a power in O(log n) multiplications.",
    ],
    interview:
      "Direction vectors keep grid BFS and DFS short: loop over four (dr, dc) pairs instead of writing four branches. Rotating an n × n matrix 90 degrees clockwise is a transpose followed by reversing each row.",
    patterns: ["Grid Traversal", "Matrix Exponentiation", "Matrix Operations"],
    problems: ["count-islands", "rotting-oranges"],
    check: {
      question:
        "When an n × n matrix is rotated 90 degrees clockwise, where does the element at row r, column c go?",
      answer:
        "Row c, column n - 1 - r. A transpose moves it to row c, column r, and reversing each row moves it to column n - 1 - r.",
    },
    monsterHunter: {
      title: "Vectors: Monster Charge Paths",
      example:
        "A monster at (2, 3) charging east moves by the vector (1, 0) each step. After 4 steps it reaches (6, 3).",
    },
  },
];

export const findConcept = (slug: string | null) =>
  allConcepts.find((c) => c.slug === slug) ?? allConcepts[0];

export const conceptView = (concept: Concept, monsterHunter: boolean) =>
  monsterHunter
    ? {
        title: concept.monsterHunter.title,
        exampleHeading: "Monster Hunter example",
        example: concept.monsterHunter.example,
      }
    : { title: concept.title, exampleHeading: "Example", example: concept.example };

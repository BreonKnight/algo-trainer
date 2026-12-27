import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const suffixArrayPattern: AlgorithmPattern = {
  title: "Suffix Array",
  description:
    "A data structure that provides efficient string operations by storing all suffixes of a string in sorted order.",
  timeComplexity:
    "O(n log^2 n) to build the suffix array (a comparison sort in each of O(log n) doubling rounds); O(n) for the LCP array",
  spaceComplexity: "O(n)",
  pseudocode: `// Prefix doubling: after the round for k, rank orders suffixes by their first 2k characters
BUILD-SUFFIX-ARRAY(s)
    n ← length(s)
    sa ← [0, 1, ..., n - 1]
    rank[i] ← code(s[i]) for every i
    k ← 1
    while k < n
        // a suffix with no character at i + k gets the shorter key (rank[i]), which sorts first
        key(i) ← (rank[i], rank[i + k]) if i + k < n, else (rank[i])
        sort sa by key
        new_rank[sa[0]] ← 0
        for i ← 1 to n - 1
            if key(sa[i]) > key(sa[i - 1])
                new_rank[sa[i]] ← new_rank[sa[i - 1]] + 1
            else
                new_rank[sa[i]] ← new_rank[sa[i - 1]]
        rank ← new_rank
        if rank[sa[n - 1]] = n - 1
            break                       // every suffix has its own rank
        k ← 2k
    return sa

// Kasai: lcp[r] = longest common prefix of the suffixes at sa[r] and sa[r + 1]
BUILD-LCP-ARRAY(s, sa)
    n ← length(s)
    for r ← 0 to n - 1
        rank[sa[r]] ← r
    k ← 0
    for i ← 0 to n - 1                  // suffixes in text order
        if rank[i] = n - 1
            k ← 0
            continue                    // the last suffix in order has no next one
        j ← sa[rank[i] + 1]
        while i + k < n and j + k < n and s[i + k] = s[j + k]
            k ← k + 1
        lcp[rank[i]] ← k
        if k > 0
            k ← k - 1                   // the next suffix shares at least k - 1
    return lcp
`,
  example: `build_suffix_array("banana") -> [5, 3, 1, 0, 4, 2]

  initial rank = character codes of b a n a n a

  k = 1: sort by (rank[i], rank[i + 1])
    sa   = [5, 1, 3, 0, 2, 4]
    rank = [2, 1, 3, 1, 3, 0]     ("ana" and "anana" still tie, as do "nana" and "na")
  k = 2: sort by (rank[i], rank[i + 2])
    sa   = [5, 3, 1, 0, 4, 2]
    rank = [3, 2, 5, 1, 4, 0]     all different, so stop

  sa[r]  suffix
    5    a
    3    ana
    1    anana
    0    banana
    4    na
    2    nana

sa = build_suffix_array("banana")
build_lcp_array("banana", sa) -> [1, 3, 0, 0, 2, 0]
  lcp[1] = 3: "ana" and "anana" share "ana"; the last entry has no next suffix, so it is 0
`,
  implementation: `def build_suffix_array(s):
    n = len(s)
    # Initialize suffix array with indices
    sa = list(range(n))
    # Initialize rank array
    rank = [ord(s[i]) for i in range(n)]
    
    k = 1
    while k < n:
        # Sort suffixes based on first k characters
        sa.sort(key=lambda x: (rank[x], rank[x + k]) if x + k < n else (rank[x],))
        
        # Update rank array
        new_rank = [0] * n
        new_rank[sa[0]] = 0
        for i in range(1, n):
            # Compare current suffix with previous suffix
            curr = (rank[sa[i]], rank[sa[i] + k]) if sa[i] + k < n else (rank[sa[i]],)
            prev = (rank[sa[i-1]], rank[sa[i-1] + k]) if sa[i-1] + k < n else (rank[sa[i-1]],)
            new_rank[sa[i]] = new_rank[sa[i-1]] + (1 if curr > prev else 0)
        rank = new_rank
        
        # If all suffixes are unique, we're done
        if rank[sa[n-1]] == n-1:
            break
        k *= 2
    
    return sa

def build_lcp_array(s, sa):
    n = len(s)
    lcp = [0] * n
    rank = [0] * n
    
    # Build rank array
    for i in range(n):
        rank[sa[i]] = i
    
    k = 0
    for i in range(n):
        if rank[i] == n-1:
            k = 0
            continue
        j = sa[rank[i] + 1]
        while i + k < n and j + k < n and s[i + k] == s[j + k]:
            k += 1
        lcp[rank[i]] = k
        if k > 0:
            k -= 1
    
    return lcp`,
  category: "String",
  keySteps: [
    "Start with every suffix index and rank each suffix by its first character",
    "Sort the suffixes by the pair (rank[i], rank[i + k]); a suffix that ends first sorts earlier",
    "Give new ranks, increasing only when the pair changes",
    "Stop when all ranks are different, otherwise double k",
    "Build the LCP array with Kasai: walk suffixes in text order and reuse k - 1 matched characters",
  ],
  procedures: {
    "BUILD-SUFFIX-ARRAY": "build_suffix_array",
    "BUILD-LCP-ARRAY": "build_lcp_array",
  },
};

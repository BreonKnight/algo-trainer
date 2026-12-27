import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const digitDPPattern: AlgorithmPattern = {
  title: "Digit DP",
  description:
    "Digit DP counts numbers up to a limit by building them one digit at a time, so the work grows with the number of digits instead of with the limit. This page counts the integers from 0 to n whose decimal digits never have two 1s next to each other (0 is counted), with a memoized dp over the digit position, a tight flag that says whether the prefix still equals n's prefix, and the previous digit.",
  timeComplexity:
    "O(d * 2 * 10 * 10) = O(d): d digit positions, 2 values of tight, 10 values of prev, and up to 10 digit choices per state, where d is the number of digits in n",
  spaceComplexity:
    "O(d * 2 * 10) = O(d) memoized states, plus O(d) recursion depth, where d is the number of digits in n",
  pseudocode: `// Count the numbers 0..n whose decimal digits never have two 1s in a row
COUNT-WITHOUT-CONSECUTIVE-ONES(n)
    s ← decimal digits of n
    len ← length(s)
    return DP(0, true, 0)

// pos: index of the digit being chosen
// tight: the digits so far equal the prefix of s, so this digit is capped at s[pos]
// prev: the digit placed just before
DP(pos, tight, prev)                    // memoized on (pos, tight, prev)
    if pos = len
        return 1                        // one valid number has been built
    if tight
        limit ← s[pos]
    else
        limit ← 9
    total ← 0
    for d ← 0 to limit
        new_tight ← tight and d = limit
        if prev = 1 and d = 1
            continue                    // two 1s in a row is not allowed
        total ← total + DP(pos + 1, new_tight, d)
    return total
`,
  example: `count_numbers_without_consecutive_ones(25) -> 25
  Count the numbers from 0 to 25 whose decimal digits never have two 1s in a row.
  Brute force would check all 26 numbers; only 11 breaks the rule, so the answer is 25.
  Digit DP gets the same count by building numbers digit by digit, without listing them.

  State: (pos, tight, prev)
    pos   = which digit we are choosing
    tight = the digits so far equal n's prefix, so this digit can be at most n's digit
    prev  = the digit just placed (to forbid 1 after 1)

  dp(0, tight=True, prev=0): the first digit can be 0, 1 or 2 (n starts with 2)
    first digit 0: dp(1, False, 0) = 10   (00..09, the second digit is free)
    first digit 1: dp(1, False, 1) = 9    (10, 12..19, the second digit cannot be 1)
    first digit 2: dp(1, True, 2)  = 6    (20..25, still tight, so the second digit is 0..5)
  Total: 10 + 9 + 6 = 25

  Leading zeros make 7 look like 07; that is fine here because a 0 never breaks the rule.

count_numbers_without_consecutive_ones(120) -> 110
  The numbers 11, 110..119 are the 11 that break the rule out of 121.
`,
  implementation: `from functools import lru_cache


def count_numbers_without_consecutive_ones(n):
    s = str(n)
    n = len(s)
    
    @lru_cache(None)
    def dp(pos, tight, prev):
        if pos == n:
            return 1
        limit = int(s[pos]) if tight else 9
        total = 0
        for d in range(limit + 1):
            new_tight = tight and (d == limit)
            if prev == 1 and d == 1:
                continue
            total += dp(pos + 1, new_tight, d)
        return total
    
    return dp(0, True, 0)`,
  category: "Dynamic Programming",
  keySteps: [
    "Write n as a string of digits and choose them one position at a time, left to right",
    "Track three things: the position, whether the prefix still matches n (tight), and the previous digit",
    "While tight, the current digit can go up to n's digit at that position; otherwise up to 9",
    "Skip a 1 placed right after a 1, and count 1 when every position is filled",
    "Memoize on (pos, tight, prev) so each state is solved once",
  ],
  procedures: {
    "COUNT-WITHOUT-CONSECUTIVE-ONES": "count_numbers_without_consecutive_ones",
    DP: "dp",
  },
};

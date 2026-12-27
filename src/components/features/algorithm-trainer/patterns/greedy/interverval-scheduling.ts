import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const greedyIntervalSchedulingPattern: AlgorithmPattern = {
  title: "Weighted Interval Scheduling",
  description:
    "Activity Selection picks the most intervals that do not overlap, and the greedy rule (earliest end first) is optimal for that. Once each interval has a weight and the goal is the largest total weight, that greedy rule fails: one long, valuable interval can beat several short ones. Weighted interval scheduling sorts by end time and uses dynamic programming, where each interval is either skipped or taken together with the best answer among intervals that end before it starts.",
  timeComplexity: "O(n log n): sorting plus one binary search per interval",
  spaceComplexity: "O(n)",
  category: "Greedy",
  pseudocode: `// Weighted interval scheduling: choose intervals that do not overlap with the largest total weight.
// Intervals that only touch, such as (1, 3) and (3, 5), do not overlap.
WEIGHTED-INTERVAL-SCHEDULING(intervals)     // each interval is (start, end, weight)
    jobs ← intervals sorted by end
    n ← length(jobs)
    best[0] ← 0                             // best[i] = best total using only the first i jobs
    for i ← 1 to n
        (start, end, weight) ← jobs[i]
        p ← number of jobs among jobs[1..i-1] whose end ≤ start    // binary search on the ends
        best[i] ← max(best[i - 1],          // leave job i out
                      weight + best[p])     // take job i after the first p jobs

    // Walk back through the table to recover the chosen jobs
    chosen ← empty list
    i ← n
    while i > 0
        (start, end, weight) ← jobs[i]
        p ← number of jobs among jobs[1..i-1] whose end ≤ start
        if weight + best[p] ≥ best[i - 1]
            prepend jobs[i] to chosen
            i ← p
        else
            i ← i - 1
    return (best[n], chosen)
`,
  keySteps: [
    "Sort the intervals by end time",
    "For interval i, binary search the sorted ends for p, the number of earlier intervals that end by its start",
    "best[i] is the larger of best[i - 1] (skip it) and its weight plus best[p] (take it)",
    "Walk back from i = n: if taking interval i gives best[i], record it and jump to p, otherwise step to i - 1",
    "Return the best total and the chosen intervals in order of end time",
  ],
  procedures: {
    "WEIGHTED-INTERVAL-SCHEDULING": "weighted_interval_scheduling",
  },
  example: `intervals = [(1, 4, 5), (3, 5, 1), (0, 6, 8), (4, 7, 4), (5, 9, 6), (8, 10, 3)]
weighted_interval_scheduling(intervals) -> (12, [(1, 4, 5),(4, 7, 4),(8, 10, 3)])
  Sorted by end: (1,4,5) (3,5,1) (0,6,8) (4,7,4) (5,9,6) (8,10,3)
    i  interval   p  skip = best[i-1]  take = weight + best[p]  best[i]
    1  (1,4,5)    0        0               5 + 0 = 5              5
    2  (3,5,1)    0        5               1 + 0 = 1              5
    3  (0,6,8)    0        5               8 + 0 = 8              8
    4  (4,7,4)    1        8               4 + 5 = 9              9
    5  (5,9,6)    2        9               6 + 5 = 11             11
    6  (8,10,3)   4        11              3 + 9 = 12             12
  Walk back: i = 6 is taken (jump to 4), i = 4 is taken (jump to 1), i = 1 is taken (jump to 0)

weighted_interval_scheduling([(0, 10, 9), (0, 1, 1), (2, 3, 1)]) -> (9, [(0, 10, 9)])
  Greedy by earliest end would take the two short intervals for a total of 2.
  The table sees that the single long interval is worth 9.

weighted_interval_scheduling([]) -> (0, [])
`,
  implementation: `from bisect import bisect_right


def weighted_interval_scheduling(intervals):
    """Pick intervals that do not overlap with the largest total weight.

    intervals is a list of (start, end, weight). Intervals that only touch,
    such as (1, 3) and (3, 5), do not overlap. Returns (best_weight, chosen).
    """
    jobs = sorted(intervals, key=lambda job: job[1])
    ends = [end for _, end, _ in jobs]
    n = len(jobs)
    best = [0] * (n + 1)  # best[i] = best total using only the first i jobs

    for i, (start, end, weight) in enumerate(jobs, 1):
        # Jobs that end by this start time are the ones that can come before it
        compatible = bisect_right(ends, start, 0, i - 1)
        best[i] = max(best[i - 1], weight + best[compatible])

    # Walk back through the table to recover which jobs were taken
    chosen, i = [], n
    while i > 0:
        start, end, weight = jobs[i - 1]
        compatible = bisect_right(ends, start, 0, i - 1)
        if weight + best[compatible] >= best[i - 1]:
            chosen.append(jobs[i - 1])
            i = compatible
        else:
            i -= 1
    return best[n], chosen[::-1]


intervals = [(1, 4, 5), (3, 5, 1), (0, 6, 8), (4, 7, 4), (5, 9, 6), (8, 10, 3)]
print(weighted_interval_scheduling(intervals))  # (12, [(1, 4, 5), (4, 7, 4), (8, 10, 3)])`,
};

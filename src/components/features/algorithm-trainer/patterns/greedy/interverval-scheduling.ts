import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const greedyIntervalSchedulingPattern: AlgorithmPattern = {
  title: "Weighted Interval Scheduling",
  description:
    "Activity Selection picks the most intervals that do not overlap, and the greedy rule (earliest end first) is optimal for that. Once each interval has a weight and the goal is the largest total weight, that greedy rule fails: one long, valuable interval can beat several short ones. Weighted interval scheduling sorts by end time and uses dynamic programming, where each interval is either skipped or taken together with the best answer among intervals that end before it starts.",
  timeComplexity: "O(n log n): sorting plus one binary search per interval",
  spaceComplexity: "O(n)",
  category: "Greedy",
  pseudocode: `sort intervals by end time
best[0] = 0
for i = 1 .. n:
    p = number of intervals that end at or before interval i starts (binary search)
    best[i] = max(best[i - 1],           # skip interval i
                  weight[i] + best[p])   # take it
return best[n]`,
  example: `(start, end, weight): (1,4,5) (3,5,1) (0,6,8) (4,7,4) (5,9,6) (8,10,3)

Greedy by earliest end takes (1,4,5), (4,7,4), (8,10,3) here, but on
[(0, 10, 9), (0, 1, 1), (2, 3, 1)] it would take the two short intervals
for 2 instead of the long one for 9.

Sorted by end: (1,4,5) (3,5,1) (0,6,8) (4,7,4) (5,9,6) (8,10,3)
best: 0, 5, 5, 8, 9, 11, 12
For (5,9,6): intervals ending by 5 are (1,4,5) and (3,5,1), so take = 6 + best[2] = 11
For (8,10,3): intervals ending by 8 are the first four, so take = 3 + best[4] = 12

weighted_interval_scheduling(intervals) -> (12, [(1, 4, 5), (4, 7, 4), (8, 10, 3)])`,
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

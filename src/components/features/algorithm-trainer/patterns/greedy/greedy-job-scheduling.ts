import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const greedyJobSchedulingPattern: AlgorithmPattern = {
  title: "Greedy Job Scheduling",
  description:
    "A greedy algorithm that schedules jobs to minimize completion time or maximize profit, typically sorting jobs by duration or profit/time ratio.",
  timeComplexity: "O(n log n)",
  spaceComplexity: "O(n)",
  category: "Greedy Algorithms",
  pseudocode: `1. Sort jobs by profit/time ratio\n2. Initialize timeline\n3. For each job in sorted order:\n   a. Find earliest possible slot\n   b. If slot found:\n      - Schedule job in that slot\n4. Return schedule`,
  example: `Jobs as (deadline, profit), each taking one unit of time:
[(2, 100), (1, 19), (2, 27), (1, 25), (3, 15)]

Sorted by profit: (2, 100), (2, 27), (1, 25), (1, 19), (3, 15)

(2, 100): latest free slot at or before 2 is slot 2 -> take it
(2, 27):  slot 2 is taken, slot 1 is free -> take it
(1, 25):  slot 1 is taken, no earlier slot -> skip
(1, 19):  slot 1 is taken -> skip
(3, 15):  slot 3 is free -> take it

Schedule: slot 1 = (2, 27), slot 2 = (2, 100), slot 3 = (3, 15)
Total profit: 142
`,
  implementation: `def job_scheduling(jobs):
    """jobs is a list of (deadline, profit); every job takes one unit of time."""
    max_deadline = max((deadline for deadline, _ in jobs), default=0)
    slots = [None] * (max_deadline + 1)
    total_profit = 0

    # Take the most profitable jobs first
    for deadline, profit in sorted(jobs, key=lambda job: job[1], reverse=True):
        # Put each job in the latest free slot at or before its deadline
        for t in range(deadline, 0, -1):
            if slots[t] is None:
                slots[t] = (deadline, profit)
                total_profit += profit
                break

    return total_profit, [job for job in slots[1:] if job is not None]`,
};

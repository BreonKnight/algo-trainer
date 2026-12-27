import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const greedyJobSchedulingPattern: AlgorithmPattern = {
  title: "Greedy Job Scheduling",
  description:
    "A greedy algorithm for job sequencing with deadlines: every job takes one unit of time, and the goal is the most profit from jobs finished by their deadlines. It takes jobs from highest profit down and puts each in the latest free slot at or before its deadline, skipping jobs with no free slot. It returns the total profit and the scheduled jobs in slot order.",
  timeComplexity: "O(n log n + n * d), where d is the largest deadline",
  spaceComplexity: "O(n)",
  category: "Greedy Algorithms",
  pseudocode: `// jobs is a list of (deadline, profit); every job takes one unit of time
JOB-SCHEDULING(jobs)
    max_deadline ← largest deadline in jobs, or 0 if there are no jobs
    slots[1..max_deadline] ← NIL
    total_profit ← 0
    sort jobs by profit in descending order
    for each (deadline, profit) in jobs
        for t ← deadline downto 1       // latest free slot at or before the deadline
            if slots[t] = NIL
                slots[t] ← (deadline, profit)
                total_profit ← total_profit + profit
                break
        // a job with no free slot is dropped
    return (total_profit, the filled slots in time order)
`,
  keySteps: [
    "Make one empty time slot for each unit of time up to the largest deadline",
    "Sort the jobs from the highest profit to the lowest",
    "Place each job in the latest free slot at or before its deadline",
    "Drop a job when every slot up to its deadline is taken",
    "Return the total profit and the scheduled jobs in slot order",
  ],
  procedures: {
    "JOB-SCHEDULING": "job_scheduling",
  },
  example: `job_scheduling([(2, 100), (1, 19), (2, 27), (1, 25), (3, 15)]) -> (142, [(2,27),(2,100),(3,15)])
  Jobs are (deadline, profit), each taking one unit of time.
  Sorted by profit: (2, 100), (2, 27), (1, 25), (1, 19), (3, 15)
    (2, 100): latest free slot at or before 2 is slot 2, take it
    (2, 27):  slot 2 is taken, slot 1 is free, take it
    (1, 25):  slot 1 is taken, no earlier slot, skip
    (1, 19):  slot 1 is taken, skip
    (3, 15):  slot 3 is free, take it
  Schedule: slot 1 = (2, 27), slot 2 = (2, 100), slot 3 = (3, 15)
  Total profit: 100 + 27 + 15 = 142

job_scheduling([]) -> (0, [])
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

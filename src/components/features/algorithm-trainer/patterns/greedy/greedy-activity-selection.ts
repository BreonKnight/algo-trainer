import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const greedyActivitySelectionPattern: AlgorithmPattern = {
  title: "Greedy Activity Selection",
  description:
    "A greedy algorithm that selects the maximum number of activities that do not overlap that can be performed by a single person.",
  timeComplexity: "O(n log n) for sorting, O(n) after sorting",
  spaceComplexity: "O(n) for storing result",
  category: "Greedy Algorithms",
  pseudocode: `// activities is a list of (start, finish) pairs
ACTIVITY-SELECTION(activities)
    if activities is empty
        return []
    activities ← activities sorted by finish time   // a copy; the input is unchanged
    selected ← [activities[0]]          // the first to finish is always safe to take
    last_finish ← activities[0].finish
    for i ← 1 to length(activities) - 1
        if activities[i].start ≥ last_finish
            append activities[i] to selected
            last_finish ← activities[i].finish
    return selected
`,
  keySteps: [
    "Return an empty list for no activities; otherwise sort a copy of the activities by finish time",
    "Take the first activity, since it finishes earliest, and record its finish time",
    "Scan the rest in order and take each one that starts at or after the last finish time",
    "Update the last finish time whenever an activity is taken",
  ],
  procedures: {
    "ACTIVITY-SELECTION": "activity_selection",
  },
  example: `activity_selection([(1, 4), (3, 5), (0, 6), (5, 7), (3, 8), (5, 9), (6, 10), (8, 11)]) -> [(1,4),(5,7),(8,11)]
  Already sorted by finish time. Take (1, 4); last finish = 4
    (3, 5):  3 < 4, skip
    (0, 6):  0 < 4, skip
    (5, 7):  5 >= 4, take it; last finish = 7
    (3, 8):  3 < 7, skip
    (5, 9):  5 < 7, skip
    (6, 10): 6 < 7, skip
    (8, 11): 8 >= 7, take it; last finish = 11
  Result: 3 activities

activity_selection([(5, 9), (1, 2), (3, 4)]) -> [(1,2),(3,4),(5,9)]
  Sorting by finish time puts (1, 2) first; the other two follow without overlap.
`,
  implementation: `def activity_selection(activities):
    if not activities:
        return []
    # Sort a copy by finish time, so the caller's list is left as it was
    activities = sorted(activities, key=lambda x: x[1])
    
    selected = [activities[0]]
    last_finish = activities[0][1]
    
    for i in range(1, len(activities)):
        if activities[i][0] >= last_finish:
            selected.append(activities[i])
            last_finish = activities[i][1]
    
    return selected`,
};

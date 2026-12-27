import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const greedyPattern: AlgorithmPattern = {
  title: "Greedy Algorithm",
  description:
    "A greedy algorithm makes the choice that looks best right now and never revisits it, which gives the optimal answer only for problems where a local choice can be proven safe. This page solves activity selection: sort by end time and keep each activity that starts no earlier than the last kept one ends.",
  timeComplexity: "O(n log n) for the sort; the scan after it is O(n)",
  spaceComplexity: "O(n) for the sorted copy and the selected list",
  pseudocode: `// Pick the largest set of activities that do not overlap.
// Greedy choice: always take the compatible activity that ends first.
ACTIVITY-SELECTION(activities)
    sort activities by end time
    selected ← empty list
    last_end_time ← -∞                  // before every activity, so negative times work
    for each (start, end) in activities
        if start ≥ last_end_time        // does not overlap the last one taken
            append (start, end) to selected
            last_end_time ← end
    return selected
`,
  keySteps: [
    "Sort the activities by end time",
    "Start with no selection and the last end time at minus infinity",
    "Take an activity when it starts at or after the last end time, then move the last end time to its end",
    "Skip every activity that overlaps the last one taken",
    "Ending first leaves the most room for the rest, which is why this greedy choice is optimal",
  ],
  procedures: {
    "ACTIVITY-SELECTION": "activity_selection",
  },
  example: `activity_selection([(1, 4), (3, 5), (0, 6), (5, 7), (3, 8), (5, 9)]) -> [(1,4),(5,7)]
  Pick the most activities that do not overlap.
  Greedy choice: always take the activity that ends first. It leaves the most
  time for everything else, so it is never worse than any other choice.

  Sorted by end time: (1,4) (3,5) (0,6) (5,7) (3,8) (5,9)
    (1, 4): starts at 1 >= 0, take it, last end = 4
    (3, 5): starts at 3 < 4, skip
    (0, 6): starts at 0 < 4, skip
    (5, 7): starts at 5 >= 4, take it, last end = 7
    (3, 8): starts at 3 < 7, skip
    (5, 9): starts at 5 < 7, skip

activity_selection([(0, 2), (2, 4), (1, 3)]) -> [(0,2),(2,4)]
  (2, 4) starts exactly when (0, 2) ends, which counts as no overlap.
activity_selection([]) -> []

  Greedy fails when the locally best choice can block a better total: for
  0/1 knapsack (no fractions), taking the best value per weight first can
  miss the best combination. That is why a greedy rule needs a proof.
`,
  implementation: `def activity_selection(activities):
    # Sort activities by end time
    sorted_activities = sorted(activities, key=lambda x: x[1])
    
    selected = []
    # Start before every interval, so intervals with negative times still count
    last_end_time = float('-inf')
    
    for start, end in sorted_activities:
        if start >= last_end_time:
            selected.append((start, end))
            last_end_time = end
    
    return selected

# Example usage
activities = [(1, 4), (3, 5), (0, 6), (5, 7), (3, 8), (5, 9)]
result = activity_selection(activities)
print(f"Selected activities: {result}")
`,
  category: "Greedy",
};

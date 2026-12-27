import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const greedyFractionalKnapsackPattern: AlgorithmPattern = {
  category: "Greedy Algorithms",
  title: "Greedy Fractional Knapsack",
  description:
    "A greedy approach to the knapsack problem where items can be broken into smaller pieces, always choosing the item with the highest value per unit weight.",
  timeComplexity: "O(n log n)",
  spaceComplexity: "O(n) for the list of ratios, where n is the number of items",
  pseudocode: `FRACTIONAL-KNAPSACK(values, weights, capacity)
    items ← list of (values[i] / weights[i], values[i], weights[i]) for each i
                                            // an item of weight 0 gets ratio ∞: it is free to take
    sort items in descending order          // best value per unit of weight first
    total_value ← 0
    remaining ← capacity
    for each (ratio, value, weight) in items
        if remaining ≥ weight
            total_value ← total_value + value       // the whole item fits
            remaining ← remaining - weight
        else
            total_value ← total_value + ratio · remaining   // take the part that fits
            break
    return total_value
`,
  keySteps: [
    "Compute the value per unit of weight for every item, using infinity for an item that weighs nothing",
    "Sort the items from the highest ratio to the lowest",
    "Take whole items while they fit, subtracting each weight from the remaining capacity",
    "When an item does not fit, take the fraction that fills the remaining capacity and stop",
    "Return the total value",
  ],
  procedures: {
    "FRACTIONAL-KNAPSACK": "fractional_knapsack",
  },
  example: `fractional_knapsack([60, 100, 120], [10, 20, 30], 50) -> 240.0
  value per weight: 60/10 = 6, 100/20 = 5, 120/30 = 4
  Take the best ratio first:
    item 1: all 10 fits, value 60, room left 40
    item 2: all 20 fits, value 100, room left 20
    item 3: only 20 of 30 fits, take 2/3 of it: value 4 * 20 = 80
  Result: 60 + 100 + 80 = 240.0

  This greedy is optimal only because items can be split. With whole items only
  (0/1 knapsack), items 2 and 3 give 220 while greedy's items 1 and 2 give 160.

fractional_knapsack([60, 100], [10, 20], 100) -> 160
  Everything fits, so no fraction is taken and the total stays an integer.
`,
  implementation: `def fractional_knapsack(values, weights, capacity):
    # Calculate value/weight ratios
    # An item that weighs nothing is free to take, so it goes first
    ratios = [(v / w if w else float('inf'), v, w) for v, w in zip(values, weights)]
    ratios.sort(reverse=True)
    
    total_value = 0
    remaining = capacity
    
    for ratio, value, weight in ratios:
        if remaining >= weight:
            # Take whole item
            total_value += value
            remaining -= weight
        else:
            # Take fraction
            total_value += ratio * remaining
            break
    
    return total_value`,
};

import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const bitwiseDPPattern: AlgorithmPattern = {
  title: "Bitwise DP",
  description:
    "A dynamic programming technique that uses bitwise operations to represent and manipulate states. It's particularly useful for problems involving subsets, permutations, or state compression where each state can be represented as a combination of binary flags.",
  timeComplexity: "O(n^2 * 2^n) where n is the number of cities",
  spaceComplexity: "O(n * 2^n) for the table of (mask, city) states",
  pseudocode: `// Traveling salesman: shortest tour that starts at city 0, visits every city once and returns
// dp[mask][pos] = cheapest way to visit exactly the cities in mask, starting at 0 and ending at pos
TSP-BITWISE-DP(n, cost)
    if n = 1
        return 0
    for mask ← 0 to 2^n - 1
        for pos ← 0 to n - 1
            dp[mask][pos] ← ∞
    dp[1][0] ← 0                        // only city 0 visited, standing at city 0
    for mask ← 0 to 2^n - 1
        for pos ← 0 to n - 1
            if bit pos of mask is 0
                continue                // pos must already be visited
            for next ← 0 to n - 1
                if bit next of mask is 1
                    continue            // next is already visited
                new_mask ← mask OR (1 << next)
                dp[new_mask][next] ← min(dp[new_mask][next], dp[mask][pos] + cost[pos][next])
    full ← 2^n - 1
    min_cost ← ∞
    for pos ← 1 to n - 1                // close the tour back to city 0
        min_cost ← min(min_cost, dp[full][pos] + cost[pos][0])
    return min_cost
`,
  example: `cost = [[0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]]
tsp_bitwise_dp(4, cost) -> 80
  Masks are written with city 3 on the left and city 0 on the right.
  Start: dp[0001][0] = 0
  One optimal chain of states:
    dp[0101][2] = 15    (0 -> 2)
    dp[1101][3] = 45    (0 -> 2 -> 3)
    dp[1111][1] = 70    (0 -> 2 -> 3 -> 1)
  Full mask 1111, ending at city 1, 2, 3: dp = 70, 65, 75
  Adding the trip home: 70 + 10 = 80, 65 + 15 = 80, 75 + 20 = 95
  Shortest tour: 80, for example 0 -> 2 -> 3 -> 1 -> 0

tsp_bitwise_dp(2, [[0, 3], [4, 0]]) -> 7
  Go 0 -> 1 (3) and come back 1 -> 0 (4).
tsp_bitwise_dp(1, [[0]]) -> 0
`,
  implementation: `def tsp_bitwise_dp(n: int, cost: list[list[int]]) -> int:
    if n == 1:
        return 0

    # Initialize DP table with infinity
    dp = [[float('inf')] * n for _ in range(1 << n)]
    
    # Base case: starting from city 0
    dp[1][0] = 0
    
    # Try all possible masks
    for mask in range(1 << n):
        # Try all possible positions
        for pos in range(n):
            # Skip if current position is not in the mask
            if not (mask & (1 << pos)):
                continue
            
            # Try all possible next cities
            for next_city in range(n):
                # Skip if next city is already visited
                if mask & (1 << next_city):
                    continue
                
                new_mask = mask | (1 << next_city)
                dp[new_mask][next_city] = min(
                    dp[new_mask][next_city],
                    dp[mask][pos] + cost[pos][next_city]
                )
    
    # Find minimum cost to visit all cities and return to start
    final_mask = (1 << n) - 1
    min_cost = float('inf')
    
    for pos in range(1, n):
        min_cost = min(min_cost, dp[final_mask][pos] + cost[pos][0])
    
    return min_cost`,
  category: "Dynamic Programming",
  keySteps: [
    "Return 0 when there is only one city",
    "Let dp[mask][pos] be the cheapest path from city 0 that visits the cities in mask and ends at pos; set dp[1][0] = 0",
    "For every mask and every visited pos, extend the path to each unvisited city and keep the cheaper cost",
    "When the mask is full, add the edge from the last city back to city 0",
    "Return the smallest closed tour over all last cities",
  ],
  procedures: {
    "TSP-BITWISE-DP": "tsp_bitwise_dp",
  },
  tips: [
    "Use bitwise operations (AND, OR, XOR, NOT) for efficient state manipulation",
    "Consider using bitwise shifts (<<, >>) for power of 2 operations",
    "Be careful with bitwise operations precedence",
    "Use bitwise operations to check if a state is valid",
    "Consider using bitwise operations for subset generation",
  ],
  relatedPatterns: [
    "Dynamic Programming",
    "State Compression DP",
    "Traveling Salesman Problem",
    "Hamiltonian Path",
  ],
};

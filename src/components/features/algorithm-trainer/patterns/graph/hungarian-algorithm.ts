import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/pattern-types";

export const hungarianAlgorithmPattern: AlgorithmPattern = {
  title: "Hungarian Algorithm",
  description:
    "An algorithm for solving the assignment problem in polynomial time. It finds the minimum cost matching in a bipartite graph where each edge has a non-negative cost.",
  timeComplexity: "O(n³)",
  spaceComplexity: "O(n²)",
  category: "Graph",
  pseudocode: `
1. Subtract the smallest element in each row from all elements in that row
2. Subtract the smallest element in each column from all elements in that column
3. Cover all zeros with minimum number of lines
4. If number of lines equals n, we have optimal assignment
5. Else:
   a. Find smallest uncovered element
   b. Subtract it from all uncovered elements
   c. Add it to all elements covered by two lines
   d. Go back to step 3
  `,
  example: `Input cost matrix:
[
  [250, 400, 350],
  [400, 600, 350],
  [200, 400, 250]
]

Step 1: Subtract row minimums
[
  [0, 150, 100],
  [50, 250, 0],
  [0, 200, 50]
]

Step 2: Subtract column minimums
[
  [0, 0, 100],
  [50, 100, 0],
  [0, 50, 50]
]

Step 3: Cover zeros with minimum lines
The zeros at (0,0), (0,1), (1,2) and (2,0) need 3 lines, which equals n = 3,
so an assignment of zeros already exists and no adjustment is needed.

Final assignment (one zero in every row and column):
Worker 1 -> Job 2 (400)
Worker 2 -> Job 3 (350)
Worker 3 -> Job 1 (200)
Total cost: 950

hungarian_algorithm(cost_matrix) returns [1, 2, 0]`,
  implementation: `def hungarian_algorithm(cost_matrix):
    """Assign each worker (row) to one job (column) at the lowest total cost.

    Returns assignment, where assignment[i] is the column given to row i.
    This is the O(n^3) version that keeps a potential for every row (u)
    and column (v), so reduced costs cost[i][j] - u[i] - v[j] never go
    below zero; the zero reduced cost cells are where rows can be matched.
    """
    n = len(cost_matrix)
    INF = float("inf")
    u = [0] * (n + 1)
    v = [0] * (n + 1)
    match = [0] * (n + 1)  # match[j] is the row given column j (1 based, 0 = none)
    way = [0] * (n + 1)

    for i in range(1, n + 1):
        # Add row i, then grow alternating paths until a free column is found
        match[0] = i
        j0 = 0
        min_to = [INF] * (n + 1)
        used = [False] * (n + 1)
        while True:
            used[j0] = True
            i0 = match[j0]
            delta, j1 = INF, 0
            for j in range(1, n + 1):
                if not used[j]:
                    reduced = cost_matrix[i0 - 1][j - 1] - u[i0] - v[j]
                    if reduced < min_to[j]:
                        min_to[j], way[j] = reduced, j0
                    if min_to[j] < delta:
                        delta, j1 = min_to[j], j
            # Shift the potentials so at least one new zero appears
            for j in range(n + 1):
                if used[j]:
                    u[match[j]] += delta
                    v[j] -= delta
                else:
                    min_to[j] -= delta
            j0 = j1
            if match[j0] == 0:
                break
        # Flip the alternating path so row i gets matched
        while j0:
            j1 = way[j0]
            match[j0] = match[j1]
            j0 = j1

    assignment = [0] * n
    for j in range(1, n + 1):
        assignment[match[j] - 1] = j - 1
    return assignment


# Example usage
cost_matrix = [
    [250, 400, 350],
    [400, 600, 350],
    [200, 400, 250]
]
assignment = hungarian_algorithm(cost_matrix)
print("Assignment:", assignment)  # [1, 2, 0]
print("Total cost:", sum(cost_matrix[i][j] for i, j in enumerate(assignment)))  # 950
`,
  keySteps: [
    "Subtract row minimums from each row",
    "Subtract column minimums from each column",
    "Cover all zeros with minimum number of lines",
    "Adjust matrix if number of lines is less than n",
    "Find optimal assignment from final matrix",
  ],
  testData: [
    {
      input: [250, 400, 350, 400, 600, 350, 200, 400, 250],
      expected: [2, 0, 1],
      description: "Basic 3x3 cost matrix",
    },
    {
      input: [10, 19, 8, 15, 10, 18, 7, 17, 13, 16, 9, 14, 12, 19, 8, 18],
      expected: [2, 1, 0, 3],
      description: "4x4 cost matrix",
    },
    {
      input: [1, 1, 1, 1],
      expected: [0, 1],
      description: "All equal costs",
    },
  ],
  explanation: `
The Hungarian Algorithm is a combinatorial optimization algorithm that solves the assignment problem in polynomial time. It works by transforming the cost matrix through a series of operations to find the optimal assignment.

Key Concepts:
1. Cost Matrix Transformation:
   - Subtract row minimums to create at least one zero in each row
   - Subtract column minimums to create at least one zero in each column
   - These operations preserve the optimal assignment

2. Zero Covering:
   - Cover all zeros with minimum number of lines (rows or columns)
   - If number of lines equals matrix size, optimal assignment exists
   - Otherwise, adjust matrix and repeat

3. Matrix Adjustment:
   - Find minimum uncovered element
   - Subtract it from all uncovered elements
   - Add it to elements covered by two lines
   - This creates new zeros while preserving optimality

4. Assignment:
   - Once optimal matrix is found, assign workers to jobs
   - Each assignment corresponds to a zero in the final matrix
   - Total cost is minimized

Time Complexity: O(n³)
- Each iteration takes O(n²) time
- Number of iterations is O(n)
- Overall complexity is O(n³)

Space Complexity: O(n²)
- Need to store the cost matrix
- Additional O(n) space for lines and assignments

Advantages:
- Guaranteed to find optimal solution
- Polynomial time complexity
- Works for any cost matrix with non-negative entries

Limitations:
- Requires square matrix
- All costs must be non-negative
- Not suitable for very large matrices due to cubic time complexity

Use Cases:
- Job assignment problems
- Resource allocation
- Matching problems in bipartite graphs
- Any problem that can be modeled as an assignment problem
  `,
};

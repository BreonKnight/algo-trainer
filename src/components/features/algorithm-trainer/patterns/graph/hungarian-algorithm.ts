import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/pattern-types";

export const hungarianAlgorithmPattern: AlgorithmPattern = {
  title: "Hungarian Algorithm",
  description:
    "Solves the assignment problem in O(n^3): given an n by n cost matrix, it gives each row (worker) a different column (job) so the total cost is as small as possible. It returns a list where assignment[i] is the column given to row i. Costs may be negative, but the matrix must be square.",
  timeComplexity: "O(n³)",
  spaceComplexity: "O(n²)",
  category: "Graph",
  pseudocode: `// Rows are workers, columns are jobs; C is n × n.
// Potentials u[i] (rows) and v[j] (columns) keep every reduced cost
// C[i][j] - u[i] - v[j] ≥ 0; matched cells have reduced cost 0.
// Indices run 1 to n; column 0 is a virtual start for the new row.
HUNGARIAN(C)
    u[0‥n] ← 0
    v[0‥n] ← 0
    match[0‥n] ← 0                  // match[j] = row holding column j, 0 = free
    for i ← 1 to n                  // add row i to the matching
        match[0] ← i
        j0 ← 0
        minTo[0‥n] ← ∞              // cheapest reduced cost found to each column
        used[0‥n] ← FALSE
        repeat
            used[j0] ← TRUE
            i0 ← match[j0]
            delta ← ∞
            for j ← 1 to n
                if not used[j]
                    reduced ← C[i0][j] - u[i0] - v[j]
                    if reduced < minTo[j]
                        minTo[j] ← reduced
                        way[j] ← j0     // column we came from
                    if minTo[j] < delta
                        delta ← minTo[j]
                        j1 ← j
            for j ← 0 to n          // shift potentials so column j1 gets a zero
                if used[j]
                    u[match[j]] ← u[match[j]] + delta
                    v[j] ← v[j] - delta
                else
                    minTo[j] ← minTo[j] - delta
            j0 ← j1
        until match[j0] = 0         // reached a free column
        repeat                      // flip the alternating path back to column 0
            j1 ← way[j0]
            match[j0] ← match[j1]
            j0 ← j1
        until j0 = 0
    for j ← 1 to n
        assignment[match[j] - 1] ← j - 1    // back to 0 based rows and columns
    return assignment
`,
  example: `cost = [[250, 400, 350], [400, 600, 350], [200, 400, 250]]
                job 0   job 1   job 2
    worker 0     250     400     350
    worker 1     400     600     350
    worker 2     200     400     250

  Add worker 0: its cheapest job is job 0 (250) and it is free.
    worker 0 takes job 0; u = [250, 0, 0]
  Add worker 1: its cheapest job is job 2 (350) and it is free.
    worker 1 takes job 2; u = [250, 350, 0]
  Add worker 2: its cheapest job is job 0 (200), but worker 0 holds it.
    The search grows through worker 0 and the potentials shift three times:
    delta 200 reaches job 0 (held by worker 0)
    delta 50 reaches job 2 (held by worker 1)
    delta 100 reaches job 1, reached from worker 0, and job 1 is free
    Flip the path: worker 2 takes job 0 and worker 0 moves to job 1.
  Final potentials: u = [400, 450, 350], v = [-150, 0, -100]
  Every matched cell has reduced cost 0, e.g. worker 2, job 0: 200 - 350 + 150 = 0.
  The potentials add up to 400 + 450 + 350 - 150 + 0 - 100 = 950, the optimal cost.

hungarian_algorithm(cost) -> [1, 2, 0]
  Worker 0 gets job 1 (400), worker 1 gets job 2 (350), worker 2 gets job 0 (200)
  Total cost: 400 + 350 + 200 = 950
`,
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
    "Keep a potential for every row and column so that reduced costs C[i][j] - u[i] - v[j] are never negative",
    "Add rows one at a time, starting a search from the new row",
    "Repeatedly take the not yet used column with the smallest reduced cost, shifting the potentials by that amount so it becomes a zero",
    "If that column is taken, continue the search from the row that holds it; stop at a free column",
    "Flip the alternating path so the new row is matched, then read off the column for each row",
  ],
  procedures: {
    HUNGARIAN: "hungarian_algorithm",
  },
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

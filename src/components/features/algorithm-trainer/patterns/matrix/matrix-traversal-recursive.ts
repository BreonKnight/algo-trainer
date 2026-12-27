import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/pattern-types";

export const matrixTraversalRecursivePattern: AlgorithmPattern = {
  title: "Matrix Traversal Recursive",
  description:
    "A recursive approach to traverse a matrix, which breaks down the traversal into smaller subproblems.",
  timeComplexity: "O(m*n)",
  spaceComplexity: "O(m*n) for recursion stack",
  category: "Matrix",
  difficulty: "Easy",
  pseudocode: `// Depth first walk from (row, col): print the cell, then try up, down, left, right
TRAVERSE-MATRIX(A, row, col, visited)
    if row or col is outside A
        return
    if visited[row][col]
        return
    print A[row][col]
    visited[row][col] ← TRUE
    TRAVERSE-MATRIX(A, row - 1, col, visited)      // up
    TRAVERSE-MATRIX(A, row + 1, col, visited)      // down
    TRAVERSE-MATRIX(A, row, col - 1, visited)      // left
    TRAVERSE-MATRIX(A, row, col + 1, visited)      // right

// Caller: visited starts all FALSE, then call TRAVERSE-MATRIX(A, 0, 0, visited)
`,
  keySteps: [
    "Start with a visited grid that is all False and call the function on (0, 0)",
    "Return when the cell is outside the grid or already visited",
    "Print the cell's value and mark it visited",
    "Recurse up, down, left, then right, going as deep as possible before backing up",
  ],
  procedures: {
    "TRAVERSE-MATRIX": "traverse_matrix",
  },
  example: `grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
visited = [[False] * 3 for _ in range(3)]
  traverse_matrix prints each value; to check them, collect the printed values in a list
seen = []
print = lambda value, end="\\n": seen.append(value)
traverse_matrix(grid, 0, 0, visited)

  It visits a cell, then tries up, down, left and right in that order,
  going as deep as it can before backing up:
  (0,0) 1 -> down to (1,0) 4 -> down to (2,0) 7
  (2,0): up is visited, down and left are off the grid -> right to (2,1) 8
  (2,1): up to (1,1) 5 -> up to (0,1) 2
  (0,1): up is off the grid, down and left are visited -> right to (0,2) 3
  (0,2): down to (1,2) 6 -> down to (2,2) 9
  every cell is visited, and the calls unwind
list(seen) -> [1, 4, 7, 8, 5, 2, 3, 6, 9]
  Printed output: 1 4 7 8 5 2 3 6 9
`,
  implementation: `def traverse_matrix(matrix, row, col, visited):
    rows = len(matrix)
    cols = len(matrix[0]) if rows else 0
    
    # Base cases
    if row < 0 or row >= rows or col < 0 or col >= cols:
        return
    if visited[row][col]:
        return
    
    # Process current cell
    print(matrix[row][col], end=" ")
    visited[row][col] = True
    
    # Recursively traverse in all four directions
    traverse_matrix(matrix, row - 1, col, visited)  # Up
    traverse_matrix(matrix, row + 1, col, visited)  # Down
    traverse_matrix(matrix, row, col - 1, visited)  # Left
    traverse_matrix(matrix, row, col + 1, visited)  # Right

# Example usage
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

# Initialize visited matrix
visited = [[False for _ in range(len(matrix[0]))] for _ in range(len(matrix))]

print("Recursive Traversal:")
traverse_matrix(matrix, 0, 0, visited)`,
};

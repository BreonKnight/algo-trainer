import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/pattern-types";

export const matrixSpiralRecursivePattern: AlgorithmPattern = {
  title: "Matrix Spiral Recursive",
  description:
    "A recursive approach to traverse a matrix in a spiral pattern, starting from the outer layer and moving inward.",
  timeComplexity:
    "O(m*n): every ring appends to the same result list, so each cell is visited and appended once",
  spaceComplexity:
    "O(m*n) for the result list, plus O(min(m, n)) recursion depth, for a matrix with m rows and n columns",
  category: "Matrix",
  difficulty: "Medium",
  pseudocode: `// Append the elements of the rectangle rows top‥bottom, columns left‥right to result in spiral order
SPIRAL-TRAVERSAL(A, top, bottom, left, right, result)
    if result is NIL
        result ← []                     // only the outermost call creates the list
    if top > bottom or left > right
        return result                   // empty rectangle
    for j ← left to right               // top row, left to right
        append A[top][j] to result
    for i ← top + 1 to bottom           // right column, downward
        append A[i][right] to result
    if top < bottom                     // bottom row, right to left
        for j ← right - 1 downto left
            append A[bottom][j] to result
    if left < right                     // left column, upward
        for i ← bottom - 1 downto top + 1
            append A[i][left] to result
    // peel off the outer ring and recurse on what is inside
    return SPIRAL-TRAVERSAL(A, top + 1, bottom - 1, left + 1, right - 1, result)
`,
  keySteps: [
    "Create the result list in the outermost call only, and return it when the rectangle has no rows or no columns left",
    "Read the top row left to right, then the right column downward",
    "Read the bottom row right to left only if it is a different row from the top",
    "Read the left column upward only if it is a different column from the right",
    "Recurse on the inner rectangle with the same result list, so no level copies another's output",
  ],
  procedures: {
    "SPIRAL-TRAVERSAL": "spiral_traversal",
  },
  example: `grid = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]]
  [ 1,  2,  3,  4]
  [ 5,  6,  7,  8]
  [ 9, 10, 11, 12]
  [13, 14, 15, 16]
  outer ring (rows 0..3, columns 0..3):
    top 1 2 3 4, right 8 12 16, bottom 15 14 13, left 9 5
  inner ring (rows 1..2, columns 1..2):
    top 6 7, right 11, bottom 10, left column has nothing between the top and bottom rows
  next call has rows 2..1, which is empty, so it returns the list as it is
spiral_traversal(grid, 0, 1, 0, 1) -> [1, 2, 6, 5]
spiral_traversal(grid, 0, 3, 0, 3) -> [1, 2, 3, 4, 8, 12, 16, 15, 14, 13, 9, 5, 6, 7, 11, 10]
spiral_traversal([[1, 2, 3], [4, 5, 6]], 0, 1, 0, 2) -> [1, 2, 3, 6, 5, 4]
`,
  implementation: `def spiral_traversal(matrix, start_row, end_row, start_col, end_col, result=None):
    # Every ring appends to the same list, so nothing is copied between levels
    if result is None:
        result = []
    if start_row > end_row or start_col > end_col:
        return result
    
    # Traverse top row
    for j in range(start_col, end_col + 1):
        result.append(matrix[start_row][j])
    
    # Traverse right column
    for i in range(start_row + 1, end_row + 1):
        result.append(matrix[i][end_col])
    
    # Traverse bottom row if exists
    if start_row < end_row:
        for j in range(end_col - 1, start_col - 1, -1):
            result.append(matrix[end_row][j])
    
    # Traverse left column if exists
    if start_col < end_col:
        for i in range(end_row - 1, start_row, -1):
            result.append(matrix[i][start_col])
    
    # Recursively process inner spiral
    return spiral_traversal(matrix, start_row + 1, end_row - 1, start_col + 1, end_col - 1, result)

# Example usage
matrix = [
    [1,  2,  3,  4],
    [5,  6,  7,  8],
    [9,  10, 11, 12],
    [13, 14, 15, 16]
]

result = spiral_traversal(matrix, 0, len(matrix) - 1, 0, len(matrix[0]) - 1)
print("Spiral Traversal:", result)`,
};

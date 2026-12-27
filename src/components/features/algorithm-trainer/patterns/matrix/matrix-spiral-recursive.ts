import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/pattern-types";

export const matrixSpiralRecursivePattern: AlgorithmPattern = {
  title: "Matrix Spiral Recursive",
  description:
    "A recursive approach to traverse a matrix in a spiral pattern, starting from the outer layer and moving inward.",
  timeComplexity:
    "O(m*n*min(m, n)) in the worst case: each call copies the inner rings' list into its own with extend, so a cell in an inner ring is copied once per ring outside it. Passing one result list down the recursion would make it O(m*n)",
  spaceComplexity:
    "O(m*n) for the result lists, plus O(min(m, n)) recursion depth, for a matrix with m rows and n columns",
  category: "Matrix",
  difficulty: "Medium",
  pseudocode: `// Return the elements of the rectangle rows top‥bottom, columns left‥right in spiral order
SPIRAL-TRAVERSAL(A, top, bottom, left, right)
    if top > bottom or left > right
        return []                       // empty rectangle
    result ← []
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
    append SPIRAL-TRAVERSAL(A, top + 1, bottom - 1, left + 1, right - 1) to result
    return result
`,
  keySteps: [
    "Return an empty list when the rectangle has no rows or no columns left",
    "Read the top row left to right, then the right column downward",
    "Read the bottom row right to left only if it is a different row from the top",
    "Read the left column upward only if it is a different column from the right",
    "Recurse on the inner rectangle and append its result",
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
  next call has rows 2..1, which is empty, so it returns []
spiral_traversal(grid, 0, 1, 0, 1) -> [1, 2, 6, 5]
spiral_traversal(grid, 0, 3, 0, 3) -> [1, 2, 3, 4, 8, 12, 16, 15, 14, 13, 9, 5, 6, 7, 11, 10]
spiral_traversal([[1, 2, 3], [4, 5, 6]], 0, 1, 0, 2) -> [1, 2, 3, 6, 5, 4]
`,
  implementation: `def spiral_traversal(matrix, start_row, end_row, start_col, end_col):
    if start_row > end_row or start_col > end_col:
        return []
    
    result = []
    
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
    result.extend(spiral_traversal(matrix, start_row + 1, end_row - 1, start_col + 1, end_col - 1))
    
    return result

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

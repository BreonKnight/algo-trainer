import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/pattern-types";

export const matrixTraversalPattern: AlgorithmPattern = {
  title: "Matrix Traversal",
  description:
    "A pattern for traversing a 2D matrix iteratively, typically using nested loops to visit each element in a specific order (row-wise or column-wise).",
  timeComplexity: "O(m*n) where m is rows and n is columns",
  spaceComplexity: "O(1) for traversal, O(m*n) if storing results",
  category: "Array",
  difficulty: "Easy",
  pseudocode: `// Row by row: every column of row 0, then row 1, and so on
MATRIX-TRAVERSAL(A)
    if A has no rows or no columns
        return []
    result ← []
    for i ← 0 to rows(A) - 1
        for j ← 0 to columns(A) - 1
            append A[i][j] to result
    return result

// Column by column: every row of column 0, then column 1, and so on
MATRIX-TRAVERSAL-COLUMNWISE(A)
    if A has no rows or no columns
        return []
    result ← []
    for j ← 0 to columns(A) - 1
        for i ← 0 to rows(A) - 1
            append A[i][j] to result
    return result
`,
  keySteps: [
    "Return an empty list for an empty matrix or empty rows",
    "Row wise: the outer loop runs over rows and the inner loop over columns",
    "Column wise: swap the loops, so the outer loop runs over columns",
    "Append each visited value to the result and return it",
  ],
  procedures: {
    "MATRIX-TRAVERSAL": "matrix_traversal",
    "MATRIX-TRAVERSAL-COLUMNWISE": "matrix_traversal_columnwise",
  },
  example: `grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
  [1, 2, 3]
  [4, 5, 6]
  [7, 8, 9]
matrix_traversal(grid) -> [1, 2, 3, 4, 5, 6, 7, 8, 9]
matrix_traversal_columnwise(grid) -> [1, 4, 7, 2, 5, 8, 3, 6, 9]
matrix_traversal_columnwise([[1, 2, 3], [4, 5, 6]]) -> [1, 4, 2, 5, 3, 6]
matrix_traversal([]) -> []
`,
  implementation: `def matrix_traversal(matrix):
    if not matrix or not matrix[0]:
        return []
    
    rows = len(matrix)
    cols = len(matrix[0])
    result = []
    
    # Row-wise traversal
    for i in range(rows):
        for j in range(cols):
            result.append(matrix[i][j])
    
    return result

def matrix_traversal_columnwise(matrix):
    if not matrix or not matrix[0]:
        return []

    rows = len(matrix)
    cols = len(matrix[0])
    result = []

    # Column-wise traversal
    for j in range(cols):
        for i in range(rows):
            result.append(matrix[i][j])
    
    return result`,
};

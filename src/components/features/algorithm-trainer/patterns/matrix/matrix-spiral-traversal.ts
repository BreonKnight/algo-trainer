import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/pattern-types";

export const matrixSpiralTraversalPattern: AlgorithmPattern = {
  title: "Matrix Spiral Traversal",
  description:
    "An iterative approach to traverse a matrix in a spiral pattern, starting from the outer layer and moving inward.",
  timeComplexity: "O(m*n)",
  spaceComplexity: "O(1) for traversal, O(m*n) if storing results",
  category: "Matrix",
  difficulty: "Medium",
  pseudocode: `// Walk the outer ring clockwise, shrink the bounds, repeat
SPIRAL-TRAVERSAL(A)
    if A has no rows or no columns
        return []
    result ← []
    top ← 0
    bottom ← rows(A) - 1
    left ← 0
    right ← columns(A) - 1
    while top ≤ bottom and left ≤ right
        for j ← left to right                   // top row
            append A[top][j] to result
        top ← top + 1
        for i ← top to bottom                   // right column
            append A[i][right] to result
        right ← right - 1
        if top ≤ bottom                         // bottom row, if one is left
            for j ← right downto left
                append A[bottom][j] to result
            bottom ← bottom - 1
        if left ≤ right                         // left column, if one is left
            for i ← bottom downto top
                append A[i][left] to result
            left ← left + 1
    return result
`,
  keySteps: [
    "Keep four bounds: top, bottom, left and right",
    "Read the top row and move top down, then read the right column and move right in",
    "Read the bottom row and move bottom up only if a row is still left",
    "Read the left column and move left in only if a column is still left",
    "Repeat while top <= bottom and left <= right",
  ],
  procedures: {
    "SPIRAL-TRAVERSAL": "spiral_traversal",
  },
  example: `grid = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]]
  [ 1,  2,  3,  4]
  [ 5,  6,  7,  8]
  [ 9, 10, 11, 12]
  [13, 14, 15, 16]
  first ring: top row 1 2 3 4 (top = 1), right column 8 12 16 (right = 2),
    bottom row 15 14 13 (bottom = 2), left column 9 5 (left = 1)
  second ring: top row 6 7 (top = 2), right column 11 (right = 1),
    bottom row 10 (bottom = 1), left column has no rows left (left = 2)
  now top > bottom, so the loop stops
spiral_traversal(grid) -> [1, 2, 3, 4, 8, 12, 16, 15, 14, 13, 9, 5, 6, 7, 11, 10]
spiral_traversal([[1], [2], [3]]) -> [1, 2, 3]
spiral_traversal([]) -> []
`,
  implementation: `def spiral_traversal(matrix):
    if not matrix or not matrix[0]:
        return []
    
    result = []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    
    while top <= bottom and left <= right:
        # Traverse top row
        for j in range(left, right + 1):
            result.append(matrix[top][j])
        top += 1
        
        # Traverse right column
        for i in range(top, bottom + 1):
            result.append(matrix[i][right])
        right -= 1
        
        if top <= bottom:
            # Traverse bottom row
            for j in range(right, left - 1, -1):
                result.append(matrix[bottom][j])
            bottom -= 1
        
        if left <= right:
            # Traverse left column
            for i in range(bottom, top - 1, -1):
                result.append(matrix[i][left])
            left += 1
    
    return result

# Example usage
matrix = [
    [1,  2,  3,  4],
    [5,  6,  7,  8],
    [9,  10, 11, 12],
    [13, 14, 15, 16]
]

result = spiral_traversal(matrix)
print("Spiral Traversal:", result)`,
};

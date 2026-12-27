import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const gridTraversalPattern: AlgorithmPattern = {
  title: "Grid Traversal",
  description: "Traverse a 2D grid using different patterns like spiral, diagonal, or zigzag.",
  timeComplexity: "O(n*m)",
  spaceComplexity: "O(1)",
  pseudocode: `// Clockwise spiral: read a side, then move that bound inward
SPIRAL-TRAVERSAL(G)
    if G has no rows or no columns
        return []
    result ← []
    top ← 0
    bottom ← rows(G) - 1
    left ← 0
    right ← columns(G) - 1
    while top ≤ bottom and left ≤ right
        for j ← left to right                   // top row
            append G[top][j] to result
        top ← top + 1
        for i ← top to bottom                   // right column
            append G[i][right] to result
        right ← right - 1
        if top ≤ bottom                         // bottom row
            for j ← right downto left
                append G[bottom][j] to result
            bottom ← bottom - 1
        if left ≤ right                         // left column
            for i ← bottom downto top
                append G[i][left] to result
            left ← left + 1
    return result

// Anti diagonal d holds the cells with i + j = d; the direction flips each time
DIAGONAL-TRAVERSAL(G)
    if G has no rows or no columns
        return []
    result ← []
    m ← rows(G)
    n ← columns(G)
    for d ← 0 to m + n - 2
        if d is even                            // up and to the right
            i ← min(d, m - 1)
            j ← d - i
            while i ≥ 0 and j < n
                append G[i][j] to result
                i ← i - 1
                j ← j + 1
        else                                    // down and to the left
            j ← min(d, n - 1)
            i ← d - j
            while j ≥ 0 and i < m
                append G[i][j] to result
                i ← i + 1
                j ← j - 1
    return result

// Even rows left to right, odd rows right to left
ZIGZAG-TRAVERSAL(G)
    if G has no rows or no columns
        return []
    result ← []
    for i ← 0 to rows(G) - 1
        if i is even
            for j ← 0 to columns(G) - 1
                append G[i][j] to result
        else
            for j ← columns(G) - 1 downto 0
                append G[i][j] to result
    return result
`,
  keySteps: [
    "Spiral: read the top row, right column, bottom row and left column, moving each bound inward after reading it",
    "Spiral: only read the bottom row or left column if one is still left",
    "Diagonal: visit anti diagonals d = 0 to m + n - 2, the cells where i + j = d",
    "Diagonal: go up and right on even d, down and left on odd d",
    "Zigzag: read even rows left to right and odd rows right to left",
  ],
  procedures: {
    "SPIRAL-TRAVERSAL": "spiral_traversal",
    "DIAGONAL-TRAVERSAL": "diagonal_traversal",
    "ZIGZAG-TRAVERSAL": "zigzag_traversal",
  },
  example: `grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
  [1, 2, 3]
  [4, 5, 6]
  [7, 8, 9]

spiral_traversal(grid) -> [1, 2, 3, 6, 9, 8, 7, 4, 5]
  right along the top, down the right side, left along the bottom, up, then the center

diagonal_traversal(grid) -> [1, 2, 4, 7, 5, 3, 6, 8, 9]
  d = 0: 1;  d = 1 (down): 2 4;  d = 2 (up): 7 5 3;  d = 3 (down): 6 8;  d = 4: 9

zigzag_traversal(grid) -> [1, 2, 3, 6, 5, 4, 7, 8, 9]
  rows left to right, then right to left, alternating

wide = [[1, 2, 3, 4], [5, 6, 7, 8]]
diagonal_traversal(wide) -> [1, 2, 5, 6, 3, 4, 7, 8]
spiral_traversal(wide) -> [1, 2, 3, 4, 8, 7, 6, 5]
`,
  implementation: `def spiral_traversal(grid: list[list[int]]) -> list[int]:
    """
    Traverse a 2D grid in a spiral pattern.
    
    Args:
        grid: 2D matrix to traverse
    
    Returns:
        List of elements in spiral order
    """
    if not grid or not grid[0]:
        return []
    result = []
    top, bottom = 0, len(grid) - 1
    left, right = 0, len(grid[0]) - 1
    
    while top <= bottom and left <= right:
        # Top row
        for i in range(left, right + 1):
            result.append(grid[top][i])
        top += 1
        
        # Right column
        for i in range(top, bottom + 1):
            result.append(grid[i][right])
        right -= 1
        
        if top <= bottom:
            # Bottom row
            for i in range(right, left - 1, -1):
                result.append(grid[bottom][i])
            bottom -= 1
        
        if left <= right:
            # Left column
            for i in range(bottom, top - 1, -1):
                result.append(grid[i][left])
            left += 1
    
    return result

def diagonal_traversal(grid: list[list[int]]) -> list[int]:
    """
    Traverse a 2D grid in a diagonal pattern.
    
    Args:
        grid: 2D matrix to traverse
    
    Returns:
        List of elements in diagonal order
    """
    if not grid or not grid[0]:
        return []
    result = []
    m, n = len(grid), len(grid[0])
    
    for d in range(m + n - 1):
        if d % 2 == 0:
            # Upward diagonal
            i = min(d, m - 1)
            j = d - i
            while i >= 0 and j < n:
                result.append(grid[i][j])
                i -= 1
                j += 1
        else:
            # Downward diagonal
            j = min(d, n - 1)
            i = d - j
            while j >= 0 and i < m:
                result.append(grid[i][j])
                i += 1
                j -= 1
    
    return result

def zigzag_traversal(grid: list[list[int]]) -> list[int]:
    """
    Traverse a 2D grid in a zigzag pattern.
    
    Args:
        grid: 2D matrix to traverse
    
    Returns:
        List of elements in zigzag order
    """
    if not grid or not grid[0]:
        return []
    result = []
    m, n = len(grid), len(grid[0])
    
    for i in range(m):
        if i % 2 == 0:
            # Left to right
            for j in range(n):
                result.append(grid[i][j])
        else:
            # Right to left
            for j in range(n - 1, -1, -1):
                result.append(grid[i][j])
    
    return result

# Example usage
grid = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

print(f"Spiral traversal: {spiral_traversal(grid)}")  # [1, 2, 3, 6, 9, 8, 7, 4, 5]
print(f"Diagonal traversal: {diagonal_traversal(grid)}")  # [1, 2, 4, 7, 5, 3, 6, 8, 9]
print(f"Zigzag traversal: {zigzag_traversal(grid)}")  # [1, 2, 3, 6, 5, 4, 7, 8, 9]`,
  category: "Matrix",
};

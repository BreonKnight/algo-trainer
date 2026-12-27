import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const backtrackingPattern: AlgorithmPattern = {
  title: "Backtracking Algorithm Pattern",
  description:
    "A general algorithmic technique that considers searching every possible combination in order to solve a computational problem, abandoning each partial candidate ('backtracking') that cannot possibly be completed to a valid solution.",
  timeComplexity: "Usually exponential O(b^d) where b is branching factor and d is depth",
  spaceComplexity: "O(d) where d is the maximum depth of recursion",
  pseudocode: `1. Define base cases for valid/invalid solutions\n2. For each possible choice:\n   a. Make choice\n   b. Recursively try to solve rest of problem\n   c. If solution found, return it\n   d. Else, undo choice (backtrack)\n3. Return false if no solution possible`,
  example: `Problem: N-Queens (n = 4), one queen per row

Row 0: try column 0
  Row 1: columns 0 and 1 are attacked, try column 2
    Row 2: every column is attacked -> undo row 1
  Row 1: try column 3
    Row 2: try column 1
      Row 3: every column is attacked -> undo back to row 0
Row 0: try column 1
  Row 1: column 3
    Row 2: column 0
      Row 3: column 2 -> solution [1, 3, 0, 2]

. Q . .
. . . Q
Q . . .
. . Q .

solve_n_queens(4) returns [[1, 3, 0, 2], [2, 0, 3, 1]]
`,
  implementation: `def solve_n_queens(n):
    """Return every way to place n queens so no two attack each other.

    Each solution lists the queen's column for each row, so [1, 3, 0, 2]
    means row 0 has its queen in column 1, row 1 in column 3, and so on.
    """
    solutions = []
    cols = []
    used_cols, used_diagonals, used_anti_diagonals = set(), set(), set()

    def place(row):
        if row == n:
            solutions.append(cols[:])  # A full board: record a copy
            return
        for col in range(n):
            if col in used_cols or row - col in used_diagonals or row + col in used_anti_diagonals:
                continue  # This square is attacked: prune it
            # Choose
            cols.append(col)
            used_cols.add(col)
            used_diagonals.add(row - col)
            used_anti_diagonals.add(row + col)
            # Explore
            place(row + 1)
            # Undo the choice before trying the next column
            cols.pop()
            used_cols.remove(col)
            used_diagonals.remove(row - col)
            used_anti_diagonals.remove(row + col)

    place(0)
    return solutions


def subsets(nums):
    """Return every subset of nums, using the same choose, explore, undo steps."""
    result = []
    path = []

    def build(start):
        result.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            build(i + 1)
            path.pop()

    build(0)
    return result


print(solve_n_queens(4))  # [[1, 3, 0, 2], [2, 0, 3, 1]]
print(subsets([1, 2, 3]))  # [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]
`,
  category: "Backtracking",
};

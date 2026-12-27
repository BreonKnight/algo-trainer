import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/pattern-types";

export const matrixChainMultiplicationPattern: AlgorithmPattern = {
  title: "Matrix Chain Multiplication",
  description:
    "Find the optimal way to multiply a chain of matrices to minimize the number of scalar multiplications.",
  timeComplexity: "O(n³)",
  spaceComplexity: "O(n²)",
  category: "Matrix",
  difficulty: "Hard",
  pseudocode: `// Matrix i (counting from 0) is p[i] × p[i + 1]; m[i][j] is the fewest scalar
// multiplications for matrices i‥j, and s[i][j] is the best split point
MATRIX-CHAIN-ORDER(p)
    n ← length(p) - 1
    let m[0‥n-1][0‥n-1] and s[0‥n-1][0‥n-1] be new tables filled with 0
    for l ← 2 to n                      // chain length
        for i ← 0 to n - l
            j ← i + l - 1
            m[i][j] ← ∞
            for k ← i to j - 1          // split into i‥k and k+1‥j
                cost ← m[i][k] + m[k + 1][j] + p[i] · p[k + 1] · p[j + 1]
                if cost < m[i][j]
                    m[i][j] ← cost
                    s[i][j] ← k
    return (m, s)

// Build the parenthesization as a string, naming the matrices A1‥An
PRINT-OPTIMAL-PARENS(s, i, j)
    if i = j
        return "A" + (i + 1)
    k ← s[i][j]
    return "(" + PRINT-OPTIMAL-PARENS(s, i, k) + " x " + PRINT-OPTIMAL-PARENS(s, k + 1, j) + ")"
`,
  keySteps: [
    "A chain of one matrix costs 0, so m[i][i] stays 0",
    "Fill the table by chain length, from 2 up to n",
    "For each chain i..j, try every split k and add the cost of both halves plus p[i] * p[k + 1] * p[j + 1]",
    "Keep the cheapest cost in m[i][j] and its split in s[i][j]",
    "Rebuild the parenthesization by recursing on the saved splits",
  ],
  procedures: {
    "MATRIX-CHAIN-ORDER": "matrix_chain_order",
    "PRINT-OPTIMAL-PARENS": "print_optimal_parenthesization",
  },
  example: `dimensions = [10, 30, 5, 60]
  Matrices: A1 is 10x30, A2 is 30x5, A3 is 5x60

  (A1 x A2) x A3 = 10*30*5 + 10*5*60 = 1500 + 3000 = 4500
  A1 x (A2 x A3) = 30*5*60 + 10*30*60 = 9000 + 18000 = 27000

m, s = matrix_chain_order(dimensions)
list(m) -> [[0, 1500, 4500], [0, 0, 9000], [0, 0, 0]]
matrix_chain_order(dimensions)[0][0][2] -> 4500  (fewest multiplications)
matrix_chain_order(dimensions)[1][0][2] -> 1  (split after A2)
print_optimal_parenthesization(s, 0, 2) -> "((A1 x A2) x A3)"
`,
  implementation: `def matrix_chain_order(p: list[int]) -> tuple[list[list[int]], list[list[int]]]:
    """
    Find the optimal way to multiply a chain of matrices to minimize the number of scalar multiplications.
    
    Args:
        p: List of matrix dimensions where p[i-1] x p[i] represents the dimensions of the i-th matrix
    
    Returns:
        Tuple containing:
        - m: Minimum number of scalar multiplications needed
        - s: Optimal split points for parenthesization
    """
    n = len(p) - 1
    m = [[0] * n for _ in range(n)]  # Minimum number of multiplications
    s = [[0] * n for _ in range(n)]  # Split points
    
    for l in range(2, n + 1):  # l is the chain length
        for i in range(n - l + 1):
            j = i + l - 1
            m[i][j] = float('inf')
            
            for k in range(i, j):
                cost = m[i][k] + m[k + 1][j] + p[i] * p[k + 1] * p[j + 1]
                if cost < m[i][j]:
                    m[i][j] = cost
                    s[i][j] = k
    
    return m, s

def print_optimal_parenthesization(s: list[list[int]], i: int, j: int) -> str:
    """
    Print the optimal parenthesization of matrix chain multiplication.
    
    Args:
        s: Split points matrix
        i: Start index
        j: End index
    
    Returns:
        String representation of optimal parenthesization
    """
    if i == j:
        return f"A{i + 1}"
    else:
        return f"({print_optimal_parenthesization(s, i, s[i][j])} x {print_optimal_parenthesization(s, s[i][j] + 1, j)})"

# Example usage
dimensions = [10, 30, 5, 60]
m, s = matrix_chain_order(dimensions)
print(f"Minimum number of multiplications: {m[0][2]}")
print(f"Optimal parenthesization: {print_optimal_parenthesization(s, 0, 2)}")`,
};

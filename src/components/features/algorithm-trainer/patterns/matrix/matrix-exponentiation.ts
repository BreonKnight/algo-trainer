import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/pattern-types";

export const matrixExponentiationPattern: AlgorithmPattern = {
  title: "Matrix Exponentiation",
  description:
    "Computes a square matrix raised to a non negative integer power p by repeated squaring, so it needs only O(log p) matrix multiplications instead of p. Each multiplication is the plain O(k^3) triple loop for a k x k matrix, and the recursion is O(log p) calls deep.",
  timeComplexity: "O(k^3 log p) for a k x k matrix raised to power p",
  spaceComplexity: "O(k^2) for the matrices being multiplied, plus O(log p) recursion depth",
  category: "Matrix",
  difficulty: "Hard",
  pseudocode: `// Square matrices only: n × n times n × n
MATRIX-MULTIPLY(A, B)
    n ← number of rows of A
    let C[0‥n-1][0‥n-1] be a new matrix filled with 0
    for i ← 0 to n - 1
        for j ← 0 to n - 1
            for k ← 0 to n - 1
                C[i][j] ← C[i][j] + A[i][k] · B[k][j]
    return C

// Recursive squaring: M^p = (M^(p/2))² for even p, (M^((p-1)/2))² · M for odd p
MATRIX-EXPONENTIATION(M, p)
    if p = 0
        return the n × n identity matrix
    if p = 1
        return M
    if p is even
        half ← MATRIX-EXPONENTIATION(M, p / 2)
        return MATRIX-MULTIPLY(half, half)
    else
        half ← MATRIX-EXPONENTIATION(M, (p - 1) / 2)
        return MATRIX-MULTIPLY(MATRIX-MULTIPLY(half, half), M)
`,
  keySteps: [
    "Power 0 gives the identity matrix and power 1 gives the matrix itself",
    "For an even power, compute the half power once and square it",
    "For an odd power, square the (p - 1) / 2 power and multiply by the matrix once more",
    "Each level halves the power, so there are about log p levels of n x n multiplications",
  ],
  procedures: {
    "MATRIX-MULTIPLY": "matrix_multiply",
    "MATRIX-EXPONENTIATION": "matrix_exponentiation",
  },
  example: `F = [[1, 1], [1, 0]]
  power = 5 is odd: compute F^2, square it to get F^4, then multiply by F
  power = 2 is even: compute F^1 = F and square it
    F^2 = [[2, 1], [1, 1]]
    F^4 = F^2 x F^2 = [[5, 3], [3, 2]]
    F^5 = F^4 x F = [[8, 5], [5, 3]]
matrix_exponentiation(F, 5) -> [[8, 5], [5, 3]]
  The entries are Fibonacci numbers: F^p = [[fib(p + 1), fib(p)], [fib(p), fib(p - 1)]]
matrix_exponentiation(F, 10) -> [[89, 55], [55, 34]]
matrix_exponentiation(F, 0) -> [[1, 0], [0, 1]]
`,
  implementation: `def matrix_multiply(a, b):
    n = len(a)
    result = [[0] * n for _ in range(n)]
    for i in range(n):
        for j in range(n):
            for k in range(n):
                result[i][j] += a[i][k] * b[k][j]
    return result

def matrix_exponentiation(matrix, power):
    n = len(matrix)
    
    # Base cases
    if power == 0:
        # Return identity matrix
        return [[1 if i == j else 0 for j in range(n)] for i in range(n)]
    if power == 1:
        return matrix
    
    # Recursive cases
    if power % 2 == 0:
        # If power is even, square the result of power/2
        half = matrix_exponentiation(matrix, power // 2)
        return matrix_multiply(half, half)
    else:
        # If power is odd, multiply by original matrix
        half = matrix_exponentiation(matrix, (power - 1) // 2)
        return matrix_multiply(matrix_multiply(half, half), matrix)

# Example usage
matrix = [[1, 1], [1, 0]]
power = 5
result = matrix_exponentiation(matrix, power)
print(f"Matrix raised to power {power}:")
for row in result:
    print(row)`,
};

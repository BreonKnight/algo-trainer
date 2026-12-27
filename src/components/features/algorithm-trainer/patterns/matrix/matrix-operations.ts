import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/pattern-types";

export const matrixOperationsPattern: AlgorithmPattern = {
  title: "Matrix Operations",
  description:
    "Adds, multiplies and transposes matrices stored as lists of rows, with multiplication done by the standard triple loop. add_matrices and multiply_matrices raise ValueError when the dimensions do not fit. There is no determinant calculation.",
  timeComplexity: "Varies by operation: O(n²) for addition, O(n³) for multiplication",
  spaceComplexity: "O(n²) for most operations",
  category: "Matrix",
  difficulty: "Medium",
  pseudocode: `ADD-MATRICES(A, B)
    if A and B differ in rows or columns
        error "Matrices must have the same dimensions"
    let m, n be the rows and columns of A
    let C[0‥m-1][0‥n-1] be a new matrix
    for i ← 0 to m - 1
        for j ← 0 to n - 1
            C[i][j] ← A[i][j] + B[i][j]
    return C

// A is m × n and B is n × p
MULTIPLY-MATRICES(A, B)
    if columns of A ≠ rows of B
        error "columns of A must equal rows of B"
    let C[0‥m-1][0‥p-1] be a new matrix filled with 0
    for i ← 0 to m - 1
        for j ← 0 to p - 1
            for k ← 0 to n - 1
                C[i][j] ← C[i][j] + A[i][k] · B[k][j]
    return C

// Row i of the result is column i of A
TRANSPOSE(A)
    let m, n be the rows and columns of A
    let T[0‥n-1][0‥m-1] be a new matrix
    for i ← 0 to n - 1
        for j ← 0 to m - 1
            T[i][j] ← A[j][i]
    return T
`,
  keySteps: [
    "Addition needs equal shapes and adds matching cells; otherwise raise an error",
    "Multiplication needs the column count of A to equal the row count of B",
    "Each product cell C[i][j] is the sum of A[i][k] * B[k][j] over k",
    "Transpose builds a new matrix whose row i is column i of the input, so an m x n matrix becomes n x m",
  ],
  procedures: {
    "ADD-MATRICES": "add_matrices",
    "MULTIPLY-MATRICES": "multiply_matrices",
    TRANSPOSE: "transpose",
  },
  example: `a = [[1, 2], [3, 4]]
b = [[5, 6], [7, 8]]

  add_matrices adds matching cells
  [1, 2]   [5, 6]   [ 6,  8]
  [3, 4] + [7, 8] = [10, 12]
add_matrices(a, b) -> [[6, 8], [10, 12]]

  multiply_matrices: cell (i, j) is row i of a times column j of b
  [1, 2]   [5, 6]   [1*5 + 2*7, 1*6 + 2*8]   [19, 22]
  [3, 4] x [7, 8] = [3*5 + 4*7, 3*6 + 4*8] = [43, 50]
multiply_matrices(a, b) -> [[19, 22], [43, 50]]

  transpose: rows become columns
  [1, 2]    [1, 3]
  [3, 4] -> [2, 4]
transpose(a) -> [[1, 3], [2, 4]]
transpose([[1, 2, 3], [4, 5, 6]]) -> [[1, 4], [2, 5], [3, 6]]  (works on any shape)
`,
  implementation: `def add_matrices(a, b):
    if len(a) != len(b) or len(a[0]) != len(b[0]):
        raise ValueError("Matrices must have the same dimensions")
    
    return [[a[i][j] + b[i][j] for j in range(len(a[0]))] for i in range(len(a))]

def multiply_matrices(a, b):
    if len(a[0]) != len(b):
        raise ValueError("Number of columns in first matrix must equal number of rows in second matrix")
    
    result = [[0 for _ in range(len(b[0]))] for _ in range(len(a))]
    for i in range(len(a)):
        for j in range(len(b[0])):
            for k in range(len(b)):
                result[i][j] += a[i][k] * b[k][j]
    return result

def transpose(matrix):
    return [[matrix[j][i] for j in range(len(matrix))] for i in range(len(matrix[0]))]

# Example usage
a = [[1, 2], [3, 4]]
b = [[5, 6], [7, 8]]

print("Matrix Addition:")
result_add = add_matrices(a, b)
for row in result_add:
    print(row)

print("\\nMatrix Multiplication:")
result_mult = multiply_matrices(a, b)
for row in result_mult:
    print(row)

print("\\nMatrix Transpose:")
result_trans = transpose(a)
for row in result_trans:
    print(row)`,
};

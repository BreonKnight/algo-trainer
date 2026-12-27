import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/pattern-types";

export const karatsubaPattern: AlgorithmPattern = {
  title: "Karatsuba Multiplication",
  description:
    "Multiplies two large numbers with three half size multiplications instead of four. Split each number into a high half and a low half, multiply the highs, the lows, and the two sums, and recover the middle term by subtraction. That brings the cost down from O(n²) digit operations to about O(n^1.585).",
  timeComplexity: "O(n^log2(3)), about O(n^1.585), for n digit numbers",
  spaceComplexity: "O(n) for the halves, plus O(log n) recursion depth",
  pseudocode: `KARATSUBA(x, y)
    if x < 10 or y < 10
        return x · y                    // a single digit factor: multiply directly
    m ← ⌊max(digits(x), digits(y)) / 2⌋
    high_x ← ⌊x / 10^m⌋
    low_x ← x mod 10^m
    high_y ← ⌊y / 10^m⌋
    low_y ← y mod 10^m
    z0 ← KARATSUBA(low_x, low_y)
    z2 ← KARATSUBA(high_x, high_y)
    z1 ← KARATSUBA(low_x + high_x, low_y + high_y) - z2 - z0   // cross terms with one multiply
    return z2 · 10^(2m) + z1 · 10^m + z0
`,
  keySteps: [
    "Multiply directly when either number is a single digit",
    "Split both numbers at m = half the larger digit count: x = high_x * 10^m + low_x, and the same for y",
    "Compute z0 = low_x * low_y and z2 = high_x * high_y recursively",
    "Get the cross terms from one more product: z1 = (low_x + high_x)(low_y + high_y) - z2 - z0",
    "Combine as z2 * 10^(2m) + z1 * 10^m + z0, using three recursive multiplications instead of four",
  ],
  procedures: {
    KARATSUBA: "karatsuba",
  },
  example: `karatsuba(1234, 5678) -> 7006652
  Both have 4 digits, so m = 2 and 10^m = 100
  high_x = 12, low_x = 34, high_y = 56, low_y = 78
  z0 = karatsuba(34, 78) = 2652
  z2 = karatsuba(12, 56) = 672
  z1 = karatsuba(46, 134) - 672 - 2652 = 6164 - 3324 = 2840
  result = 672 * 10^4 + 2840 * 10^2 + 2652 = 7006652

  One level down, karatsuba(34, 78) splits with m = 1:
    z0 = 4 * 8 = 32, z2 = 3 * 7 = 21, z1 = 7 * 15 - 21 - 32 = 52
    21 * 100 + 52 * 10 + 32 = 2652

karatsuba(12345, 6789) -> 83810205
  The larger number has 5 digits, so m = 2: 123 | 45 and 67 | 89
karatsuba(7, 123) -> 861
`,
  implementation: `def karatsuba(x, y):
    if x < 10 or y < 10:
        return x * y
    m = max(len(str(x)), len(str(y))) // 2
    power = 10 ** m
    high_x, low_x = divmod(x, power)
    high_y, low_y = divmod(y, power)
    z0 = karatsuba(low_x, low_y)
    z2 = karatsuba(high_x, high_y)
    z1 = karatsuba(low_x + high_x, low_y + high_y) - z2 - z0
    return z2 * power * power + z1 * power + z0

print(karatsuba(1234, 5678))  # 7006652`,
  category: "Divide and Conquer",
  keyPoints: [
    "Three recursive multiplications instead of four",
    "The middle term comes from one product of sums minus the other two products",
    "Only faster than the school method for numbers with many digits",
  ],
  commonUseCases: [
    "Big integer libraries (Python's int uses it for large numbers)",
    "Polynomial multiplication",
    "Explaining how a recurrence like T(n) = 3T(n/2) + O(n) is solved",
  ],
  relatedPatterns: ["Divide and Conquer", "Merge Sort"],
  tips: [
    "Use a base case of small numbers, where plain multiplication is faster",
    "In an interview, the recurrence and the master theorem matter more than the code",
  ],
};

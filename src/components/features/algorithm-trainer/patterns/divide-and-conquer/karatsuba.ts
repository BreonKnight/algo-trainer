import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/pattern-types";

export const karatsubaPattern: AlgorithmPattern = {
  title: "Karatsuba Multiplication",
  description:
    "Multiplies two large numbers with three half size multiplications instead of four. Split each number into a high half and a low half, multiply the highs, the lows, and the two sums, and recover the middle term by subtraction. That brings the cost down from O(n²) digit operations to about O(n^1.585).",
  timeComplexity: "O(n^log2(3)), about O(n^1.585), for n digit numbers",
  spaceComplexity: "O(n) for the halves, plus O(log n) recursion depth",
  pseudocode: `1. If either number has one digit, return x * y
2. Let m be half the number of digits of the larger number
3. Split: x = high_x * 10^m + low_x, and the same for y
4. z0 = karatsuba(low_x, low_y)
5. z2 = karatsuba(high_x, high_y)
6. z1 = karatsuba(low_x + high_x, low_y + high_y) - z2 - z0
7. Return z2 * 10^(2m) + z1 * 10^m + z0`,
  example: `x = 1234, y = 5678, m = 2
high_x = 12, low_x = 34, high_y = 56, low_y = 78
z0 = 34 * 78 = 2652
z2 = 12 * 56 = 672
z1 = (34 + 12) * (78 + 56) - 672 - 2652 = 6164 - 3324 = 2840
result = 672 * 10^4 + 2840 * 10^2 + 2652 = 7006652`,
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

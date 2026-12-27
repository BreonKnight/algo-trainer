import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/pattern-types";

export const fastFourierTransformPattern: AlgorithmPattern = {
  title: "Fast Fourier Transform",
  description:
    "An efficient algorithm to compute the Discrete Fourier Transform (DFT) and its inverse. It's widely used in signal processing, polynomial multiplication, and other applications.",
  timeComplexity: "O(n log n)",
  spaceComplexity: "O(n)",
  pseudocode: `// Recursive radix 2 FFT; length(a) must be a power of 2.
// The inverse uses the conjugate root and does not divide by n; the caller does.
FFT(a, invert)
    n ← length(a)
    if n is 0 or not a power of 2
        error "length must be a power of two"
    if n = 1
        return a
    a0 ← [a[0], a[2], ..., a[n - 2]]          // even indices
    a1 ← [a[1], a[3], ..., a[n - 1]]          // odd indices
    y0 ← FFT(a0, invert)
    y1 ← FFT(a1, invert)
    if invert
        wn ← e^(+2πi / n)
    else
        wn ← e^(-2πi / n)
    w ← 1
    for k ← 0 to n/2 - 1
        t ← w · y1[k]
        y[k] ← y0[k] + t
        y[k + n/2] ← y0[k] - t
        w ← w · wn
    return y

MULTIPLY-POLYNOMIALS(p1, p2)
    m ← length(p1) + length(p2) - 1           // number of product coefficients
    n ← 2^(bit length of m)                   // a power of 2 greater than m
    pad p1 and p2 with zeros to length n
    fa ← FFT(p1, false)
    fb ← FFT(p2, false)
    fc[i] ← fa[i] · fb[i] for every i         // multiply point values
    c ← FFT(fc, true)
    c[i] ← round(real part of c[i] / n) for every i
    return c[0..m - 1]
`,
  keySteps: [
    "Split the coefficients into even and odd indices and transform each half recursively",
    "Combine with the butterfly: y[k] = y0[k] + w*y1[k] and y[k + n/2] = y0[k] - w*y1[k], multiplying w by the root each step",
    "The forward transform uses the root e^(-2\u03c0i/n); the inverse uses e^(+2\u03c0i/n) and the caller divides by n",
    "To multiply polynomials, pad both to a power of 2 above the product length, transform, multiply pointwise, and transform back",
    "Round the real parts to get integer coefficients and keep the first len(p1) + len(p2) - 1",
  ],
  procedures: {
    FFT: "fft",
    "MULTIPLY-POLYNOMIALS": "multiply_polynomials",
  },
  example: `multiply_polynomials([1, 2, 3], [4, 5, 6]) -> [4, 13, 28, 27, 18]
  (1 + 2x + 3x²)(4 + 5x + 6x²) = 4 + 13x + 28x² + 27x³ + 18x⁴
  m = 5 coefficients, 5 has bit length 3, so both inputs are padded to n = 8.
  Two forward FFTs, 8 pointwise products, one inverse FFT, then divide by 8 and round.

y = fft([1, 2, 3, 4])
list(complex(round(z.real, 9), round(z.imag, 9)) for z in y) -> [10, -2+2j, -2, -2-2j]
  even part [1, 3] transforms to [4, -2], odd part [2, 4] to [6, -2]
  k = 0, w = 1:  y[0] = 4 + 6 = 10,         y[2] = 4 - 6 = -2
  k = 1, w = -i: y[1] = -2 + (-i)(-2) = -2 + 2i,  y[3] = -2 - 2i

back = fft(y, True)
list(round(z.real / 4, 9) for z in back) -> [1.0, 2.0, 3.0, 4.0]
  The inverse transform returns n times the input, so divide by n = 4.

multiply_polynomials([1, 1], [1, 1]) -> [1, 2, 1]
`,
  implementation: `import cmath
from typing import List, Tuple

def fft(a: List[complex], invert: bool = False) -> List[complex]:
    """
    Compute the Fast Fourier Transform of a sequence of complex numbers.
    
    Args:
        a: Input sequence of complex numbers
        invert: Whether to compute the inverse FFT
    
    Returns:
        FFT of the input sequence
    """
    n = len(a)
    if n == 0 or n & (n - 1):
        raise ValueError("length must be a power of two")
    if n == 1:
        return a
    
    # Split into even and odd
    a0 = [a[2*i] for i in range(n//2)]
    a1 = [a[2*i+1] for i in range(n//2)]
    
    # Recursive calls
    y0 = fft(a0, invert)
    y1 = fft(a1, invert)
    
    # Combine results
    y = [0] * n
    w = 1
    wn = cmath.exp(2j * cmath.pi / n * (1 if invert else -1))
    
    for k in range(n//2):
        t = w * y1[k]
        y[k] = y0[k] + t
        y[k + n//2] = y0[k] - t
        w *= wn
    
    return y

def multiply_polynomials(p1: List[float], p2: List[float]) -> List[float]:
    """
    Multiply two polynomials using FFT.
    
    Args:
        p1: Coefficients of first polynomial
        p2: Coefficients of second polynomial
    
    Returns:
        Coefficients of the product polynomial
    """
    n = 1 << (len(p1) + len(p2) - 1).bit_length()
    
    # Pad with zeros
    a = p1 + [0] * (n - len(p1))
    b = p2 + [0] * (n - len(p2))
    
    # Compute FFT
    fa = fft([complex(x) for x in a])
    fb = fft([complex(x) for x in b])
    
    # Pointwise multiplication
    fc = [x * y for x, y in zip(fa, fb)]
    
    # Inverse FFT
    c = fft(fc, True)
    c = [x.real / n for x in c]
    
    # Round to integers and remove trailing zeros
    result = [round(x) for x in c]
    return result[:len(p1) + len(p2) - 1]

# Example usage
p1 = [1, 2, 3]  # 1 + 2x + 3x²
p2 = [4, 5, 6]  # 4 + 5x + 6x²

result = multiply_polynomials(p1, p2)
print(f"Product of polynomials: {result}")  # [4, 13, 28, 27, 18]`,
  category: "Number Theory",
};

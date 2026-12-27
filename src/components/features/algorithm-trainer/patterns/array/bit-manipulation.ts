import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const bitManipulationPattern: AlgorithmPattern = {
  title: "Bit Manipulation Pattern",
  description:
    "Techniques for performing operations at the bit level, often used to optimize space usage or perform fast arithmetic operations.",
  timeComplexity: "Usually O(1) or O(number of bits)",
  category: "Bit Manipulation",
  spaceComplexity: "O(1)",
  pseudocode: `// Bits are numbered from 0 at the least significant end; mask = 1 << i has only bit i set
GET-BIT(num, i)
    return (num AND (1 << i)) ≠ 0

SET-BIT(num, i)
    return num OR (1 << i)

CLEAR-BIT(num, i)
    return num AND NOT (1 << i)

TOGGLE-BIT(num, i)
    return num XOR (1 << i)

// Look at the lowest bit, then shift it away, until num is 0
COUNT-SET-BITS(num)
    if num < 0
        error "num must be non negative"   // in Python, -1 >> 1 stays -1 forever
    count ← 0
    while num ≠ 0
        count ← count + (num AND 1)
        num ← num >> 1
    return count
`,
  keySteps: [
    "Build a mask with only bit i set: 1 << i",
    "Read a bit with AND and compare the result to 0",
    "Set a bit with OR, clear it with AND NOT, flip it with XOR",
    "Count set bits by adding num AND 1, then shifting num right by one, until num is 0 (only for non negative numbers)",
  ],
  procedures: {
    "GET-BIT": "get_bit",
    "SET-BIT": "set_bit",
    "CLEAR-BIT": "clear_bit",
    "TOGGLE-BIT": "toggle_bit",
    "COUNT-SET-BITS": "count_set_bits",
  },
  example: `  Number: 10, which is 1010 in binary
BitManipulation.get_bit(10, 1) -> True
  1010 AND 0010 = 0010, not zero, so bit 1 is set
BitManipulation.get_bit(10, 2) -> False
  1010 AND 0100 = 0000
BitManipulation.set_bit(10, 2) -> 14
  1010 OR 0100 = 1110
BitManipulation.clear_bit(10, 3) -> 2
  1010 AND NOT 1000 = 1010 AND 0111 = 0010
BitManipulation.toggle_bit(10, 1) -> 8
  1010 XOR 0010 = 1000
BitManipulation.count_set_bits(10) -> 2
  1010: low bit 0, then 1, then 0, then 1, so count = 2
`,
  implementation: `class BitManipulation:
    @staticmethod
    def get_bit(num, i):
        return (num & (1 << i)) != 0
    
    @staticmethod
    def set_bit(num, i):
        return num | (1 << i)
    
    @staticmethod
    def clear_bit(num, i):
        return num & ~(1 << i)
    
    @staticmethod
    def toggle_bit(num, i):
        return num ^ (1 << i)
    
    @staticmethod
    def count_set_bits(num):
        # A negative number has infinitely many 1 bits in two's complement,
        # and num >>= 1 would stay at -1 forever
        if num < 0:
            raise ValueError("num must be non negative")
        count = 0
        while num:
            count += num & 1
            num >>= 1
        return count`,
};

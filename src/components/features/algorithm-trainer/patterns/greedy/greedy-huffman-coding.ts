import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const greedyHuffmanCodingPattern: AlgorithmPattern = {
  title: "Greedy Huffman Coding Algorithm",
  description:
    "A greedy algorithm used for data compression, which builds a Huffman tree to assign codes of different lengths to characters based on their frequencies.",
  timeComplexity: "O(n log n)",
  spaceComplexity: "O(n)",
  category: "Greedy Algorithms",
  pseudocode: `// Build the Huffman tree from a map of character -> frequency
BUILD-HUFFMAN-TREE(char_freq)
    if char_freq is empty
        return NIL
    Q ← min priority queue keyed on frequency (ties go to the node inserted first)
    for each (char, freq) in char_freq
        INSERT(Q, new leaf node(char, freq))
    while Q holds more than one node
        x ← EXTRACT-MIN(Q)
        y ← EXTRACT-MIN(Q)
        z ← new internal node with frequency x.freq + y.freq
        z.left ← x
        z.right ← y
        INSERT(Q, z)
    return the only node left in Q      // the root

// Walk the tree: a left edge adds 0, a right edge adds 1
ASSIGN-CODES(node, code, codes)
    if node ≠ NIL
        if node is a leaf
            if code is empty
                code ← "0"              // a tree with one character is a lone leaf
            codes[node.char] ← code
        ASSIGN-CODES(node.left, code + "0", codes)
        ASSIGN-CODES(node.right, code + "1", codes)
    return codes
`,
  keySteps: [
    "Put one leaf per character into a min heap ordered by frequency",
    "Pop the two smallest nodes; the first popped becomes the left child of a new node whose frequency is their sum",
    "Push the new node back and repeat until one node, the root, is left",
    "Walk the tree from the root, adding 0 for a left edge and 1 for a right edge",
    "Each leaf's path is its code, so frequent characters get shorter codes",
  ],
  procedures: {
    "BUILD-HUFFMAN-TREE": "build_huffman_tree",
    "ASSIGN-CODES": "assign_codes",
  },
  example: `root = build_huffman_tree({"a": 5, "b": 9, "c": 12, "d": 13, "e": 16, "f": 45})
  Always merge the two smallest. The first one popped becomes the left child.
    a(5) + b(9)    -> 14
    c(12) + d(13)  -> 25
    14 + e(16)     -> 30
    25 + 30        -> 55
    f(45) + 55     -> 100

              100
            0/   \\1
          f(45)   55
                0/   \\1
               25     30
             0/ \\1  0/  \\1
            c    d  14   e
                  0/ \\1
                  a   b

  The root holds the total frequency, 100.
assign_codes(root) -> {"f": "0", "c": "100", "d": "101", "a": "1100", "b": "1101", "e": "111"}
  The most common letter, f, gets one bit. Total bits:
  45*1 + 12*3 + 13*3 + 5*4 + 9*4 + 16*3 = 224, against 300 for a fixed 3 bit code.

assign_codes(build_huffman_tree({"x": 3})) -> {"x": "0"}
  With a single character the root is a leaf. Its path is empty, so it gets "0" to still take one bit.
build_huffman_tree({}) -> None
`,
  implementation: `import heapq
from itertools import count


class HuffmanNode:
    def __init__(self, char, freq):
        self.char = char
        self.freq = freq
        self.left = None
        self.right = None

def build_huffman_tree(char_freq):
    # The counter breaks ties, so two nodes are never compared directly
    if not char_freq:
        return None
    order = count()
    heap = [(freq, next(order), HuffmanNode(char, freq)) for char, freq in char_freq.items()]
    heapq.heapify(heap)

    while len(heap) > 1:
        freq1, _, node1 = heapq.heappop(heap)
        freq2, _, node2 = heapq.heappop(heap)
        internal = HuffmanNode(None, freq1 + freq2)
        internal.left = node1
        internal.right = node2
        heapq.heappush(heap, (freq1 + freq2, next(order), internal))

    return heap[0][2]

def assign_codes(node, code='', codes=None):
    if codes is None:
        codes = {}
    if node is not None:
        if node.char is not None:
            # A tree with one character is just a leaf; give it "0" so it still has a code
            codes[node.char] = code or '0'
        assign_codes(node.left, code + '0', codes)
        assign_codes(node.right, code + '1', codes)
    return codes`,
};

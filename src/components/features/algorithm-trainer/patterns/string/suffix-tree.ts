import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const suffixTreePattern: AlgorithmPattern = {
  title: "Suffix Tree",
  description:
    "A compressed trie containing all the suffixes of a given string, providing efficient string operations.",
  timeComplexity: "O(n) construction time",
  spaceComplexity: "O(n)",
  pseudocode: `1. Initialize the suffix tree with a root node
2. For each suffix of the string:
   a. Start from the root
   b. Find the longest path matching the suffix
   c. Split the edge if necessary
   d. Add remaining characters as a new edge
3. Compress the tree by merging edges with single children`,
  example: `Input string: "banana" (built as "banana$")

Compressed suffix tree, one edge label per line:
(root)
├── $
├── a
│   ├── $
│   └── na
│       ├── $
│       └── na$
├── banana$
└── na
    ├── $
    └── na$

Each of the 7 leaves is one suffix: banana$, anana$, nana$, ana$, na$, a$, $
tree.contains("nan") -> True (walk n, a, n down the "na" edges)
tree.contains("nab") -> False (no "b" after "na")
`,
  implementation: `class SuffixTreeNode:
    def __init__(self, start, end):
        self.children = {}
        self.suffix_link = None
        self.start = start
        # end is a one item list; every leaf shares the same list, so
        # growing all leaves by one character is a single assignment
        self.end = end


class SuffixTree:
    """Ukkonen's algorithm: builds the suffix tree of text in O(n).

    '$' is added as an end marker, so the text must not contain it.
    """

    def __init__(self, text):
        self.text = text + "$"
        self.root = SuffixTreeNode(-1, [-1])
        self.root.suffix_link = self.root
        self.leaf_end = [-1]
        # The active point says where the next insertion starts
        self.active_node = self.root
        self.active_edge = 0
        self.active_length = 0
        self.remaining = 0  # Suffixes still waiting to be inserted
        self.build()

    def edge_length(self, node):
        return node.end[0] - node.start + 1

    def build(self):
        for pos in range(len(self.text)):
            self.extend(pos)

    def extend(self, pos):
        self.leaf_end[0] = pos  # Rule 1: every leaf grows by one character
        self.remaining += 1
        last_new_node = None

        while self.remaining > 0:
            if self.active_length == 0:
                self.active_edge = pos
            edge_char = self.text[self.active_edge]

            if edge_char not in self.active_node.children:
                # Rule 2: no edge starts with this character, so add a leaf
                self.active_node.children[edge_char] = SuffixTreeNode(pos, self.leaf_end)
                if last_new_node is not None:
                    last_new_node.suffix_link = self.active_node
                    last_new_node = None
            else:
                nxt = self.active_node.children[edge_char]
                length = self.edge_length(nxt)
                if self.active_length >= length:
                    # Walk down: the active point is past the end of this edge
                    self.active_edge += length
                    self.active_length -= length
                    self.active_node = nxt
                    continue
                if self.text[nxt.start + self.active_length] == self.text[pos]:
                    # Rule 3: the character is already there; stop for this phase
                    if last_new_node is not None and self.active_node is not self.root:
                        last_new_node.suffix_link = self.active_node
                    self.active_length += 1
                    break
                # Rule 2 in the middle of an edge: split it and add a leaf
                split = SuffixTreeNode(nxt.start, [nxt.start + self.active_length - 1])
                split.suffix_link = self.root
                self.active_node.children[edge_char] = split
                split.children[self.text[pos]] = SuffixTreeNode(pos, self.leaf_end)
                nxt.start += self.active_length
                split.children[self.text[nxt.start]] = nxt
                if last_new_node is not None:
                    last_new_node.suffix_link = split
                last_new_node = split

            self.remaining -= 1
            if self.active_node is self.root and self.active_length > 0:
                self.active_length -= 1
                self.active_edge = pos - self.remaining + 1
            elif self.active_node is not self.root:
                self.active_node = self.active_node.suffix_link

    def contains(self, pattern):
        """True if pattern is a substring of the text: O(len(pattern))."""
        node, i = self.root, 0
        while i < len(pattern):
            child = node.children.get(pattern[i])
            if child is None:
                return False
            j = child.start
            while j <= child.end[0] and i < len(pattern):
                if self.text[j] != pattern[i]:
                    return False
                i += 1
                j += 1
            node = child
        return True


tree = SuffixTree("banana")
print(sorted(tree.root.children))  # ['$', 'a', 'b', 'n']
print(tree.contains("nan"), tree.contains("nab"))  # True False
`,
  category: "String",
  keySteps: [
    "Initialize the suffix tree structure",
    "Implement Ukkonen's algorithm for linear-time construction",
    "Handle active point updates during construction",
    "Manage suffix links for efficient traversal",
    "Compress the tree for optimal space usage",
  ],
};

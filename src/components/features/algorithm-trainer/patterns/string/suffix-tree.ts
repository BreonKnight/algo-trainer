import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const suffixTreePattern: AlgorithmPattern = {
  title: "Suffix Tree",
  description:
    "Builds the suffix tree of a string (a compressed trie of all its suffixes) with Ukkonen's algorithm in O(n) time. contains checks whether a pattern is a substring in O(m) for a pattern of length m. A '$' end marker is appended, so the text must not contain '$'.",
  timeComplexity: "O(n) construction time",
  spaceComplexity: "O(n)",
  pseudocode: `// Ukkonen's algorithm. An edge is text[node.start..node.end]; all leaves share one end
// value leaf_end, so growing every leaf by one character is a single assignment.
SUFFIX-TREE(text)
    T.text ← text + "$"                     // "$" must not occur in text
    T.root ← new node with start = -1
    T.root.suffix_link ← T.root
    active_node ← T.root
    active_edge ← 0
    active_length ← 0
    remaining ← 0                           // suffixes still waiting to be inserted
    for pos ← 0 to length(T.text) - 1
        EXTEND(T, pos)
    return T

EDGE-LENGTH(node)
    return node.end - node.start + 1

EXTEND(T, pos)
    leaf_end ← pos                          // rule 1: every leaf grows by one character
    remaining ← remaining + 1
    last_new_node ← NIL
    while remaining > 0
        if active_length = 0
            active_edge ← pos
        c ← text[active_edge]
        if active_node has no child for c
            active_node.children[c] ← new leaf starting at pos      // rule 2
            if last_new_node ≠ NIL
                last_new_node.suffix_link ← active_node
                last_new_node ← NIL
        else
            next ← active_node.children[c]
            if active_length ≥ EDGE-LENGTH(next)                    // walk down
                active_edge ← active_edge + EDGE-LENGTH(next)
                active_length ← active_length - EDGE-LENGTH(next)
                active_node ← next
                continue
            if text[next.start + active_length] = text[pos]         // rule 3
                if last_new_node ≠ NIL and active_node ≠ T.root
                    last_new_node.suffix_link ← active_node
                active_length ← active_length + 1
                break                       // this phase is done
            // rule 2 inside an edge: split it and hang a new leaf
            split ← new node for text[next.start..next.start + active_length - 1]
            split.suffix_link ← T.root
            active_node.children[c] ← split
            split.children[text[pos]] ← new leaf starting at pos
            next.start ← next.start + active_length
            split.children[text[next.start]] ← next
            if last_new_node ≠ NIL
                last_new_node.suffix_link ← split
            last_new_node ← split
        remaining ← remaining - 1
        if active_node = T.root and active_length > 0
            active_length ← active_length - 1
            active_edge ← pos - remaining + 1
        else if active_node ≠ T.root
            active_node ← active_node.suffix_link

// Follow edges from the root, matching pattern character by character
CONTAINS(T, pattern)
    node ← T.root
    i ← 0
    while i < length(pattern)
        child ← node.children[pattern[i]]
        if child = NIL
            return false
        for j ← child.start to child.end, while i < length(pattern)
            if text[j] ≠ pattern[i]
                return false
            i ← i + 1
        node ← child
    return true
`,
  example: `t = SuffixTree("banana")
sorted(t.root.children) -> ["$", "a", "b", "n"]
  The tree is built for "banana$". Edge labels, one per line:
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

t.contains("nan") -> True  (walk the "na" edge, then the "na$" edge)
t.contains("nab") -> False  (after "na" the next character is "n" or "$", never "b")
t.contains("banana") -> True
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
    'Append "$" so every suffix ends at a leaf',
    "Each phase adds one character: every leaf grows at once through the shared leaf_end",
    "Insert the waiting suffixes from the active point: add a leaf, or split an edge and add a leaf",
    "Stop the phase early when the character is already on the path (rule 3)",
    "Use suffix links to jump to the next shorter suffix instead of starting from the root",
    "Search by walking edges from the root, comparing one character at a time",
  ],
  procedures: {
    "SUFFIX-TREE": "SuffixTree",
    "EDGE-LENGTH": "edge_length",
    EXTEND: "extend",
    CONTAINS: "contains",
  },
};

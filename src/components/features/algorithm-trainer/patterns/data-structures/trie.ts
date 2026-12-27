import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const triePattern: AlgorithmPattern = {
  title: "Trie Data Structure",
  description:
    "A tree-like data structure used to store a dynamic set of strings, commonly used for efficient prefix-based operations.",
  timeComplexity: "O(m) for insertion and search, where m is the length of the string",
  spaceComplexity: "O(L), where L is the total number of characters in all inserted words",
  pseudocode: `// Each node has a map children (character → node) and a flag end that marks a complete word
TRIE()
    root ← new node with no children and end ← false

INSERT(word)
    node ← root
    for each character c in word
        if c not in node.children
            node.children[c] ← new node
        node ← node.children[c]
    node.end ← true

SEARCH(word)
    node ← root
    for each character c in word
        if c not in node.children
            return false
        node ← node.children[c]
    return node.end                     // the path may exist without a word ending here

DELETE(word)
    DELETE-HELPER(root, word, 0)

// Returns true when the caller should remove its link to node
DELETE-HELPER(node, word, depth)
    if depth = length(word)
        if not node.end
            return false                // word was never stored
        node.end ← false
        return node has no children
    c ← word[depth]
    if c not in node.children
        return false
    if DELETE-HELPER(node.children[c], word, depth + 1)
        remove c from node.children
        return not node.end and node has no children
    return false
`,
  keySteps: [
    "Each node maps a character to a child node and has a flag that marks the end of a word",
    "Insert walks the characters, creating missing children, and sets the flag on the last node",
    "Search walks the characters and fails on a missing child; it succeeds only if the last node has the flag",
    "Delete clears the flag, then removes nodes on the way back up while they have no children and end no other word",
  ],
  procedures: {
    TRIE: "Trie",
    INSERT: "insert",
    SEARCH: "search",
    DELETE: "delete",
    "DELETE-HELPER": "delete_helper",
  },
  example: `trie = Trie()
trie.insert("cat")
trie.insert("car")
trie.insert("dog")
  Insert "cat", "car", "dog":

          root
         /    \\
        c      d
        |      |
        a      o
       / \\     |
      t*  r*   g*

  * marks a node where a word ends (isEndOfWord).
  "cat" and "car" share the path c -> a, then split.

trie.search("cat") -> True
trie.search("car") -> True
trie.search("dog") -> True
trie.search("ca") -> False
  the path c -> a exists, but no word ends at "a"
trie.search("cats") -> False
  there is no "s" under "t"

trie.delete("car")
  the "r" node has no children, so it is removed; "a" still leads to "t", so it stays
trie.search("car") -> False
trie.search("cat") -> True
sorted(trie.root.children["c"].children["a"].children) -> ['t']
`,
  implementation: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.isEndOfWord = False

class Trie:
    def __init__(self):
        self.root = TrieNode()
    
    def insert(self, word):
        node = self.root
        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]
        node.isEndOfWord = True
    
    def search(self, word):
        node = self.root
        for char in word:
            if char not in node.children:
                return False
            node = node.children[char]
        return node.isEndOfWord
    
    def delete(self, word):
        def delete_helper(node, word, depth):
            if depth == len(word):
                if not node.isEndOfWord:
                    return False
                node.isEndOfWord = False
                return len(node.children) == 0
            
            char = word[depth]
            if char not in node.children:
                return False
            
            should_delete_current_node = delete_helper(node.children[char], word, depth + 1)
            
            if should_delete_current_node:
                del node.children[char]
                # Keep this node if another word ends here or passes through it
                return not node.isEndOfWord and len(node.children) == 0
            
            return False
        
        delete_helper(self.root, word, 0)`,
  category: "Data Structures",
};

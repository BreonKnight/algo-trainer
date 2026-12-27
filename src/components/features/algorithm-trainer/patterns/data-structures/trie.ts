import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const triePattern: AlgorithmPattern = {
  title: "Trie Data Structure",
  description:
    "A tree-like data structure used to store a dynamic set of strings, commonly used for efficient prefix-based operations.",
  timeComplexity: "O(m) for insertion and search, where m is the length of the string",
  spaceComplexity: "O(ALPHABET_SIZE * m * n), where n is the number of strings",
  pseudocode: `1. Define a TrieNode class with children and isEndOfWord flag\n2. Insert:\n   a. For each character in the string:\n      - If the character is not in the current node's children, create a new node\n      - Move to the child node\n   b. Mark the last node as the end of a word\n3. Search:\n   a. For each character in the string:\n      - If the character is not in the current node's children, return false\n      - Move to the child node\n   b. Return true if the last node is marked as the end of a word\n4. Delete:\n   a. Recursively delete nodes if they have no children and are not the end of a word\n   b. Mark the last node as not the end of a word`,
  example: `Insert: "cat", "car", "dog"\n\nTrie Structure:\n    root\n   /    \\\n  c      d\n /       \\\na         o\n|         \\\nt          g\n|\nr\n\nSearch: "cat" -> true\nSearch: "car" -> true\nSearch: "dog" -> true\nSearch: "ca" -> false\nSearch: "cats" -> false`,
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

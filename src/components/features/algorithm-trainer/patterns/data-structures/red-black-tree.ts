import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const redBlackTreePattern: AlgorithmPattern = {
  title: "Red-Black Tree",
  description: `
    A binary search tree that keeps itself balanced. Each node has an extra bit for color (red or black). 
    The tree maintains balance through color properties and rotations, ensuring O(log n) search and insert (this code has no delete).

    Properties:
    1. Every node is either red or black
    2. The root is black
    3. All leaves (NIL) are black
    4. If a node is red, both its children are black
    5. Every path from a node to its descendant leaves contains the same number of black nodes
  `,
  timeComplexity:
    "O(log n) for search and insert, where n is the number of keys; there is no delete",
  spaceComplexity: "O(n)",
  implementation: `from collections import deque

class Node:
    def __init__(self, key, color='RED'):
        self.key = key
        self.left = None
        self.right = None
        self.parent = None
        self.color = color

class RedBlackTree:
    def __init__(self):
        self.NIL = Node(None, 'BLACK')
        self.root = self.NIL

    def left_rotate(self, x):
        y = x.right
        x.right = y.left
        if y.left != self.NIL:
            y.left.parent = x
        y.parent = x.parent
        if x.parent == self.NIL:
            self.root = y
        elif x == x.parent.left:
            x.parent.left = y
        else:
            x.parent.right = y
        y.left = x
        x.parent = y

    def right_rotate(self, x):
        y = x.left
        x.left = y.right
        if y.right != self.NIL:
            y.right.parent = x
        y.parent = x.parent
        if x.parent == self.NIL:
            self.root = y
        elif x == x.parent.right:
            x.parent.right = y
        else:
            x.parent.left = y
        y.right = x
        x.parent = y

    def insert(self, key):
        z = Node(key)
        y = self.NIL
        x = self.root
        while x != self.NIL:
            y = x
            if z.key < x.key:
                x = x.left
            else:
                x = x.right
        z.parent = y
        if y == self.NIL:
            self.root = z
        elif z.key < y.key:
            y.left = z
        else:
            y.right = z
        z.left = self.NIL
        z.right = self.NIL
        z.color = 'RED'
        self.insert_fixup(z)

    def insert_fixup(self, z):
        while z.parent.color == 'RED':
            if z.parent == z.parent.parent.left:
                y = z.parent.parent.right
                if y.color == 'RED':
                    z.parent.color = 'BLACK'
                    y.color = 'BLACK'
                    z.parent.parent.color = 'RED'
                    z = z.parent.parent
                else:
                    if z == z.parent.right:
                        z = z.parent
                        self.left_rotate(z)
                    z.parent.color = 'BLACK'
                    z.parent.parent.color = 'RED'
                    self.right_rotate(z.parent.parent)
            else:
                y = z.parent.parent.left
                if y.color == 'RED':
                    z.parent.color = 'BLACK'
                    y.color = 'BLACK'
                    z.parent.parent.color = 'RED'
                    z = z.parent.parent
                else:
                    if z == z.parent.left:
                        z = z.parent
                        self.right_rotate(z)
                    z.parent.color = 'BLACK'
                    z.parent.parent.color = 'RED'
                    self.left_rotate(z.parent.parent)
        self.root.color = 'BLACK'

    def search(self, key):
        x = self.root
        while x != self.NIL and key != x.key:
            if key < x.key:
                x = x.left
            else:
                x = x.right
        return x

    def inorder_traversal(self, node=None):
        if node is None:
            node = self.root
        if node != self.NIL:
            self.inorder_traversal(node.left)
            print(f"Key: {node.key}, Color: {node.color}")
            self.inorder_traversal(node.right)

    def level_order_traversal(self):
        if self.root == self.NIL:
            return []
        
        result = []
        queue = deque([self.root])
        
        while queue:
            level_size = len(queue)
            current_level = []
            
            for _ in range(level_size):
                node = queue.popleft()
                current_level.append({
                    'key': node.key,
                    'color': node.color
                })
                
                if node.left != self.NIL:
                    queue.append(node.left)
                if node.right != self.NIL:
                    queue.append(node.right)
            
            result.append(current_level)
        
        return result`,
  example: `rbt = RedBlackTree()
rbt.insert(10)
rbt.insert(20)
rbt.level_order_traversal() -> [[{'key': 10, 'color': 'BLACK'}], [{'key': 20, 'color': 'RED'}]]
  10 becomes the BLACK root; 20 goes right and stays RED

rbt.insert(30)
rbt.level_order_traversal() -> [[{'key': 20, 'color': 'BLACK'}], [{'key': 10, 'color': 'RED'}, {'key': 30, 'color': 'RED'}]]
  30 is the right child of RED 20 and its uncle is T.nil (BLACK): case 3
  20 turns BLACK, 10 turns RED, and LEFT-ROTATE(10) makes 20 the root

rbt.insert(15)
rbt.level_order_traversal() -> [[{'key': 20, 'color': 'BLACK'}], [{'key': 10, 'color': 'BLACK'}, {'key': 30, 'color': 'BLACK'}], [{'key': 15, 'color': 'RED'}]]
  15 sits under RED 10 and its uncle 30 is RED: case 1
  10 and 30 turn BLACK, 20 turns RED, then the root is painted BLACK again

rbt.insert(25)
rbt.level_order_traversal() -> [[{'key': 20, 'color': 'BLACK'}], [{'key': 10, 'color': 'BLACK'}, {'key': 30, 'color': 'BLACK'}], [{'key': 15, 'color': 'RED'}, {'key': 25, 'color': 'RED'}]]
  25 has a BLACK parent (30), so no fixup is needed

rbt.search(20).key -> 20
rbt.search(99) is rbt.NIL -> True
`,
  pseudocode: `// T.nil is one shared BLACK sentinel used for every missing child and for the root's parent
RB-INSERT(T, key)
    z ← new node with z.key ← key
    y ← T.nil
    x ← T.root
    while x ≠ T.nil                     // ordinary BST descent
        y ← x
        if z.key < x.key
            x ← x.left
        else x ← x.right
    z.p ← y
    if y = T.nil
        T.root ← z
    else if z.key < y.key
        y.left ← z
    else y.right ← z
    z.left ← T.nil
    z.right ← T.nil
    z.color ← RED
    RB-INSERT-FIXUP(T, z)

RB-INSERT-FIXUP(T, z)
    while z.p.color = RED               // two reds in a row
        if z.p = z.p.p.left
            y ← z.p.p.right             // uncle
            if y.color = RED            // case 1: recolor and move up
                z.p.color ← BLACK
                y.color ← BLACK
                z.p.p.color ← RED
                z ← z.p.p
            else
                if z = z.p.right        // case 2: turn into case 3
                    z ← z.p
                    LEFT-ROTATE(T, z)
                z.p.color ← BLACK       // case 3: recolor and rotate
                z.p.p.color ← RED
                RIGHT-ROTATE(T, z.p.p)
        else
            // same as above with left and right exchanged
    T.root.color ← BLACK

LEFT-ROTATE(T, x)
    y ← x.right
    x.right ← y.left
    if y.left ≠ T.nil
        y.left.p ← x
    y.p ← x.p
    if x.p = T.nil
        T.root ← y
    else if x = x.p.left
        x.p.left ← y
    else x.p.right ← y
    y.left ← x
    x.p ← y

// mirror image of LEFT-ROTATE
RIGHT-ROTATE(T, x)
    y ← x.left
    x.left ← y.right
    if y.right ≠ T.nil
        y.right.p ← x
    y.p ← x.p
    if x.p = T.nil
        T.root ← y
    else if x = x.p.right
        x.p.right ← y
    else x.p.left ← y
    y.right ← x
    x.p ← y

RB-SEARCH(T, key)
    x ← T.root
    while x ≠ T.nil and key ≠ x.key
        if key < x.key
            x ← x.left
        else x ← x.right
    return x                            // T.nil when key is absent
`,
  keySteps: [
    "Insert the key with an ordinary BST descent and color the new node RED",
    "While the new node's parent is RED, look at the uncle",
    "RED uncle: recolor parent and uncle BLACK, grandparent RED, and continue from the grandparent",
    "BLACK uncle: rotate so the node lines up with its parent, then recolor and rotate at the grandparent",
    "Paint the root BLACK at the end",
  ],
  procedures: {
    "RB-INSERT": "insert",
    "RB-INSERT-FIXUP": "insert_fixup",
    "LEFT-ROTATE": "left_rotate",
    "RIGHT-ROTATE": "right_rotate",
    "RB-SEARCH": "search",
  },
  category: "Data Structures",
};

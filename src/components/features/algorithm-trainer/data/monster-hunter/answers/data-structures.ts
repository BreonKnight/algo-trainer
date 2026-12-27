import type { MonsterHunterAnswer } from "./types";

export const dataStructuresAnswers: Record<string, MonsterHunterAnswer> = {
  "Binary Search Tree": {
    aliases: { Node: "HunterEntry", BST: "RankRegistry" },
    implementation: `class HunterEntry:
    """One filed hunter rank, with lower ranks to the left and equal or higher to the right."""
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

class RankRegistry:
    """The guild's rank registry: a binary search tree that never rebalances."""
    def __init__(self):
        self.root = None

    def insert(self, value):
        if not self.root:
            self.root = HunterEntry(value)
            return

        def _insert(entry, value):
            if value < entry.value:
                if entry.left is None:
                    entry.left = HunterEntry(value)
                else:
                    _insert(entry.left, value)
            else:
                if entry.right is None:
                    entry.right = HunterEntry(value)
                else:
                    _insert(entry.right, value)

        _insert(self.root, value)

    def search(self, value):
        def _search(entry, value):
            if entry is None or entry.value == value:
                return entry
            if value < entry.value:
                return _search(entry.left, value)
            return _search(entry.right, value)

        return _search(self.root, value)

    def min(self):
        if not self.root:
            return None

        entry = self.root
        while entry.left:
            entry = entry.left
        return entry.value

    def max(self):
        if not self.root:
            return None

        entry = self.root
        while entry.right:
            entry = entry.right
        return entry.value

    def delete(self, value):
        def _lowest_entry(entry):
            current = entry
            while current.left:
                current = current.left
            return current

        def _delete(entry, value):
            if not entry:
                return entry

            if value < entry.value:
                entry.left = _delete(entry.left, value)
            elif value > entry.value:
                entry.right = _delete(entry.right, value)
            else:
                if not entry.left:
                    return entry.right
                elif not entry.right:
                    return entry.left

                # two branches: copy in the lowest rank of the right branch
                successor = _lowest_entry(entry.right)
                entry.value = successor.value
                entry.right = _delete(entry.right, successor.value)

            return entry

        self.root = _delete(self.root, value)
`,
    example: `registry = RankRegistry()
for v in [50, 30, 70, 20, 40, 90, 60]:
    registry.insert(v)
        50
      /    \\
     30     70
    /  \\   /  \\
   20  40 60   90

registry.search(40).value -> 40
  The search starts at 50, goes left to 30, then right to 40.
registry.search(80) -> None  (the search goes 50, 70, 90 and finds the left branch of 90 empty)
registry.min() -> 20
registry.max() -> 90

registry.delete(50)
  50 has two branches: its successor is 60, the lowest rank of the right branch
  60 is copied into the root, then 60 is deleted from the right branch
        60
      /    \\
     30     70
    /  \\      \\
   20  40      90
registry.search(60).value -> 60
registry.delete(20)
  20 is a leaf, so it is replaced by its empty right branch
registry.delete(70)
  70 has no left branch, so 90 takes its place
        60
      /    \\
     30     90
       \\
        40
registry.min() -> 30
registry.max() -> 90
`,
  },
  "AVL Tree": {
    aliases: { Node: "RankNode", AVLTree: "HunterRankLedger" },
    implementation: `class RankNode:
    def __init__(self, key):
        self.key = key
        self.left = None
        self.right = None
        self.height = 1  # A lone hunter rank has height 1


class HunterRankLedger:
    def __init__(self):
        self.root = None

    # Height and balance come from the stored heights, so each is O(1)
    def height(self, node):
        return node.height if node else 0

    def balance(self, node):
        return self.height(node.left) - self.height(node.right) if node else 0

    def update(self, node):
        node.height = 1 + max(self.height(node.left), self.height(node.right))

    def rotate_right(self, y):
        x = y.left
        y.left = x.right
        x.right = y
        self.update(y)
        self.update(x)
        return x

    def rotate_left(self, x):
        y = x.right
        x.right = y.left
        y.left = x
        self.update(x)
        self.update(y)
        return y

    def rebalance(self, node):
        self.update(node)
        balance = self.balance(node)
        if balance > 1:  # Leans left
            if self.balance(node.left) < 0:  # Left right shape
                node.left = self.rotate_left(node.left)
            return self.rotate_right(node)  # Left left shape
        if balance < -1:  # Leans right
            if self.balance(node.right) > 0:  # Right left shape
                node.right = self.rotate_right(node.right)
            return self.rotate_left(node)  # Right right shape
        return node

    def insert(self, key):
        self.root = self._insert(self.root, key)

    def _insert(self, node, key):
        if node is None:
            return RankNode(key)
        if key < node.key:
            node.left = self._insert(node.left, key)
        elif key > node.key:
            node.right = self._insert(node.right, key)
        else:
            return node  # This rank is already in the ledger
        return self.rebalance(node)

    def delete(self, key):
        self.root = self._delete(self.root, key)

    def _delete(self, node, key):
        if node is None:
            return None
        if key < node.key:
            node.left = self._delete(node.left, key)
        elif key > node.key:
            node.right = self._delete(node.right, key)
        else:
            if node.left is None:
                return node.right
            if node.right is None:
                return node.left
            # Two children: copy in the next higher rank, then delete it below
            successor = node.right
            while successor.left:
                successor = successor.left
            node.key = successor.key
            node.right = self._delete(node.right, successor.key)
        # Every entry on the way back up may need rebalancing
        return self.rebalance(node)

    def search(self, key):
        node = self.root
        while node and node.key != key:
            node = node.left if key < node.key else node.right
        return node

    def inorder(self):
        ranks = []

        def walk(node):
            if node:
                walk(node.left)
                ranks.append(node.key)
                walk(node.right)

        walk(self.root)
        return ranks


ledger = HunterRankLedger()
for rank in [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]:
    ledger.insert(rank)
print(ledger.root.key)  # 40
print(ledger.root.height)  # 4
ledger.delete(40)
print(ledger.inorder())  # [10, 20, 30, 50, 60, 70, 80, 90, 100]
`,
    example: `ledger = HunterRankLedger()
for rank in [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]:
    ledger.insert(rank)
  Hunters arrive in rank order, which only ever makes entries lean right, so every fix is a single left rotation:
    insert 30   rotate left at 10
    insert 50   rotate left at 30
    insert 60   rotate left at 20
    insert 70   rotate left at 50
    insert 90   rotate left at 70
    insert 100  rotate left at 60
  The ledger ends with height 4 instead of a chain of height 10:

              40
           /      \\
         20        80
        /  \\      /  \\
      10   30   60    90
               /  \\     \\
              50  70    100

ledger.search(40).key -> 40
ledger.balance(ledger.root) -> -1  (left height 2, right height 3)
ledger.height(ledger.root) -> 4

ledger.delete(40)
  Rank 40 has two children, so the next higher rank 50 is copied into the root
  and 50 is deleted from the right subtree; no entry goes out of balance
ledger.search(40) -> None
ledger.search(50).height -> 4  (50 is now the root)
ledger.inorder() -> [10, 20, 30, 50, 60, 70, 80, 90, 100]

zigzag = HunterRankLedger()
for rank in [30, 10, 20]:
    zigzag.insert(rank)
  After rank 20 is added, 30 has balance +2 and its left child 10 leans right
  (left right shape): rotate left at 10, then rotate right at 30
zigzag.inorder() -> [10, 20, 30]
zigzag.search(20).height -> 2  (20 is the new root with children 10 and 30)
`,
  },
  "B Tree": {
    aliases: { BTreeNode: "ArchiveShelf", BTree: "ShelfArchive" },
    implementation: `class ArchiveShelf:
    def __init__(self, t, leaf):
        self.t = t  # Minimum degree: every shelf but the root holds t - 1 to 2t - 1 records
        self.leaf = leaf
        self.keys = []
        self.children = []

    def search(self, k):
        i = 0
        while i < len(self.keys) and k > self.keys[i]:
            i += 1
        if i < len(self.keys) and self.keys[i] == k:
            return self, i
        if self.leaf:
            return None
        return self.children[i].search(k)

    def split_child(self, i, y):
        # y is the full shelf at index i; its middle record moves up onto this shelf
        t = self.t
        z = ArchiveShelf(t, y.leaf)
        middle = y.keys[t - 1]
        z.keys = y.keys[t:]
        y.keys = y.keys[: t - 1]
        if not y.leaf:
            z.children = y.children[t:]
            y.children = y.children[:t]
        self.keys.insert(i, middle)
        self.children.insert(i + 1, z)

    def insert_non_full(self, k):
        i = len(self.keys) - 1
        if self.leaf:
            while i >= 0 and self.keys[i] > k:
                i -= 1
            self.keys.insert(i + 1, k)
            return
        while i >= 0 and self.keys[i] > k:
            i -= 1
        i += 1
        if len(self.children[i].keys) == 2 * self.t - 1:
            self.split_child(i, self.children[i])
            if k > self.keys[i]:
                i += 1
        self.children[i].insert_non_full(k)


class ShelfArchive:
    def __init__(self, t):
        self.t = t
        self.root = ArchiveShelf(t, True)

    def search(self, k):
        return self.root.search(k)

    def insert(self, k):
        if len(self.root.keys) == 2 * self.t - 1:
            # A full root shelf splits, which is the only way the archive gets taller
            s = ArchiveShelf(self.t, False)
            s.children.append(self.root)
            s.split_child(0, self.root)
            self.root = s
        self.root.insert_non_full(k)


archive = ShelfArchive(2)
for record in [10, 20, 5, 6, 12, 30, 7, 17]:
    archive.insert(record)
print(archive.root.keys)  # [10, 20]
print([shelf.keys for shelf in archive.root.children])  # [[5, 6, 7], [12, 17], [30]]
print(archive.search(12) is not None, archive.search(13) is not None)  # True False
`,
    example: `archive = ShelfArchive(2)
  Minimum degree 2: each shelf holds 1 to 3 quest records
for record in [10, 20, 5]:
    archive.insert(record)
archive.root.keys -> [5, 10, 20]
  the root shelf is now full

archive.insert(6)
  the full root splits before inserting: 10 moves up onto a new root shelf
archive.root.keys -> [10]
[shelf.keys for shelf in archive.root.children] -> [[5, 6], [20]]

for record in [12, 30, 7]:
    archive.insert(record)
[shelf.keys for shelf in archive.root.children] -> [[5, 6, 7], [12, 20, 30]]

archive.insert(17)
  on the way down, the full shelf [12, 20, 30] splits first and 20 moves up
  17 > 10 and 17 < 20, so it lands on [12]
archive.root.keys -> [10, 20]
[shelf.keys for shelf in archive.root.children] -> [[5, 6, 7], [12, 17], [30]]

archive.search(12)[0].keys -> [12, 17]
archive.search(12)[1] -> 0
archive.search(13) -> None
`,
  },
  "Red-Black Tree": {
    aliases: { Node: "LedgerEntry", RedBlackTree: "ColorTaggedLedger" },
    implementation: `from collections import deque

class LedgerEntry:
    """One ledger entry, tagged RED or BLACK."""
    def __init__(self, key, color='RED'):
        self.key = key
        self.left = None
        self.right = None
        self.parent = None
        self.color = color

class ColorTaggedLedger:
    """A red black tree guild ledger: no red entry has a red child, and every
    path down holds the same number of black entries. Insert and search only."""
    def __init__(self):
        self.NIL = LedgerEntry(None, 'BLACK')  # the shared black empty slot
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
        # file the new entry as in a plain search tree, then repair the tags
        z = LedgerEntry(key)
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
                y = z.parent.parent.right  # the uncle
                if y.color == 'RED':
                    # red uncle: recolor and move up
                    z.parent.color = 'BLACK'
                    y.color = 'BLACK'
                    z.parent.parent.color = 'RED'
                    z = z.parent.parent
                else:
                    # black uncle: one or two rotations
                    if z == z.parent.right:
                        z = z.parent
                        self.left_rotate(z)
                    z.parent.color = 'BLACK'
                    z.parent.parent.color = 'RED'
                    self.right_rotate(z.parent.parent)
            else:
                y = z.parent.parent.left  # the uncle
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
                entry = queue.popleft()
                current_level.append({
                    'key': entry.key,
                    'color': entry.color
                })

                if entry.left != self.NIL:
                    queue.append(entry.left)
                if entry.right != self.NIL:
                    queue.append(entry.right)

            result.append(current_level)

        return result
`,
    example: `ledger = ColorTaggedLedger()
ledger.insert(10)
ledger.insert(20)
ledger.level_order_traversal() -> [[{'key': 10, 'color': 'BLACK'}], [{'key': 20, 'color': 'RED'}]]
  10 becomes the BLACK root; 20 goes right and stays RED

ledger.insert(30)
ledger.level_order_traversal() -> [[{'key': 20, 'color': 'BLACK'}], [{'key': 10, 'color': 'RED'}, {'key': 30, 'color': 'RED'}]]
  30 is the right child of RED 20 and its uncle is NIL (BLACK), in a straight line
  20 turns BLACK, 10 turns RED, and a left rotation at 10 makes 20 the root

ledger.insert(15)
ledger.level_order_traversal() -> [[{'key': 20, 'color': 'BLACK'}], [{'key': 10, 'color': 'BLACK'}, {'key': 30, 'color': 'BLACK'}], [{'key': 15, 'color': 'RED'}]]
  15 sits under RED 10 and its uncle 30 is RED
  10 and 30 turn BLACK, 20 turns RED, then the root is painted BLACK again

ledger.insert(25)
ledger.level_order_traversal() -> [[{'key': 20, 'color': 'BLACK'}], [{'key': 10, 'color': 'BLACK'}, {'key': 30, 'color': 'BLACK'}], [{'key': 15, 'color': 'RED'}, {'key': 25, 'color': 'RED'}]]
  25 has a BLACK parent (30), so no repair is needed

ledger.search(20).key -> 20
ledger.search(99) is ledger.NIL -> True
`,
  },
  "Fenwick Tree": {
    aliases: { FenwickTree: "SeasonHaulTally" },
    implementation: `class SeasonHaulTally:
    """tree[i] holds the haul of the last (i & -i) days ending at day i."""

    def __init__(self, size):
        self.size = size
        self.tree = [0] * (size + 1)

    def update(self, i, delta):
        # Days start at 1: day 0 would never move forward (0 & -0 is 0)
        if not 1 <= i <= self.size:
            raise IndexError("position must be between 1 and size")
        while i <= self.size:
            self.tree[i] += delta
            i += i & -i

    def query(self, i):
        haul = 0  # Total haul from day 1 through day i
        while i > 0:
            haul += self.tree[i]
            i -= i & -i
        return haul

    def range_query(self, l, r):
        return self.query(r) - self.query(l - 1)
`,
    example: `tally = SeasonHaulTally(8)
  hauls logged on days 1..5: [3, 2, 5, 1, 4]
tally.update(1, 3)
  touches tree[1], tree[2], tree[4], tree[8]
tally.update(2, 2)
  touches tree[2], tree[4], tree[8]
tally.update(3, 5)
  touches tree[3], then day 4 (3 + 1), then day 8 (4 + 4)
tally.update(4, 1)
tally.update(5, 4)
tally.tree -> [0, 3, 5, 5, 11, 4, 4, 0, 15]
  tree[2] = 3 + 2, tree[4] = 3 + 2 + 5 + 1, tree[0] is unused

tally.query(5) -> 15
  i = 5 adds tree[5] = 4, then i = 4 adds tree[4] = 11, then i = 0 stops
tally.range_query(3, 5) -> 10
  the haul for days 3 to 5 is query(5) - query(2) = 15 - 5

tally.update(3, -5)
  day 3 drops from 5 to 0
tally.query(8) -> 10
`,
  },
  "Segment Tree": {
    aliases: { SegmentTree: "ZoneMaterialTree" },
    implementation: `class ZoneMaterialTree:
    """Material totals over ranges of zones: O(log n) range query and single zone update."""

    def __init__(self, data):
        self.data = list(data)
        self.size = len(data)
        # Root at index 1, children of v at 2v and 2v + 1
        self.tree = [0] * (4 * self.size)
        if self.size:
            self.build(1, 0, self.size - 1)

    def build(self, node, start, end):
        if start == end:
            self.tree[node] = self.data[start]
            return

        mid = (start + end) // 2
        self.build(2 * node, start, mid)
        self.build(2 * node + 1, mid + 1, end)
        self.tree[node] = self.tree[2 * node] + self.tree[2 * node + 1]

    def update(self, i, value):
        self.update_helper(1, 0, self.size - 1, i, value)

    def update_helper(self, node, start, end, i, value):
        if start == end:
            self.data[i] = value
            self.tree[node] = value
            return

        mid = (start + end) // 2
        if i <= mid:
            self.update_helper(2 * node, start, mid, i, value)
        else:
            self.update_helper(2 * node + 1, mid + 1, end, i, value)
        # Recount this stretch of zones on the way back up
        self.tree[node] = self.tree[2 * node] + self.tree[2 * node + 1]

    def query(self, l, r):
        return self.query_helper(1, 0, self.size - 1, l, r)

    def query_helper(self, node, start, end, l, r):
        # No overlap with the zones asked for
        if r < start or end < l:
            return 0
        # This stretch lies fully inside the range
        if l <= start and end <= r:
            return self.tree[node]

        mid = (start + end) // 2
        left_haul = self.query_helper(2 * node, start, mid, l, r)
        right_haul = self.query_helper(2 * node + 1, mid + 1, end, l, r)
        return left_haul + right_haul`,
    example: `route = ZoneMaterialTree([2, 5, 1, 4])
route.tree[1:8] -> [12, 7, 5, 2, 5, 1, 4]
  node 1 zones [0,3] = 12, node 2 [0,1] = 7, node 3 [2,3] = 5
  node 4 [0,0] = 2, node 5 [1,1] = 5, node 6 [2,2] = 1, node 7 [3,3] = 4

route.query(1, 2) -> 6
  node 1 [0,3] partial, split
    node 2 [0,1] partial: node 4 zone 0 has no overlap (0), node 5 zone 1 is inside (5)
    node 3 [2,3] partial: node 6 zone 2 is inside (1), node 7 zone 3 has no overlap (0)
  total 5 + 1 = 6

route.update(2, 6)
  the leaf for zone 2 becomes 6, then its parent becomes 10 and the root 17
route.tree[3] -> 10
route.tree[1] -> 17
route.query(0, 3) -> 17
route.query(2, 3) -> 10
`,
  },
  "Suffix Tree": {
    aliases: { SuffixTreeNode: "LogNode", SuffixTree: "ExpeditionLogArchive" },
    implementation: `class LogNode:
    def __init__(self, start, end):
        self.children = {}
        self.suffix_link = None
        self.start = start
        # end is a one item list; every leaf shares the same list, so
        # growing all leaves by one character is a single assignment
        self.end = end


class ExpeditionLogArchive:
    """Ukkonen's algorithm: builds the suffix tree of an expedition log in O(n).

    '$' is added as an end marker, so the log must not contain it.
    """

    def __init__(self, text):
        self.text = text + "$"
        self.root = LogNode(-1, [-1])
        self.root.suffix_link = self.root
        self.leaf_end = [-1]
        # The active point says where the next insertion starts
        self.active_node = self.root
        self.active_edge = 0
        self.active_length = 0
        self.remaining = 0  # Suffixes of the log still waiting to be filed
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
                self.active_node.children[edge_char] = LogNode(pos, self.leaf_end)
                if last_new_node is not None:
                    last_new_node.suffix_link = self.active_node
                    last_new_node = None
            else:
                trail = self.active_node.children[edge_char]
                length = self.edge_length(trail)
                if self.active_length >= length:
                    # Walk down: the active point is past the end of this edge
                    self.active_edge += length
                    self.active_length -= length
                    self.active_node = trail
                    continue
                if self.text[trail.start + self.active_length] == self.text[pos]:
                    # Rule 3: the character is already filed; stop for this phase
                    if last_new_node is not None and self.active_node is not self.root:
                        last_new_node.suffix_link = self.active_node
                    self.active_length += 1
                    break
                # Rule 2 in the middle of an edge: split it and add a leaf
                fork = LogNode(trail.start, [trail.start + self.active_length - 1])
                fork.suffix_link = self.root
                self.active_node.children[edge_char] = fork
                fork.children[self.text[pos]] = LogNode(pos, self.leaf_end)
                trail.start += self.active_length
                fork.children[self.text[trail.start]] = trail
                if last_new_node is not None:
                    last_new_node.suffix_link = fork
                last_new_node = fork

            self.remaining -= 1
            if self.active_node is self.root and self.active_length > 0:
                self.active_length -= 1
                self.active_edge = pos - self.remaining + 1
            elif self.active_node is not self.root:
                self.active_node = self.active_node.suffix_link

    def contains(self, pattern):
        """True if the phrase appears in the log: O(len(pattern))."""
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


archive = ExpeditionLogArchive("abcab")
print(sorted(archive.root.children))  # ['$', 'a', 'b', 'c']
print(archive.contains("cab"), archive.contains("cb"))  # True False`,
    example: `log = ExpeditionLogArchive("abcab")
sorted(log.root.children) -> ["$", "a", "b", "c"]
  The archive is built for "abcab$". Edge labels, one per line:
  (root)
  ├── $
  ├── ab
  │   ├── $
  │   └── cab$
  ├── b
  │   ├── $
  │   └── cab$
  └── cab$

  Phases a, b and c each add a leaf at the root. The second a is already on the
  root's a edge, so that phase stops early; b extends the same match. At $ the ab
  edge is split, the suffix link leads to the b edge, which is split the same way,
  and a $ leaf is added at the root.
  Each of the 6 leaves is one suffix: abcab$, bcab$, cab$, ab$, b$, $

log.contains("cab") -> True  (walk down the cab$ edge)
log.contains("cb") -> False  (after c the next character is a, never b)
log.contains("abcab") -> True
`,
  },
  "Hash Table": {
    aliases: { HashTable: "ItemBoxDrawers" },
    implementation: `class ItemBoxDrawers:
    """Materials hashed into a fixed number of drawers; each drawer chains [key, value] pairs."""

    def __init__(self, size=1024):
        if size <= 0:
            raise ValueError("size must be positive")
        self.size = size
        self.table = [[] for _ in range(size)]

    def _hash(self, key):
        return hash(key) % self.size  # Which drawer

    def put(self, key, value):
        drawer = self._hash(key)
        for item in self.table[drawer]:
            if item[0] == key:
                item[1] = value  # Same material, new count
                return
        self.table[drawer].append([key, value])

    def get(self, key):
        drawer = self._hash(key)
        for item in self.table[drawer]:
            if item[0] == key:
                return item[1]
        raise KeyError(key)

    def remove(self, key):
        drawer = self._hash(key)
        for i, item in enumerate(self.table[drawer]):
            if item[0] == key:
                del self.table[drawer][i]
                return
        raise KeyError(key)

    def contains(self, key):
        drawer = self._hash(key)
        return any(item[0] == key for item in self.table[drawer])
`,
    example: `box = ItemBoxDrawers(8)
  8 drawers. Small integers hash to themselves in Python, so drawer = key mod 8.
box._hash(3) -> 3
box._hash(11) -> 3
  materials 3 and 11 share drawer 3
box.put(3, "Iron Ore")
box.put(11, "Kirin Horn")
box.put(5, "Monster Bone")
box.table[3] -> [[3, 'Iron Ore'], [11, 'Kirin Horn']]
  both pairs sit side by side in drawer 3's list
box.put(11, "Tigrex Fang")
box.get(11) -> 'Tigrex Fang'
  same key, so the value is replaced, not added again
box.contains(19) -> False
  19 also maps to drawer 3, but no pair there has key 19
box.remove(3)
box.table[3] -> [[11, 'Tigrex Fang']]
box.contains(3) -> False

box.put("Rathalos Scale", 3)
box.put("Rathalos Scale", 5)
box.get("Rathalos Scale") -> 5
  String hashes are randomized on each Python run, so the drawer of "Rathalos Scale"
  changes from run to run; the result does not.
  box.remove("Lagiacrus Hide") would raise KeyError, like a dict.
`,
  },
  "Linked List": {
    aliases: { Node: "SupplyCart", LinkedList: "CartTrain" },
    implementation: `class SupplyCart:
    """One cart: its cargo and the cart hitched behind it."""
    def __init__(self, data):
        self.data = data
        self.next = None

class CartTrain:
    """Supply carts hitched in a line; the guild tracks only the lead cart."""
    def __init__(self):
        self.head = None

    def append(self, data):
        new_cart = SupplyCart(data)
        if not self.head:
            self.head = new_cart
            return
        current = self.head
        while current.next:
            current = current.next
        current.next = new_cart

    def prepend(self, data):
        new_cart = SupplyCart(data)
        new_cart.next = self.head
        self.head = new_cart

    def delete(self, data):
        # unhitch the first cart carrying this cargo
        if not self.head:
            return

        if self.head.data == data:
            self.head = self.head.next
            return

        current = self.head
        while current.next:
            if current.next.data == data:
                current.next = current.next.next
                return
            current = current.next

    def insert(self, data, position):
        if position == 0:
            self.prepend(data)
            return

        new_cart = SupplyCart(data)
        current = self.head
        for i in range(position - 1):
            if not current:
                return
            current = current.next

        # a position past the end is ignored
        if current:
            new_cart.next = current.next
            current.next = new_cart
`,
    example: `train = CartTrain()
walk = lambda cart: [cart.data] + walk(cart.next) if cart else []
  walk(cart) collects the cargo from that cart to the end of the train.
train.append("Potion")
train.append("Mega Potion")
train.prepend("Antidote")
walk(train.head) -> ["Antidote", "Potion", "Mega Potion"]
  Antidote -> Potion -> Mega Potion -> NIL
train.insert("Herb", 1)
walk(train.head) -> ["Antidote", "Herb", "Potion", "Mega Potion"]
  the walk stops at Antidote (position 0), and Herb is hitched behind it
train.delete("Potion")
walk(train.head) -> ["Antidote", "Herb", "Mega Potion"]
  Herb now points past Potion: Antidote -> Herb -> Mega Potion -> NIL
train.insert("Ration", 10)
walk(train.head) -> ["Antidote", "Herb", "Mega Potion"]
  position 10 is past the end, so nothing changes
train.delete("Dung Bomb")
walk(train.head) -> ["Antidote", "Herb", "Mega Potion"]
  no cart carries a Dung Bomb, so nothing changes
`,
  },
  "Circular Linked List": {
    aliases: { Node: "PatrolZone", CircularLinkedList: "PatrolRing" },
    implementation: `class PatrolZone:
    def __init__(self, data):
        self.data = data
        self.next = None

class PatrolRing:
    def __init__(self):
        self.head = None

    def append(self, data):
        zone = PatrolZone(data)
        if not self.head:
            self.head = zone
            zone.next = self.head
            return

        # Walk around the ring to the last zone
        current = self.head
        while current.next != self.head:
            current = current.next
        current.next = zone
        zone.next = self.head

    def prepend(self, data):
        zone = PatrolZone(data)
        if not self.head:
            self.head = zone
            zone.next = self.head
            return

        current = self.head
        while current.next != self.head:
            current = current.next
        zone.next = self.head
        current.next = zone
        self.head = zone

    def delete(self, data):
        if not self.head:
            return

        if self.head.data == data:
            # The ring had only this one zone
            if self.head.next == self.head:
                self.head = None
                return
            # Relink the last zone to the new head
            current = self.head
            while current.next != self.head:
                current = current.next
            current.next = self.head.next
            self.head = self.head.next
            return

        current = self.head
        while current.next != self.head:
            if current.next.data == data:
                current.next = current.next.next
                return
            current = current.next

    def traverse(self):
        if not self.head:
            return

        # Stop once the patrol is back at the head
        current = self.head
        while True:
            print(current.data)
            current = current.next
            if current == self.head:
                break`,
    example: `patrol = PatrolRing()
loop_once = lambda zone, head: [zone.data] + (loop_once(zone.next, head) if zone.next is not head else [])
  loop_once(head, head) collects each zone once around the ring.
patrol.append("Forest")
patrol.append("Swamp")
patrol.append("Cave")
patrol.append("Peak")
loop_once(patrol.head, patrol.head) -> ["Forest", "Swamp", "Cave", "Peak"]
  Appending Peak walks to Cave, links Cave to Peak and Peak back to Forest
patrol.prepend("Camp")
loop_once(patrol.head, patrol.head) -> ["Camp", "Forest", "Swamp", "Cave", "Peak"]
  the same walk links Peak to Camp, and Camp becomes the head
patrol.delete("Swamp")
loop_once(patrol.head, patrol.head) -> ["Camp", "Forest", "Cave", "Peak"]
patrol.delete("Camp")
loop_once(patrol.head, patrol.head) -> ["Forest", "Cave", "Peak"]
  deleting the head moves the head forward and relinks Peak to Forest
patrol.traverse()
  prints Forest, Cave, Peak, then stops when it is back at the head
solo = PatrolRing()
solo.append("Den")
solo.delete("Den")
solo.traverse()
  head is None now, so traverse prints nothing
`,
  },
  "DFS Linked List": {
    aliases: { ListNode: "TrailMarker", dfs_linked_list: "follow_marker_chain" },
    implementation: `class TrailMarker:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def follow_marker_chain(head):
    """Follow the markers from the first one, recording each value once."""
    visited = set()
    readings = []

    def scout(marker):
        if not marker or marker in visited:
            return

        visited.add(marker)
        readings.append(marker.val)
        scout(marker.next)

    scout(head)
    return readings`,
    example: `first = TrailMarker(3, TrailMarker(7, TrailMarker(1)))
  3 -> 7 -> 1

  scout(3) records 3 and calls scout(7), which records 7 and calls scout(1)
  scout(1) records 1 and calls scout(None), which returns at once

follow_marker_chain(first) -> [3, 7, 1]

first.next.next.next = first.next
  Now marker 1 points back to 7, forming a loop. The visited set stops the scout at 7.
follow_marker_chain(first) -> [3, 7, 1]
follow_marker_chain(None) -> []
`,
  },
  "BFS Linked List": {
    aliases: { ListNode: "Clearing", bfs_linked_list: "walk_single_trail" },
    implementation: `from collections import deque

class Clearing:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def walk_single_trail(head):
    """Record each clearing on the trail in order, stopping if the trail loops."""
    if not head:
        return []

    route = []
    visited = set()
    queue = deque([head])

    while queue:
        clearing = queue.popleft()
        if clearing in visited:
            continue

        visited.add(clearing)
        route.append(clearing.val)

        if clearing.next:
            queue.append(clearing.next)

    return route`,
    example: `trail = Clearing(1, Clearing(2, Clearing(3, Clearing(4, Clearing(5)))))
  1 -> 2 -> 3 -> 4 -> 5

  dequeue 1: record 1, enqueue 2
  dequeue 2: record 2, enqueue 3
  dequeue 3: record 3, enqueue 4
  dequeue 4: record 4, enqueue 5
  dequeue 5: record 5, no exit from this clearing

walk_single_trail(trail) -> [1, 2, 3, 4, 5]

looping = Clearing(1, Clearing(2, Clearing(3)))
looping.next.next.next = looping.next
  Clearing 3 now leads back to 2. After recording 3 the queue gets 2 again,
  which is already visited, so it is skipped and the walk ends.
walk_single_trail(looping) -> [1, 2, 3]
walk_single_trail(None) -> []
`,
  },
  "Doubly Linked List": {
    aliases: { Node: "SupplyCart", DoublyLinkedList: "SupplyCaravan" },
    implementation: `class SupplyCart:
    def __init__(self, data):
        self.data = data
        self.next = None  # The cart behind
        self.prev = None  # The cart ahead

class SupplyCaravan:
    def __init__(self):
        self.head = None
        self.tail = None
        self.size = 0

    def insert_at_head(self, data):
        cart = SupplyCart(data)
        if not self.head:
            self.head = self.tail = cart
        else:
            cart.next = self.head
            self.head.prev = cart
            self.head = cart
        self.size += 1

    def insert_at_tail(self, data):
        cart = SupplyCart(data)
        if not self.tail:
            self.head = self.tail = cart
        else:
            cart.prev = self.tail
            self.tail.next = cart
            self.tail = cart
        self.size += 1

    def delete_at_head(self):
        if not self.head:
            return None
        data = self.head.data
        self.head = self.head.next
        if self.head:
            self.head.prev = None
        else:
            self.tail = None  # The caravan is empty
        self.size -= 1
        return data

    def delete_at_tail(self):
        if not self.tail:
            return None
        data = self.tail.data
        self.tail = self.tail.prev
        if self.tail:
            self.tail.next = None
        else:
            self.head = None  # The caravan is empty
        self.size -= 1
        return data

    def search(self, data):
        cart = self.head
        while cart:
            if cart.data == data:
                return True
            cart = cart.next
        return False
`,
    example: `caravan = SupplyCaravan()
forward = lambda cart: [cart.data] + forward(cart.next) if cart else []
backward = lambda cart: [cart.data] + backward(cart.prev) if cart else []
  forward follows next links from a cart; backward follows prev links.
caravan.insert_at_tail("Potion")
caravan.insert_at_tail("Mega Potion")
caravan.insert_at_head("Antidote")
forward(caravan.head) -> ["Antidote", "Potion", "Mega Potion"]
backward(caravan.tail) -> ["Mega Potion", "Potion", "Antidote"]
  NIL <- Antidote <-> Potion <-> Mega Potion -> NIL, size = 3
caravan.search("Potion") -> True
caravan.search("Dung Bomb") -> False
caravan.delete_at_tail() -> "Mega Potion"
  the tail moves back to Potion, and Potion's next link is cleared
forward(caravan.head) -> ["Antidote", "Potion"]
caravan.delete_at_head() -> "Antidote"
caravan.delete_at_tail() -> "Potion"
caravan.delete_at_tail() -> None
  the caravan is empty, so head and tail are both NIL and size is 0
`,
  },
  "Fast and Slow Pointers": {
    aliases: {
      Node: "Camp",
      LinkedList: "CampChain",
      has_cycle: "chain_loops",
      find_middle: "middle_camp",
    },
    implementation: `class Camp:
    def __init__(self, data):
        self.data = data
        self.next = None

class CampChain:
    def __init__(self):
        self.head = None

    def append(self, data):
        new_camp = Camp(data)
        if not self.head:
            self.head = new_camp
            return
        current = self.head
        while current.next:
            current = current.next
        current.next = new_camp

def chain_loops(head):
    """True if the chain of camps loops back on itself."""
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True  # The scouts can only meet inside a loop
    return False

def middle_camp(head):
    """Where the slow scout stands when the fast one reaches the end."""
    if not head:
        return None
    slow = head
    fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow
`,
    example: `camps = CampChain()
for number in [1, 2, 3, 4, 5]:
    camps.append(number)

middle_camp(camps.head).data -> 3
  (slow, fast): (1, 1) -> (2, 3) -> (3, 5), and camp 5 has no next camp, so stop

even = CampChain()
for number in [1, 2, 3, 4, 5, 6]:
    even.append(number)
middle_camp(even.head).data -> 4  (slow, fast): (1, 1) -> (2, 3) -> (3, 5) -> (4, None)
  With an even count the slow scout ends on the second of the two middle camps.
chain_loops(even.head) -> False

  Now make camp 5 lead back to camp 2:
camps.head.next.next.next.next.next = camps.head.next
chain_loops(camps.head) -> True
  (slow, fast): (1, 1) -> (2, 3) -> (3, 5) -> (4, 3) -> (5, 5), and both stand at camp 5
  Do not call middle_camp on a looping chain: the fast scout never reaches the end.
`,
  },
  "Stack Implementation": {
    aliases: { Stack: "ItemPouch" },
    implementation: `class ItemPouch:
    """Last in, first out: the newest item sits on top, at the end of the list."""

    def __init__(self):
        self.items = []

    def push(self, item):
        self.items.append(item)

    def pop(self):
        if not self.isEmpty():
            return self.items.pop()
        raise IndexError("Stack is empty")

    def peek(self):
        if not self.isEmpty():
            return self.items[-1]
        raise IndexError("Stack is empty")

    def isEmpty(self):
        return len(self.items) == 0

    def size(self):
        return len(self.items)
`,
    example: `pouch = ItemPouch()
pouch.isEmpty() -> True
pouch.push("Potion")
pouch.push("Trap")
pouch.push("Flash Bomb")
  items = ["Potion", "Trap", "Flash Bomb"], and the flash bomb is on top
pouch.peek() -> 'Flash Bomb'
  peek reads the top without removing it
pouch.pop() -> 'Flash Bomb'
pouch.pop() -> 'Trap'
pouch.size() -> 1
  only the potion is left
pouch.pop() -> 'Potion'
pouch.isEmpty() -> True
  one more pop() would raise IndexError("Stack is empty")
`,
  },
  "Queue Implementation": {
    aliases: { Queue: "QuestCounterLine" },
    implementation: `from collections import deque

class QuestCounterLine:
    """Hunters served at the quest counter in arrival order (first in, first out)."""

    def __init__(self):
        self.items = deque()

    def enqueue(self, item):
        # Join the back of the line
        self.items.append(item)

    def dequeue(self):
        # Serve the hunter at the front
        if not self.isEmpty():
            return self.items.popleft()
        raise IndexError("Queue is empty")

    def front(self):
        if not self.isEmpty():
            return self.items[0]
        raise IndexError("Queue is empty")

    def isEmpty(self):
        return len(self.items) == 0

    def size(self):
        return len(self.items)
`,
    example: `line = QuestCounterLine()
line.isEmpty() -> True
line.enqueue("Aiko")
line.enqueue("Ben")
line.enqueue("Cara")
  items = ["Aiko", "Ben", "Cara"], front is Aiko
line.dequeue() -> "Aiko"
  items = ["Ben", "Cara"]
line.front() -> "Ben"
  front reads the first hunter without removing him
line.size() -> 2
line.dequeue() -> "Ben"
line.dequeue() -> "Cara"
line.isEmpty() -> True
  one more dequeue() would raise IndexError("Queue is empty")
`,
  },
  "Heap Implementation": {
    aliases: { MinHeap: "UrgentQuestHeap" },
    implementation: `class UrgentQuestHeap:
    """Quest urgencies in a min heap: a smaller number is more urgent."""

    def __init__(self):
        self.heap = []

    def parent(self, i):
        return (i - 1) // 2

    def leftChild(self, i):
        return 2 * i + 1

    def rightChild(self, i):
        return 2 * i + 2

    def swap(self, i, j):
        self.heap[i], self.heap[j] = self.heap[j], self.heap[i]

    def insert(self, key):
        # Post the quest at the end, then let it climb past less urgent parents
        self.heap.append(key)
        self._bubbleUp(len(self.heap) - 1)

    def _bubbleUp(self, i):
        parent = self.parent(i)
        if i > 0 and self.heap[i] < self.heap[parent]:
            self.swap(i, parent)
            self._bubbleUp(parent)

    def extractMin(self):
        # Hand out the most urgent quest
        if not self.heap:
            return None

        most_urgent = self.heap[0]
        self.heap[0] = self.heap[-1]
        self.heap.pop()

        if self.heap:
            self._bubbleDown(0)

        return most_urgent

    def _bubbleDown(self, i):
        min_idx = i
        left = self.leftChild(i)
        right = self.rightChild(i)

        if left < len(self.heap) and self.heap[left] < self.heap[min_idx]:
            min_idx = left

        if right < len(self.heap) and self.heap[right] < self.heap[min_idx]:
            min_idx = right

        if min_idx != i:
            self.swap(i, min_idx)
            self._bubbleDown(min_idx)

    def peek(self):
        return self.heap[0] if self.heap else None
`,
    example: `board = UrgentQuestHeap()
board.insert(5)
board.insert(3)
  urgency 3 beats its parent 5, so they swap: [3, 5]
board.insert(8)
  8 is less urgent than its parent 3, so it stays: [3, 5, 8]
board.insert(1)
  1 lands at index 3, swaps with 5 (index 1), then with 3 (index 0)

     1
   /   \\
  3     8
 /
5

board.heap -> [1, 3, 8, 5]
board.peek() -> 1
board.extractMin() -> 1
  5 moves to the root, then swaps with its more urgent child 3: [3, 5, 8]
board.heap -> [3, 5, 8]
board.extractMin() -> 3
  8 moves to the root, then swaps with 5: [5, 8]
board.extractMin() -> 5
board.extractMin() -> 8
board.extractMin() -> None  (no quests left)
board.peek() -> None
`,
  },
  "Union Find": {
    aliases: { UnionFind: "TrailRegions" },
    implementation: `class TrailRegions:
    """
    Union Find (disjoint set union) over map zones, with path compression and union by rank.
    Each region has one base camp as its root.
    Time: O(α(n)) per operation (amortized)
    Space: O(n)
    """
    def __init__(self, size):
        self.parent = [i for i in range(size)]
        self.rank = [0] * size

    def find(self, x):
        """
        Follow signposts to the base camp, posting a direct signpost on every zone passed.
        """
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]

    def union(self, x, y):
        """
        Join two regions under one base camp, using rank to keep signpost chains short.
        """
        x_camp = self.find(x)
        y_camp = self.find(y)

        if x_camp == y_camp:
            return  # Already the same region

        if self.rank[x_camp] < self.rank[y_camp]:
            self.parent[x_camp] = y_camp
        elif self.rank[x_camp] > self.rank[y_camp]:
            self.parent[y_camp] = x_camp
        else:
            self.parent[y_camp] = x_camp
            self.rank[x_camp] += 1

    def are_connected(self, x, y):
        """
        True if a trail route joins the two zones.
        """
        return self.find(x) == self.find(y)

    def get_size(self, x):
        """
        Number of zones in the region containing x.
        """
        camp = self.find(x)
        return sum(1 for i in range(len(self.parent)) if self.find(i) == camp)

    def get_sets(self):
        """
        Every region, as a list of its zones.
        """
        regions = {}
        for i in range(len(self.parent)):
            camp = self.find(i)
            if camp not in regions:
                regions[camp] = []
            regions[camp].append(i)
        return list(regions.values())`,
    example: `regions = TrailRegions(5)
regions.are_connected(0, 1) -> False
  Every zone starts as its own base camp: parent = [0, 1, 2, 3, 4]

regions.union(0, 1)
  ranks are equal, so zone 1 goes under camp 0 and rank[0] becomes 1
regions.union(2, 3)
  zone 3 goes under camp 2 and rank[2] becomes 1
regions.union(1, 3)
  find(1) = 0 and find(3) = 2 have equal rank, so camp 2 goes under 0 and rank[0] becomes 2
  parent = [0, 0, 0, 2, 4]

regions.are_connected(3, 1) -> True
  find(3) follows 3 -> 2 -> 0, and path compression repoints 3 straight at 0
regions.parent -> [0, 0, 0, 0, 4]
regions.are_connected(0, 4) -> False
  zone 4 stays alone
regions.get_size(0) -> 4
regions.get_sets() -> [[0, 1, 2, 3], [4]]
`,
  },
  "Monotonic Stack": {
    aliases: {
      next_greater_element: "next_bigger_monster",
      previous_smaller_element: "previous_smaller_monster",
    },
    implementation: `def next_bigger_monster(arr):
    """For each monster in line, the size of the next larger one to its right, or -1."""
    n = len(arr)
    result = [-1] * n
    lookout = []  # indexes still waiting for a larger monster

    for i in range(n):
        while lookout and arr[i] > arr[lookout[-1]]:
            idx = lookout.pop()
            result[idx] = arr[i]
        lookout.append(i)

    return result

def previous_smaller_monster(arr):
    """For each monster in line, the size of the previous smaller one to its left, or -1."""
    n = len(arr)
    result = [-1] * n
    lookout = []

    for i in range(n):
        # equal sizes are popped too, so only strictly smaller ones remain
        while lookout and arr[lookout[-1]] >= arr[i]:
            lookout.pop()
        if lookout:
            result[i] = arr[lookout[-1]]
        lookout.append(i)

    return result
`,
    example: `next_bigger_monster([4, 2, 2, 5, 1]) -> [5, 5, 5, -1, -1]
  The lookout stack stores indexes; sizes shown in brackets.
  i=0  size 4  stack [0](4)
  i=1  size 2  stack [0, 1](4, 2)
  i=2  size 2  not strictly greater than 2, stack [0, 1, 2](4, 2, 2)
  i=3  size 5  pop 2, 1 and 0, result[2] = result[1] = result[0] = 5
               stack [3](5)
  i=4  size 1  stack [3, 4](5, 1)
  Indexes 3 and 4 stay on the stack, so they keep -1.

previous_smaller_monster([4, 2, 2, 5, 1]) -> [-1, -1, -1, 2, -1]
  i=1  pop 4 (at least 2), stack empty, result[1] = -1
  i=2  pop the first 2 because equal sizes are popped, result[2] = -1
  i=3  top is 2 < 5, so result[3] = 2
  i=4  pop 5 and 2 (both at least 1), stack empty, result[4] = -1

next_bigger_monster([4, 5, 2, 10, 8]) -> [5, 10, 10, -1, -1]
`,
  },
  "Monotonic Queue": {
    aliases: {
      sliding_window_maximum: "largest_recent_sighting",
      sliding_window_minimum: "smallest_recent_sighting",
    },
    implementation: `from collections import deque

def largest_recent_sighting(arr, k):
    """Largest monster size among the last k sightings, after each full window."""
    reports = []
    lookout = deque()  # sighting indexes, sizes decreasing front to back

    for i in range(len(arr)):
        # Drop sightings that are older than the last k
        while lookout and lookout[0] <= i - k:
            lookout.popleft()

        # A bigger monster pushes out smaller or equal ones
        while lookout and arr[i] >= arr[lookout[-1]]:
            lookout.pop()

        lookout.append(i)

        # Report once k sightings have come in
        if i >= k - 1:
            reports.append(arr[lookout[0]])

    return reports

def smallest_recent_sighting(arr, k):
    """Smallest monster size among the last k sightings, after each full window."""
    reports = []
    lookout = deque()  # sighting indexes, sizes increasing front to back

    for i in range(len(arr)):
        # Drop sightings that are older than the last k
        while lookout and lookout[0] <= i - k:
            lookout.popleft()

        # A smaller monster pushes out larger or equal ones
        while lookout and arr[i] <= arr[lookout[-1]]:
            lookout.pop()

        lookout.append(i)

        # Report once k sightings have come in
        if i >= k - 1:
            reports.append(arr[lookout[0]])

    return reports`,
    example: `largest_recent_sighting([4, 2, 12, 3, 8, 1, 5], 3) -> [12, 12, 12, 8, 8]
  The deque stores sighting indexes; sizes shown in brackets.
  i=0  size 4   deque [0](4)                       window not full yet
  i=1  size 2   deque [0, 1](4, 2)                 window not full yet
  i=2  size 12  pop back 1 and 0   deque [2](12)   report 12
  i=3  size 3   deque [2, 3](12, 3)                report 12
  i=4  size 8   pop back 3         deque [2, 4](12, 8)
                                                   report 12
  i=5  size 1   index 2 expires    deque [4, 5](8, 1)
                                                   report 8
  i=6  size 5   pop back 5         deque [4, 6](8, 5)
                                                   report 8
smallest_recent_sighting([4, 2, 12, 3, 8, 1, 5], 3) -> [2, 2, 3, 1, 1]
largest_recent_sighting([1, 3, -1, -3, 5, 3, 6, 7], 3) -> [3, 3, 5, 5, 6, 7]
`,
  },
  Trie: {
    aliases: { TrieNode: "NameLetter", Trie: "MonsterNameIndex" },
    implementation: `class NameLetter:
    """One letter in the index: its next letters, and a flag where a full name ends."""
    def __init__(self):
        self.children = {}
        self.isEndOfWord = False

class MonsterNameIndex:
    """Monster names indexed letter by letter; names with a shared prefix share letters."""
    def __init__(self):
        self.root = NameLetter()

    def insert(self, word):
        letter = self.root
        for char in word:
            if char not in letter.children:
                letter.children[char] = NameLetter()
            letter = letter.children[char]
        letter.isEndOfWord = True

    def search(self, word):
        letter = self.root
        for char in word:
            if char not in letter.children:
                return False
            letter = letter.children[char]
        return letter.isEndOfWord

    def delete(self, word):
        def delete_helper(letter, word, depth):
            if depth == len(word):
                if not letter.isEndOfWord:
                    return False
                letter.isEndOfWord = False
                return len(letter.children) == 0

            char = word[depth]
            if char not in letter.children:
                return False

            should_drop_letter = delete_helper(letter.children[char], word, depth + 1)

            if should_drop_letter:
                del letter.children[char]
                # keep this letter if another name ends here or passes through it
                return not letter.isEndOfWord and len(letter.children) == 0

            return False

        delete_helper(self.root, word, 0)
`,
    example: `index = MonsterNameIndex()
index.insert("RATH")
index.insert("RATHALOS")
index.insert("RATHIAN")
  All three names share the path R, A, T, H:

    root
     |
     R
     |
     A
     |
     T
     |
     H*
    / \\
   A   I
   |   |
   L   A
   |   |
   O   N*
   |
   S*

  * marks a letter where a name ends (isEndOfWord).

index.search("RATHIAN") -> True
index.search("RATH") -> True
index.search("RATHA") -> False
  the path R, A, T, H, A exists, but no name ends at that A
index.search("RATHIANS") -> False
  there is no S under the final N

index.delete("RATH")
  only the flag on H is cleared, because RATHALOS and RATHIAN still pass through it
index.search("RATH") -> False
index.search("RATHALOS") -> True
sorted(index.root.children["R"].children["A"].children["T"].children["H"].children) -> ['A', 'I']
`,
  },
  "Sparse Table": {
    aliases: { sparse_table: "build_stamina_table", query: "lowest_reading" },
    implementation: `def build_stamina_table(arr):
    """Minimum stamina reading of every block of 2^j days, for O(1) range lookups."""
    n = len(arr)
    k = (n).bit_length() - 1

    st = [[0] * (k + 1) for _ in range(n)]

    # column 0 is the log itself
    for i in range(n):
        st[i][0] = arr[i]

    # each block of length 2^j is the lower of two blocks of half that length
    for j in range(1, k + 1):
        for i in range(n - (1 << j) + 1):
            st[i][j] = min(st[i][j-1], st[i + (1 << (j-1))][j-1])

    return st

def lowest_reading(st, left, right):
    """Lowest reading from day left to day right, from two overlapping blocks."""
    length = right - left + 1
    k = (length).bit_length() - 1
    return min(st[left][k], st[right - (1 << k) + 1][k])
`,
    example: `log = [1, 3, 2, 5, 4, 6]
st = build_stamina_table(log)
st -> [[1, 1, 1], [3, 2, 2], [2, 2, 2], [5, 4, 0], [4, 4, 0], [6, 0, 0]]
  column 0 is the log, column 1 holds the lowest of each 2 days, column 2 of each 4 days
  cells whose block would run past the last day are never filled and stay 0

lowest_reading(st, 1, 3) -> 2
  3 days, so k = 1: the block starting at day 1 (lowest 2) and the block ending at day 3 (lowest 2)
lowest_reading(st, 0, 5) -> 1
  6 days, so k = 2: min(st[0][2], st[2][2]) = min(1, 2)
lowest_reading(st, 2, 2) -> 2
  1 day, so k = 0: st[2][0]
lowest_reading(st, 3, 5) -> 4
`,
  },
  "Zigzag Traversal": {
    aliases: { TreeNode: "ZoneNode", zigzag_traversal: "switchback_sweep" },
    implementation: `from collections import deque

class ZoneNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def switchback_sweep(root):
    """Read the zone tree level by level, flipping direction on every level."""
    if not root:
        return []

    report = []
    queue = deque([root])
    left_to_right = True

    while queue:
        level_size = len(queue)
        level = deque()

        for _ in range(level_size):
            zone = queue.popleft()
            # the queue stays left to right; only the writing order flips
            if left_to_right:
                level.append(zone.val)
            else:
                level.appendleft(zone.val)

            if zone.left:
                queue.append(zone.left)
            if zone.right:
                queue.append(zone.right)

        report.append(list(level))
        left_to_right = not left_to_right

    return report
`,
    example: `camp = ZoneNode(1, ZoneNode(2, ZoneNode(4), ZoneNode(5)), ZoneNode(3, ZoneNode(6), ZoneNode(7)))
        1
      /   \\
     2     3
    / \\   / \\
   4   5 6   7

switchback_sweep(camp) -> [[1], [3, 2], [4, 5, 6, 7]]
  level 0, left to right: queue [1]             level [1]
  level 1, right to left: queue [2, 3]          2 then 3 go to the front, level [3, 2]
  level 2, left to right: queue [4, 5, 6, 7]    level [4, 5, 6, 7]

switchback_sweep(None) -> []
`,
  },
  "Heavy Light Decomposition": {
    aliases: { HeavyLightDecomposition: "MainTrailLedger" },
    implementation: `class MainTrailLedger:
    """Supply totals along outpost paths and outpost restocks, O(log^2 n) each.

    tree is the trail map as an adjacency list rooted at base camp 0, and
    values[v] is outpost v's supplies. Each outpost's heavy child is the branch
    with the most outposts. Following heavy children splits the map into main
    trails, and any path crosses only O(log n) of them. Outposts are numbered
    so every main trail is one contiguous range of a single segment tree.
    """

    def __init__(self, tree, values):
        n = len(tree)
        self.tree = tree
        self.parent = [-1] * n
        self.depth = [0] * n
        self.size = [1] * n
        self.heavy = [-1] * n
        self.head = [0] * n
        self.pos = [0] * n
        self.n = n

        # Pass 1: parent, depth, branch size and heavy child (iterative DFS)
        order, stack = [], [0]
        seen = [False] * n
        seen[0] = True
        while stack:
            outpost = stack.pop()
            order.append(outpost)
            for nxt in tree[outpost]:
                if not seen[nxt]:
                    seen[nxt] = True
                    self.parent[nxt] = outpost
                    self.depth[nxt] = self.depth[outpost] + 1
                    stack.append(nxt)
        for outpost in reversed(order):
            up = self.parent[outpost]
            if up != -1:
                self.size[up] += self.size[outpost]
                if self.heavy[up] == -1 or self.size[outpost] > self.size[self.heavy[up]]:
                    self.heavy[up] = outpost

        # Pass 2: number outposts trail by trail, the heavy child right after its parent
        next_pos = 0
        stack = [0]
        while stack:
            trail_head = stack.pop()
            outpost = trail_head
            while outpost != -1:
                self.head[outpost] = trail_head
                self.pos[outpost] = next_pos
                next_pos += 1
                for nxt in tree[outpost]:
                    if nxt != self.parent[outpost] and nxt != self.heavy[outpost]:
                        stack.append(nxt)  # Every light branch starts a new trail
                outpost = self.heavy[outpost]

        # One segment tree (iterative, sums) over the trail numbers
        self.seg = [0] * (2 * n)
        for v in range(n):
            self.seg[n + self.pos[v]] = values[v]
        for i in range(n - 1, 0, -1):
            self.seg[i] = self.seg[2 * i] + self.seg[2 * i + 1]

    def _range_sum(self, left, right):
        total = 0
        left += self.n
        right += self.n + 1
        while left < right:
            if left & 1:
                total += self.seg[left]
                left += 1
            if right & 1:
                right -= 1
                total += self.seg[right]
            left //= 2
            right //= 2
        return total

    def update(self, v, value):
        """Restock outpost v to value."""
        i = self.pos[v] + self.n
        self.seg[i] = value
        while i > 1:
            i //= 2
            self.seg[i] = self.seg[2 * i] + self.seg[2 * i + 1]

    def query_path(self, u, v):
        """Total supplies on the path between outposts u and v."""
        total = 0
        # Climb from the deeper trail head until both outposts share a trail
        while self.head[u] != self.head[v]:
            if self.depth[self.head[u]] < self.depth[self.head[v]]:
                u, v = v, u
            total += self._range_sum(self.pos[self.head[u]], self.pos[u])
            u = self.parent[self.head[u]]
        if self.depth[u] > self.depth[v]:
            u, v = v, u
        return total + self._range_sum(self.pos[u], self.pos[v])


#        0          base camp
#      / | \\
#     1  2  3
#    / \\     \\
#   4   5     6
trail_map = [[1, 2, 3], [0, 4, 5], [0], [0, 6], [1], [1], [3]]
supplies = [1, 2, 3, 4, 5, 6, 7]
ledger = MainTrailLedger(trail_map, supplies)
print(ledger.query_path(4, 6))  # 5 + 2 + 1 + 4 + 7 = 19
ledger.update(0, 10)
print(ledger.query_path(4, 6))  # 28
`,
    example: `trail_map = [[1, 2, 3], [0, 4, 5], [0], [0, 6], [1], [1], [3]]
supplies = [1, 2, 3, 4, 5, 6, 7]
ledger = MainTrailLedger(trail_map, supplies)
  Trail map rooted at base camp 0, each outpost holds its number + 1 supplies:
          0
        / | \\
       1  2  3
      / \\     \\
     4   5     6

ledger.size -> [7, 3, 1, 2, 1, 1, 1]
ledger.heavy -> [1, 4, -1, 6, -1, -1, -1]
  heavy child = the branch with the most outposts; end outposts have none (-1)

  main trails, in the order they get numbers: [0, 1, 4], [5], [3, 6], [2]
ledger.pos -> [0, 1, 6, 4, 2, 3, 5]
ledger.head -> [0, 0, 2, 3, 0, 5, 3]

ledger.query_path(4, 6) -> 19
  trail heads 0 and 3 differ; head 3 is deeper, so add numbers 4..5 (outposts 3, 6): 4 + 7 = 11
  climb to parent[3] = 0; now 4 and 0 share trail head 0
  add numbers 0..2 (outposts 0, 1, 4): 1 + 2 + 5 = 8
  total 11 + 8 = 19

ledger.query_path(5, 2) -> 12
  outpost 5 is its own trail: add 6, climb to 1
  head 2 is deeper than head 0: add outpost 2 (3), climb to 0
  0 and 1 share a trail: add numbers 0..1 (1 + 2)

ledger.update(0, 10)
  base camp restocks to 10
ledger.query_path(4, 6) -> 28
`,
  },
};

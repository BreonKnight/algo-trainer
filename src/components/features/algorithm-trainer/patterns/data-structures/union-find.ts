export const unionFindPattern = {
  title: "Union Find",
  description:
    "Tracks a fixed number of elements (0 to size - 1) split into disjoint sets. With path compression and union by rank, find, union and are_connected take near constant amortized time; there is no method to add a new element, and get_size and get_sets scan every element, so they are O(n).",
  timeComplexity: "O(α(n)) per operation (amortized)",
  spaceComplexity: "O(n)",
  pseudocode: `// parent[x] = x means x is the root (representative) of its set
UNION-FIND(n)
    for x ← 0 to n - 1
        parent[x] ← x
        rank[x] ← 0

// Find with path compression: every node on the way points straight at the root
FIND(x)
    if parent[x] ≠ x
        parent[x] ← FIND(parent[x])
    return parent[x]

// Union by rank: hang the shorter tree under the taller one
UNION(x, y)
    x_root ← FIND(x)
    y_root ← FIND(y)
    if x_root = y_root
        return                          // already in the same set
    if rank[x_root] < rank[y_root]
        parent[x_root] ← y_root
    else if rank[x_root] > rank[y_root]
        parent[y_root] ← x_root
    else
        parent[y_root] ← x_root
        rank[x_root] ← rank[x_root] + 1

ARE-CONNECTED(x, y)
    return FIND(x) = FIND(y)
`,
  keySteps: [
    "Start with every element as its own root",
    "FIND follows parents to the root and points each visited node straight at it (path compression)",
    "UNION joins two roots, putting the lower rank tree under the higher one (union by rank)",
    "Two elements are connected exactly when FIND gives the same root",
  ],
  procedures: {
    "UNION-FIND": "UnionFind",
    FIND: "find",
    UNION: "union",
    "ARE-CONNECTED": "are_connected",
  },
  implementation: `class UnionFind:
    """
    Union Find (Disjoint Set Union) implementation with path compression and union by rank.
    Time: O(α(n)) per operation (amortized)
    Space: O(n)
    """
    def __init__(self, size):
        self.parent = [i for i in range(size)]
        self.rank = [0] * size
    
    def find(self, x):
        """
        Find the root of x with path compression.
        """
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]
    
    def union(self, x, y):
        """
        Union two sets using union by rank.
        """
        x_root = self.find(x)
        y_root = self.find(y)
        
        if x_root == y_root:
            return  # Already in the same set
        
        # Union by rank
        if self.rank[x_root] < self.rank[y_root]:
            self.parent[x_root] = y_root
        elif self.rank[x_root] > self.rank[y_root]:
            self.parent[y_root] = x_root
        else:
            self.parent[y_root] = x_root
            self.rank[x_root] += 1
    
    def are_connected(self, x, y):
        """
        Check if two elements are in the same set.
        """
        return self.find(x) == self.find(y)
    
    def get_size(self, x):
        """
        Get the size of the set containing x.
        """
        root = self.find(x)
        return sum(1 for i in range(len(self.parent)) if self.find(i) == root)
    
    def get_sets(self):
        """
        Get all sets in the Union Find structure.
        """
        sets = {}
        for i in range(len(self.parent)):
            root = self.find(i)
            if root not in sets:
                sets[root] = []
            sets[root].append(i)
        return list(sets.values())`,
  example: `uf = UnionFind(5)
uf.are_connected(0, 1) -> False
  Every element starts as its own set: parent = [0, 1, 2, 3, 4]

uf.union(0, 1)
  ranks are equal, so 1 goes under 0 and rank[0] becomes 1
uf.union(2, 3)
  3 goes under 2 and rank[2] becomes 1
uf.union(1, 2)
  FIND(1) = 0 and FIND(2) = 2 have equal rank, so 2 goes under 0
  parent = [0, 0, 0, 2, 4]

uf.are_connected(0, 3) -> True
  FIND(3) walks 3 -> 2 -> 0, and path compression sets parent[3] = 0
uf.are_connected(0, 4) -> False
uf.get_size(0) -> 4
uf.get_sets() -> [[0, 1, 2, 3], [4]]
`,
  category: "Data Structures",
  pattern: "Union Find",
  explanation: `The Union Find data structure, also known as Disjoint Set Union (DSU), is used to efficiently manage and query connected components in a graph. It supports two main operations:

1. Find: Determine which subset a particular element is in. This can be used to determine if two elements are in the same subset.

2. Union: Join two subsets into a single subset.

The implementation uses two optimizations:
- Path Compression: Flattens the structure of the tree during find operations
- Union by Rank: Always attaches the shorter tree to the root of the taller tree

This makes each operation take nearly constant time, making it extremely efficient for problems involving connected components, such as:
- Finding connected components in a graph
- Detecting cycles in a graph
- Kruskal's Algorithm's algorithm for minimum spanning trees
- Image processing
- Network connectivity problems

Additional features:
- Size tracking: Get the size of any set
- Set retrieval: Get all sets in the structure
- Connection checking: Check if two elements are connected`,
};

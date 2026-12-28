import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const hashTablePattern: AlgorithmPattern = {
  title: "Hash Table Implementation",
  description:
    "Implementation of a data structure that maps keys to values using a hash function, so operations take constant time on average.",
  timeComplexity:
    "Average: O(1 + n/size) for put, get, remove and contains, where n is the number of keys and size is the fixed bucket count (1024 by default, never resized). Worst: O(n)",
  category: "Data Structures",
  spaceComplexity: "O(n) for n pairs of keys and values",
  pseudocode: `// Separate chaining: each bucket is a list of [key, value] pairs
HASH-TABLE(T, m)                            // m defaults to 1024
    if m ≤ 0
        error "size must be positive"
    T.size ← m
    for i ← 0 to m - 1
        T.table[i] ← empty list

HASH(T, k)
    return hash(k) mod T.size

PUT(T, k, v)
    i ← HASH(T, k)
    for each pair in T.table[i]
        if pair.key = k
            pair.value ← v                  // existing key: replace the value
            return
    append [k, v] to T.table[i]

GET(T, k)
    i ← HASH(T, k)
    for each pair in T.table[i]
        if pair.key = k
            return pair.value
    error KeyError(k)

REMOVE(T, k)
    i ← HASH(T, k)
    for each pair in T.table[i]
        if pair.key = k
            delete pair from T.table[i]
            return
    error KeyError(k)

CONTAINS(T, k)
    i ← HASH(T, k)
    return true if some pair in T.table[i] has pair.key = k, else false
`,
  keySteps: [
    "Allocate a fixed number of buckets, each an empty list",
    "Hash the key and take it mod the table size to choose a bucket",
    "PUT replaces the value if the key is already in the bucket, otherwise appends a new [key, value] pair",
    "GET and REMOVE scan only that bucket and raise KeyError when the key is absent",
    "Keys that land in the same bucket (collisions) share its list",
  ],
  procedures: {
    "HASH-TABLE": "HashTable",
    HASH: "_hash",
    PUT: "put",
    GET: "get",
    REMOVE: "remove",
    CONTAINS: "contains",
  },
  example: `table = HashTable(8)
  8 buckets. Small integers hash to themselves in Python, so bucket = key mod 8.
table._hash(3) -> 3
table._hash(11) -> 3
  3 and 11 collide in bucket 3
table.put(3, "a")
table.put(11, "b")
table.put(5, "c")
table.table[3] -> [[3, 'a'], [11, 'b']]
  both pairs sit side by side in bucket 3's list
table.put(11, "B")
table.get(11) -> 'B'
  same key, so the value is replaced, not added again
table.contains(19) -> False
  19 also maps to bucket 3, but no pair there has key 19
table.remove(3)
table.table[3] -> [[11, 'B']]
table.contains(3) -> False

table.put("name", "John")
table.get("name") -> 'John'
  String hashes are randomized on each Python run, so the bucket of "name"
  changes from run to run; the result does not.
  table.get("missing") would raise KeyError, like a dict.
`,
  implementation: `class HashTable:
    def __init__(self, size=1024):
        if size <= 0:
            raise ValueError("size must be positive")
        self.size = size
        self.table = [[] for _ in range(size)]
    
    def _hash(self, key):
        return hash(key) % self.size
    
    def put(self, key, value):
        index = self._hash(key)
        for item in self.table[index]:
            if item[0] == key:
                item[1] = value
                return
        self.table[index].append([key, value])
    
    def get(self, key):
        index = self._hash(key)
        for item in self.table[index]:
            if item[0] == key:
                return item[1]
        raise KeyError(key)
    
    def remove(self, key):
        index = self._hash(key)
        for i, item in enumerate(self.table[index]):
            if item[0] == key:
                del self.table[index][i]
                return
        raise KeyError(key)
    
    def contains(self, key):
        index = self._hash(key)
        return any(item[0] == key for item in self.table[index])`,
};

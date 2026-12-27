export interface PythonTechnique {
  title: string;
  slug: string;
  description: string;
  code: string;
}

export interface CodePart {
  label: string;
  code: string;
}

const PART_HEADER = /^# \d+\.\s+(.+)$/;

function shortLabel(text: string) {
  return text.split(" - ")[0].trim().replace(/:$/, "");
}

export function splitIntoParts(code: string): CodePart[] {
  const lines = code.split("\n");
  const parts: CodePart[] = [];
  let current: { label: string; lines: string[] } | null = null;
  for (const line of lines) {
    const header = PART_HEADER.exec(line);
    if (header || !current) {
      if (current) parts.push({ label: current.label, code: current.lines.join("\n") });
      current = { label: header ? shortLabel(header[1]) : "", lines: [] };
    }
    current.lines.push(line);
  }
  if (current) parts.push({ label: current.label, code: current.lines.join("\n") });
  return parts;
}

export const pythonTechniques: PythonTechnique[] = [
  {
    title: "Control Flow and Error Handling",
    slug: "control-flow-and-error-handling",
    description:
      "Conditions, truthiness, loops with break and else, try and except, your own exceptions, and with blocks.",
    code: `# 1. if, elif and else
health = 40
if health <= 0:
    state = "defeated"
elif health < 25:
    state = "limping"
elif health < 50:
    state = "wounded"
else:
    state = "healthy"
print(state)  # wounded

# A conditional expression for a simple choice
mood = "enraged" if health < 30 else "calm"
print(mood)  # calm

# Chained comparisons read like math
print(0 < health < 50)  # True

# 2. Truthiness
# False, None, 0, 0.0, "" and empty containers are falsy;
# most other values are truthy
quests = []
if not quests:
    print("No quests")  # No quests

# Compare with None using "is", not ==
target = None
print(target is None)  # True

# 3. Loops
parts = ["Wing", "Scale+", "Ruby", "Tail"]
found = []
for part in parts:
    if part == "Scale+":
        continue
    if part == "Ruby":
        break
    found.append(part)
print(found)  # ['Wing']

# The else on a loop runs only when the loop did not break
def has_ruby(parts):
    for part in parts:
        if part == "Ruby":
            break
    else:
        return False
    return True

print(has_ruby(["Wing", "Ruby"]))  # True
print(has_ruby(["Wing", "Tail"]))  # False

# while runs until its condition is false
health, hits = 100, 0
while health > 0:
    health -= 30
    hits += 1
print(hits)  # 4

# 4. try and except
attempts = []

def parse_damage(text):
    try:
        damage = int(text)
    except ValueError:
        return 0
    else:
        # Runs only when the try block raised nothing
        return damage
    finally:
        # Always runs, even after a return
        attempts.append(text)

print(parse_damage("12"))   # 12
print(parse_damage("big"))  # 0
print(attempts)             # ['12', 'big']

# Catch the narrowest exception you can; avoid a bare except
inventory = {"potion": 3}
try:
    count = inventory["mega potion"]
except KeyError as e:
    print("missing", e)  # missing 'mega potion'

# 5. Your own exceptions
class HuntError(Exception):
    pass

class MonsterDefeatedError(HuntError):
    pass

def attack(health, damage):
    if damage < 0:
        raise ValueError("damage cannot be negative")
    if health <= 0:
        raise MonsterDefeatedError("already defeated")
    return health - damage

# Catching a base class also catches its subclasses
try:
    attack(0, 10)
except HuntError as e:
    print(type(e).__name__, e)  # MonsterDefeatedError already defeated

# 6. Context managers
from contextlib import contextmanager

log = []

@contextmanager
def hunt(name):
    log.append("start " + name)
    try:
        yield name
    finally:
        # Cleanup runs even if the with block raises
        log.append("end " + name)

with hunt("Rathalos") as target:
    log.append("hunting " + target)
print(log)  # ['start Rathalos', 'hunting Rathalos', 'end Rathalos']

# The most common use: a file closes itself when the block ends
# with open("quests.txt") as f:
#     lines = f.read().splitlines()`,
  },
  {
    title: "Enumerate, Range and Zip",
    slug: "enumerate-range-and-zip",
    description:
      "Use enumerate for the index and the value, range for indices alone, and zip to walk several sequences together.",
    code: `# 1. enumerate
# enumerate gives the index and the value
parts = ["Scale+", "Wing", "Plate", "Ruby"]
for i, part in enumerate(parts):
    print(i, part)
# 0 Scale+
# 1 Wing
# 2 Plate
# 3 Ruby

# Start counting from 1
print(list(enumerate(parts, start=1))[0])  # (1, 'Scale+')

# Find where something is
where = [i for i, p in enumerate(parts) if p.endswith("+")]
print(where)  # [0]

# 2. range
# range(stop), range(start, stop) and range(start, stop, step)
# stop is never included
print(list(range(4)))         # [0, 1, 2, 3]
print(list(range(1, 4)))      # [1, 2, 3]
print(list(range(0, 10, 3)))  # [0, 3, 6, 9]

# Counting down needs a negative step and a stop of -1
print(list(range(3, -1, -1)))  # [3, 2, 1, 0]
# When you only need the values, reversed() is clearer
print(list(reversed(parts)))  # ['Ruby', 'Plate', 'Wing', 'Scale+']

# 3. Looping over indices
# Loop over indices when you change the list
hp = [10, 20, 30]
for i in range(len(hp)):
    hp[i] *= 2
print(hp)  # [20, 40, 60]

# Nested ranges visit every pair once
pairs = [(i, j) for i in range(3) for j in range(i + 1, 3)]
print(pairs)  # [(0, 1), (0, 2), (1, 2)]

# 4. zip
# zip walks several sequences together
names = ["Rathalos", "Zinogre", "Nargacuga"]
weakness = ["dragon", "ice", "thunder"]
for name, element in zip(names, weakness):
    print(name, element)

# zip stops at the shortest input
print(list(zip([1, 2, 3], "ab")))  # [(1, 'a'), (2, 'b')]

# Build a dictionary from two lists
lookup = dict(zip(names, weakness))
print(lookup["Zinogre"])  # ice

# Unzip with *
nums, letters = zip(*[(1, "a"), (2, "b")])
print(nums, letters)  # (1, 2) ('a', 'b')

# 5. Patterns
# Compare each item with the next one
heights = [3, 5, 4, 8]
rises = sum(1 for a, b in zip(heights, heights[1:]) if b > a)
print(rises)  # 2

# Prefix sums: the sum of nums[i:j] is prefix[j] - prefix[i]
from itertools import accumulate
nums = [2, 4, 1, 3]
prefix = [0] + list(accumulate(nums))
print(prefix)                # [0, 2, 6, 7, 10]
print(prefix[3] - prefix[1])  # 5`,
  },
  {
    title: "Comprehensions and Generators",
    slug: "comprehensions-and-generators",
    description:
      "Build lists, dicts and sets in one line, make grids safely, and use generators when you don't need the whole list.",
    code: `# 1. Lists
# [expression for item in items if condition]
nums = [1, 2, 3, 4, 5, 6]
print([n * n for n in nums if n % 2 == 0])  # [4, 16, 36]

# A conditional expression goes before the for
labels = ["even" if n % 2 == 0 else "odd" for n in nums[:3]]
print(labels)  # ['odd', 'even', 'odd']

# 2. Dicts and sets
names = ["Rathalos", "Kelbi"]
print({name: len(name) for name in names})  # {'Rathalos': 8, 'Kelbi': 5}
print({n % 3 for n in nums})  # {0, 1, 2}

# Flip a dictionary
codes = {"a": 1, "b": 2}
print({v: k for k, v in codes.items()})  # {1: 'a', 2: 'b'}

# 3. Grids
rows, cols = 2, 3
grid = [[0] * cols for _ in range(rows)]
print(grid)  # [[0, 0, 0], [0, 0, 0]]

matrix = [[1, 2, 3], [4, 5, 6]]
# Flatten: the for clauses read in the same order as nested loops
print([cell for row in matrix for cell in row])  # [1, 2, 3, 4, 5, 6]
# Transpose with zip
print([list(col) for col in zip(*matrix)])  # [[1, 4], [2, 5], [3, 6]]

# 4. Generator expressions
# A generator expression builds no list
print(sum(n * n for n in range(4)))  # 14
print(any(n > 5 for n in nums))      # True
print(all(n > 0 for n in nums))      # True
# Tuples compare item by item, so this finds the longest name
print(max((len(n), n) for n in names))  # (8, 'Rathalos')

# 5. yield
def countdown(n):
    while n > 0:
        yield n
        n -= 1

print(list(countdown(3)))  # [3, 2, 1]

# A generator produces values one at a time, on demand
gen = countdown(2)
print(next(gen), next(gen))  # 2 1
# It is used up after one pass
print(list(gen))  # []`,
  },
  {
    title: "Strings",
    slug: "strings",
    description:
      "Strings can't be changed in place, so build with a list and join. split, strip, character checks, ord and chr, and searching.",
    code: `# 1. Building strings
# Strings are immutable: build a list, then join
letters = []
for ch in "hunt":
    letters.append(ch.upper())
print("".join(letters))  # HUNT
# s += ch in a loop copies the string each time, which can be O(n^2)

# 2. split and join
line = "  Rathalos, Zinogre ,Nargacuga  "
names = [n.strip() for n in line.split(",")]
print(names)  # ['Rathalos', 'Zinogre', 'Nargacuga']

# split() with no argument splits on any run of whitespace
print("a  b   c".split())  # ['a', 'b', 'c']
print(" ".join(["Hunt", "the", "Rathalos"]))  # Hunt the Rathalos
print("-".join(str(n) for n in [1, 2, 3]))    # 1-2-3

# 3. Checks and case
print("a1".isalnum(), "a1".isalpha(), "12".isdigit())  # True False True
print("Rath".lower(), "rath".upper(), "rath".capitalize())  # rath RATH Rath

# Valid palindrome, ignoring case and punctuation
def is_palindrome(s):
    cleaned = [ch.lower() for ch in s if ch.isalnum()]
    return cleaned == cleaned[::-1]

print(is_palindrome("A man, a plan, a canal: Panama"))  # True

# 4. ord and chr
# ord and chr turn letters into numbers and back
print(ord("a"), chr(98))  # 97 b

# Count lowercase letters in a list of 26
counts = [0] * 26
for ch in "hello":
    counts[ord(ch) - ord("a")] += 1
print(counts[ord("l") - ord("a")])  # 2

# Shift each letter by 1, wrapping z to a
shifted = "".join(chr((ord(c) - 97 + 1) % 26 + 97) for c in "xyz")
print(shifted)  # yza

# 5. Searching
title = "Hunt the Rathalos"
print("Rath" in title)           # True
print(title.find("Rath"))        # 9
print(title.find("Zinogre"))     # -1
print(title.startswith("Hunt"))  # True
print(title.count("t"))          # 3
print(title.replace("Rathalos", "Zinogre"))  # Hunt the Zinogre

# 6. f-strings
name, ratio = "Rathalos", 0.756
print(f"{name} at {ratio:.1%} HP")  # Rathalos at 75.6% HP
print(f"{42:05d}")                   # 00042
print(f"{3.14159:.2f}")              # 3.14`,
  },
  {
    title: "List Slicing",
    slug: "list-slicing",
    description:
      "seq[start:stop:step] returns a new list or string. Slices are copies that cost O(k), and they never raise for out of range bounds.",
    code: `# 1. Start and stop
# seq[start:stop]: start is included, stop is not
rewards = ["Plate", "Scale+", "Wing", "Ruby", "Tail", "Gem"]
print(rewards[:3])   # ['Plate', 'Scale+', 'Wing']
print(rewards[2:4])  # ['Wing', 'Ruby']
print(rewards[-2:])  # ['Tail', 'Gem']
print(rewards[:-1])  # ['Plate', 'Scale+', 'Wing', 'Ruby', 'Tail']

# 2. The step
print(rewards[::2])     # ['Plate', 'Wing', 'Tail']
print(rewards[4:1:-1])  # ['Tail', 'Ruby', 'Wing']
print(rewards[::-1])    # ['Gem', 'Tail', 'Ruby', 'Wing', 'Scale+', 'Plate']

# 3. Out of range
# Out of range bounds are clipped, not errors
print(rewards[10:])   # []
print(rewards[4:99])  # ['Tail', 'Gem']
# rewards[10] on its own would raise IndexError

# Strings slice the same way
word = "racecar"
print(word == word[::-1])  # True
print("Rathalos"[:4])      # Rath

# 4. Copies
# A slice is a shallow copy
backup = rewards[:]
backup.append("Claw")
print(len(rewards), len(backup))  # 6 7
# Each slice copies k items, so slicing inside a loop adds up.
# In hot loops pass start and end indices instead.

# Gotcha: * repeats the same inner list
bad = [[0] * 3] * 2
bad[0][0] = 1
print(bad)   # [[1, 0, 0], [1, 0, 0]]
good = [[0] * 3 for _ in range(2)]
good[0][0] = 1
print(good)  # [[1, 0, 0], [0, 0, 0]]

# 5. Slice assignment
# Slice assignment replaces a range in place
nums = [1, 2, 3, 4, 5]
nums[1:3] = [20, 30, 40]
print(nums)  # [1, 20, 30, 40, 4, 5]
del nums[:2]
print(nums)  # [30, 40, 4, 5]
nums[:] = []
print(nums)  # []`,
  },
  {
    title: "Swapping and Two Pointers",
    slug: "swapping-and-two-pointers",
    description:
      "Swap in one line with a, b = b, a, then use it with two pointers to reverse, partition and rotate a list in place.",
    code: `# 1. Swap
a, b = 1, 2
a, b = b, a
print(a, b)  # 2 1

monsters = ["Rathalos", "Nargacuga", "Zinogre"]
monsters[0], monsters[2] = monsters[2], monsters[0]
print(monsters)  # ['Zinogre', 'Nargacuga', 'Rathalos']

# 2. Reverse in place
def reverse(items):
    left, right = 0, len(items) - 1
    while left < right:
        items[left], items[right] = items[right], items[left]
        left += 1
        right -= 1

nums = [1, 2, 3, 4, 5]
reverse(nums)
print(nums)  # [5, 4, 3, 2, 1]
# Built in: nums.reverse() works in place; nums[::-1] makes a copy

# 3. Move zeros
# Move zeros to the end, keeping the order of the rest
def move_zeros(nums):
    write = 0
    for read in range(len(nums)):
        if nums[read] != 0:
            nums[write], nums[read] = nums[read], nums[write]
            write += 1

nums = [0, 1, 0, 3, 12]
move_zeros(nums)
print(nums)  # [1, 3, 12, 0, 0]

# 4. Dutch national flag
# Sort 0s, 1s and 2s in one pass
def sort_colors(nums):
    low, mid, high = 0, 0, len(nums) - 1
    while mid <= high:
        if nums[mid] == 0:
            nums[low], nums[mid] = nums[mid], nums[low]
            low += 1
            mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1

nums = [2, 0, 2, 1, 1, 0]
sort_colors(nums)
print(nums)  # [0, 0, 1, 1, 2, 2]

# 5. Rotate
# Rotate right by k with three reversals
# The slices make temporary copies; for O(1) extra space,
# call the two pointer reverse on each part instead
def rotate(nums, k):
    k %= len(nums)
    nums.reverse()
    nums[:k] = reversed(nums[:k])
    nums[k:] = reversed(nums[k:])

nums = [1, 2, 3, 4, 5, 6, 7]
rotate(nums, 3)
print(nums)  # [5, 6, 7, 1, 2, 3, 4]

# 6. Gotcha
# An index that depends on the list
# The right side is evaluated first, then targets are assigned left to right.
nums = [2, 0, 1]
i = 0
nums[i], nums[nums[i]] = nums[nums[i]], nums[i]
print(nums)  # [1, 2, 1]
# nums[0] changed before nums[nums[0]] was looked up. Save the index first:
nums = [2, 0, 1]
j = nums[i]
nums[i], nums[j] = nums[j], nums[i]
print(nums)  # [1, 0, 2]`,
  },
  {
    title: "Sorting",
    slug: "sorting",
    description:
      "sorted() returns a new list and list.sort() sorts in place, both in O(n log n). Sort by a key, by several keys, and with a custom comparison.",
    code: `# 1. sorted and sort
hp = [70, 20, 90, 40]
print(sorted(hp))  # [20, 40, 70, 90]
print(hp)          # [70, 20, 90, 40]
hp.sort(reverse=True)
print(hp)          # [90, 70, 40, 20]
# Gotcha: list.sort() returns None, so hp = hp.sort() loses the list

# 2. Key
names = ["Zinogre", "Kelbi", "rathalos"]
print(sorted(names))                 # ['Kelbi', 'Zinogre', 'rathalos']
print(sorted(names, key=str.lower))  # ['Kelbi', 'rathalos', 'Zinogre']
print(sorted(names, key=len))        # ['Kelbi', 'Zinogre', 'rathalos']

# 3. Several keys
# Return a tuple. Negate a number to flip its order
monsters = [("Rathalos", 5), ("Kelbi", 1), ("Zinogre", 5)]
by_stars = sorted(monsters, key=lambda m: (-m[1], m[0]))
print(by_stars)  # [('Rathalos', 5), ('Zinogre', 5), ('Kelbi', 1)]

# 4. Stability
# Sorting is stable: equal keys keep their original order
quests = [("hunt", 2), ("gather", 1), ("capture", 2)]
print(sorted(quests, key=lambda q: q[1]))
# [('gather', 1), ('hunt', 2), ('capture', 2)]

# 5. Intervals
# Sort by start, then merge
def merge(intervals):
    intervals.sort(key=lambda iv: iv[0])
    merged = []
    for start, end in intervals:
        if merged and start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged

print(merge([[8, 10], [1, 3], [2, 6], [15, 18]]))  # [[1, 6], [8, 10], [15, 18]]

# 6. cmp_to_key
# A custom comparison
from functools import cmp_to_key

def largest_number(nums):
    strs = [str(n) for n in nums]
    # Put a before b when a + b makes the bigger number
    strs.sort(key=cmp_to_key(lambda a, b: -1 if a + b > b + a else 1))
    return "".join(strs)

print(largest_number([3, 30, 34, 5, 9]))  # 9534330`,
  },
  {
    title: "Dictionaries",
    slug: "dictionaries",
    description:
      "Map keys to values with O(1) lookups on average. Count, group, remember indices, and sort by value.",
    code: `# 1. Basics
weakness = {"Rathalos": "dragon", "Zinogre": "ice"}
weakness["Nargacuga"] = "thunder"
print(weakness["Zinogre"])            # ice
print(weakness.get("Kirin"))          # None
print(weakness.get("Kirin", "none"))  # none
# "in" checks the keys
print("Rathalos" in weakness)         # True
del weakness["Rathalos"]
print(len(weakness))                  # 2
# weakness["Kirin"] would raise KeyError

# 2. Iterating
# Keys keep the order they were inserted in
print(list(weakness))           # ['Zinogre', 'Nargacuga']
print(list(weakness.values()))  # ['ice', 'thunder']
for name, element in weakness.items():
    print(name, element)

# 3. Counting
counts = {}
for part in ["Scale+", "Wing", "Scale+"]:
    counts[part] = counts.get(part, 0) + 1
print(counts)  # {'Scale+': 2, 'Wing': 1}

# 4. Grouping
# Anagrams share the same sorted letters
def group_anagrams(words):
    groups = {}
    for word in words:
        key = "".join(sorted(word))
        groups.setdefault(key, []).append(word)
    return list(groups.values())

print(group_anagrams(["eat", "tea", "tan", "ate", "nat"]))
# [['eat', 'tea', 'ate'], ['tan', 'nat']]

# Keys must be hashable: use a tuple, not a list, for a compound key
seen = {(0, 1): "camp"}
print(seen[(0, 1)])  # camp

# 5. Value to index
# Remember where you saw a value: two sum in one pass
def two_sum(nums, target):
    index_of = {}
    for i, n in enumerate(nums):
        if target - n in index_of:
            return [index_of[target - n], i]
        index_of[n] = i
    return []

print(two_sum([2, 7, 11, 15], 9))  # [0, 1]

# 6. Sorting by value
hp = {"Rathalos": 7000, "Kelbi": 100, "Zinogre": 6500}
strong = {name: v for name, v in hp.items() if v > 1000}
print(strong)  # {'Rathalos': 7000, 'Zinogre': 6500}
print(sorted(hp, key=hp.get, reverse=True))  # ['Rathalos', 'Zinogre', 'Kelbi']
print(max(hp, key=hp.get))  # Rathalos`,
  },
  {
    title: "Sets",
    slug: "sets",
    description:
      "Sets hold each item once and check membership in O(1) on average. Use them for seen checks, set math and removing duplicates.",
    code: `# 1. Membership
parts = {"Scale+", "Wing", "Plate"}
print("Wing" in parts)  # True
print(set([3, 1, 3, 2]) == {1, 2, 3})  # True
# {} is an empty dict. An empty set is set()
print(type({}).__name__, type(set()).__name__)  # dict set

# 2. Add and remove
parts.add("Ruby")
parts.discard("Tail")  # no error when missing
parts.remove("Wing")   # KeyError when missing
# Sets have no order, so sort them to print
print(sorted(parts))   # ['Plate', 'Ruby', 'Scale+']

# 3. Set math
mine = {"Scale+", "Plate", "Wing"}
needed = {"Plate", "Ruby"}
print(sorted(mine & needed))  # ['Plate']
print(sorted(mine | needed))  # ['Plate', 'Ruby', 'Scale+', 'Wing']
print(sorted(needed - mine))  # ['Ruby']
print(sorted(mine ^ needed))  # ['Ruby', 'Scale+', 'Wing']
print({"Plate"} <= mine)      # True

# 4. Seen set
# A seen set finds repeats in one pass
def first_repeat(items):
    seen = set()
    for item in items:
        if item in seen:
            return item
        seen.add(item)
    return None

print(first_repeat(["Wing", "Ruby", "Wing", "Ruby"]))  # Wing

# Longest consecutive run in O(n): only start counting at the start of a run
def longest_run(nums):
    values = set(nums)
    best = 0
    for n in values:
        if n - 1 not in values:
            length = 1
            while n + length in values:
                length += 1
            best = max(best, length)
    return best

print(longest_run([100, 4, 200, 1, 3, 2]))  # 4

# 5. Hashable values
# Only hashable values go in a set
visited = {(2, 3)}  # tuples work, which is handy for grid cells
print((2, 3) in visited)  # True
# visited.add([2, 3]) raises TypeError: unhashable type: 'list'
groups = {frozenset({"a", "b"})}  # a frozenset can go inside a set
print(frozenset({"b", "a"}) in groups)  # True

# 6. Duplicates
words = ["Wing", "wing", "WING", "Tail"]
print(sorted({w.lower() for w in words}))  # ['tail', 'wing']
# To keep the original order, use dict keys instead
print(list(dict.fromkeys([3, 1, 3, 2, 1])))  # [3, 1, 2]`,
  },
  {
    title: "Stacks and Queues",
    slug: "stacks-and-queues",
    description:
      "A list is a stack with O(1) append and pop. A deque is a queue with O(1) popleft. Matching brackets, monotonic stacks and BFS.",
    code: `# 1. Stack
# A list is a stack: append and pop at the end are O(1)
stack = []
stack.append("Hunt Rathalos")
stack.append("Capture Nargacuga")
print(stack[-1])    # Capture Nargacuga
print(stack.pop())  # Capture Nargacuga
print(len(stack))   # 1
# pop() on an empty list raises IndexError, so check first
if stack:
    stack.pop()
print(stack)  # []

# 2. Matching brackets
def is_valid(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)
    return not stack

print(is_valid("([]{})"))  # True
print(is_valid("(]"))      # False
print(is_valid("(("))      # False

# 3. Monotonic stack
# The next greater value to the right
def next_greater(nums):
    result = [-1] * len(nums)
    waiting = []  # indices still looking for a greater value
    for i, n in enumerate(nums):
        while waiting and nums[waiting[-1]] < n:
            result[waiting.pop()] = n
        waiting.append(i)
    return result

print(next_greater([2, 1, 2, 4, 3]))  # [4, 2, 4, -1, -1]
# Each index is pushed and popped once, so this is O(n)

# 4. Queue
# A deque is a queue
from collections import deque
queue = deque(["Hunt Rathalos", "Capture Nargacuga"])
queue.append("Slay Zinogre")
print(queue.popleft())  # Hunt Rathalos
print(list(queue))      # ['Capture Nargacuga', 'Slay Zinogre']
# list.pop(0) also works but shifts every item, which is O(n)

# 5. Breadth first search
# BFS finds the shortest path on a grid
def shortest_path(grid, start, goal):
    rows, cols = len(grid), len(grid[0])
    queue = deque([(start, 0)])
    seen = {start}
    while queue:
        (r, c), dist = queue.popleft()
        if (r, c) == goal:
            return dist
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            inside = 0 <= nr < rows and 0 <= nc < cols
            if inside and grid[nr][nc] == "." and (nr, nc) not in seen:
                seen.add((nr, nc))
                queue.append(((nr, nc), dist + 1))
    return -1

grid = [
    "..#",
    ".##",
    "...",
]
print(shortest_path(grid, (0, 0), (2, 2)))  # 4`,
  },
  {
    title: "Collections Module",
    slug: "collections-module",
    description:
      "deque, Counter, defaultdict, OrderedDict and namedtuple cover most of the queue, counting and caching work in interview problems.",
    code: `# 1. deque
# O(1) at both ends
from collections import deque
q = deque([1, 2, 3])
q.appendleft(0)
q.append(4)
print(q.popleft(), q.pop())  # 0 4
q.rotate(1)
print(list(q))  # [3, 1, 2]

# maxlen keeps only the newest items
recent = deque(maxlen=3)
for quest in ["a", "b", "c", "d"]:
    recent.append(quest)
print(list(recent))  # ['b', 'c', 'd']

# 2. Counter
from collections import Counter
parts = ["Scale+", "Wing", "Scale+", "Plate", "Scale+", "Wing"]
counts = Counter(parts)
print(counts["Scale+"])       # 3
print(counts["Ruby"])         # 0
print(counts.most_common(2))  # [('Scale+', 3), ('Wing', 2)]

# Anagram check
print(Counter("listen") == Counter("silent"))  # True
# Subtraction keeps only positive counts:
# nothing left over means every letter needed is available
need, have = Counter("aab"), Counter("baac")
print(not (need - have))  # True

# 3. defaultdict
# Makes a default value on first access
from collections import defaultdict
graph = defaultdict(list)
for a, b in [(1, 2), (1, 3), (2, 3)]:
    graph[a].append(b)
    graph[b].append(a)
print(graph[1])  # [2, 3]
print(graph[9])  # []

freq = defaultdict(int)
for ch in "hunt":
    freq[ch] += 1
print(dict(freq))  # {'h': 1, 'u': 1, 'n': 1, 't': 1}

# 4. OrderedDict
# An LRU cache
from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.items = OrderedDict()

    def get(self, key):
        if key not in self.items:
            return -1
        self.items.move_to_end(key)
        return self.items[key]

    def put(self, key, value):
        self.items[key] = value
        self.items.move_to_end(key)
        if len(self.items) > self.capacity:
            self.items.popitem(last=False)

cache = LRUCache(2)
cache.put("a", 1)
cache.put("b", 2)
cache.get("a")
cache.put("c", 3)  # evicts "b", the least recently used
print(cache.get("b"), cache.get("a"))  # -1 1

# 5. namedtuple
# Small readable records
from collections import namedtuple
Monster = namedtuple("Monster", ["name", "hp"])
m = Monster("Rathalos", 7000)
print(m.name, m.hp)  # Rathalos 7000
print(m)             # Monster(name='Rathalos', hp=7000)`,
  },
  {
    title: "Heap Queue (heapq)",
    slug: "heap-queue-heapq",
    description:
      "heapq keeps a list as a min heap, so the smallest item is at index 0. Push and pop are O(log n). Max heaps, top k, merging and Dijkstra.",
    code: `# 1. Min heap
# heapq is a min heap on a plain list
import heapq
heap = []
for hp in [50, 20, 80, 10]:
    heapq.heappush(heap, hp)
print(heap[0])              # 10
print(heapq.heappop(heap))  # 10
print(heapq.heappop(heap))  # 20

# heapify turns a list into a heap in O(n)
nums = [5, 3, 8, 1]
heapq.heapify(nums)
print(nums[0])  # 1

# 2. Max heap
# Push negated values
max_heap = []
for hp in [50, 20, 80]:
    heapq.heappush(max_heap, -hp)
print(-heapq.heappop(max_heap))  # 80

# 3. Priorities
# Tuples are compared item by item
quests = []
heapq.heappush(quests, (2, "Capture Nargacuga"))
heapq.heappush(quests, (1, "Hunt Rathalos"))
heapq.heappush(quests, (1, "Gather herbs"))
print(heapq.heappop(quests))  # (1, 'Gather herbs')
# A tie falls through to the next item. When those items can't be
# compared (two dicts, say), put a counter in between: (priority, n, item)

# 4. Top k
# Keep a heap of size k: O(n log k)
def k_largest(nums, k):
    heap = []
    for n in nums:
        heapq.heappush(heap, n)
        if len(heap) > k:
            heapq.heappop(heap)
    return sorted(heap, reverse=True)

print(k_largest([3, 1, 5, 12, 2, 11], 3))       # [12, 11, 5]
print(heapq.nlargest(3, [3, 1, 5, 12, 2, 11]))  # [12, 11, 5]
print(heapq.nsmallest(2, [3, 1, 5, 12]))        # [1, 3]

# 5. Merge k sorted lists
def merge_sorted(lists):
    heap = [(lst[0], i, 0) for i, lst in enumerate(lists) if lst]
    heapq.heapify(heap)
    merged = []
    while heap:
        value, i, j = heapq.heappop(heap)
        merged.append(value)
        if j + 1 < len(lists[i]):
            heapq.heappush(heap, (lists[i][j + 1], i, j + 1))
    return merged

print(merge_sorted([[1, 4, 7], [2, 5], [3, 6, 9]]))  # [1, 2, 3, 4, 5, 6, 7, 9]

# 6. Dijkstra
# Shortest paths from one start
def dijkstra(graph, start):
    dist = {start: 0}
    heap = [(0, start)]
    while heap:
        d, node = heapq.heappop(heap)
        if d > dist[node]:
            continue  # an older, longer entry for this node
        for nxt, weight in graph.get(node, []):
            nd = d + weight
            if nd < dist.get(nxt, float("inf")):
                dist[nxt] = nd
                heapq.heappush(heap, (nd, nxt))
    return dist

graph = {
    "camp": [("forest", 4), ("cave", 1)],
    "cave": [("forest", 2)],
}
print(dijkstra(graph, "camp"))  # {'camp': 0, 'forest': 3, 'cave': 1}`,
  },
  {
    title: "Binary Search and bisect",
    slug: "binary-search-and-bisect",
    description:
      "Search a sorted list in O(log n). One template for the first position that qualifies, the bisect module, and binary search on the answer.",
    code: `# 1. Template
# The first index where nums[i] >= target
def lower_bound(nums, target):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo

nums = [1, 3, 3, 3, 7, 9]
print(lower_bound(nums, 3))   # 1
print(lower_bound(nums, 4))   # 4
print(lower_bound(nums, 10))  # 6
# The answer can be len(nums), meaning "after everything"

# 2. bisect
# The bisect module does the same search
import bisect
print(bisect.bisect_left(nums, 3))   # 1
print(bisect.bisect_right(nums, 3))  # 4
# How many 3s: right edge minus left edge
print(bisect.bisect_right(nums, 3) - bisect.bisect_left(nums, 3))  # 3

# 3. Contains
def contains(nums, target):
    i = bisect.bisect_left(nums, target)
    return i < len(nums) and nums[i] == target

print(contains(nums, 7), contains(nums, 8))  # True False

# 4. insort
# Keep a list sorted as you insert
scores = []
for s in [50, 20, 80, 20]:
    bisect.insort(scores, s)
print(scores)  # [20, 20, 50, 80]
# Finding the spot is O(log n) but inserting shifts items, so O(n)

# 5. Search the answer
# Smallest eating speed that finishes every pile within the hours
import math

def min_speed(piles, hours):
    lo, hi = 1, max(piles)
    while lo < hi:
        speed = (lo + hi) // 2
        if sum(math.ceil(p / speed) for p in piles) <= hours:
            hi = speed
        else:
            lo = speed + 1
    return lo

print(min_speed([3, 6, 7, 11], 8))  # 4`,
  },
  {
    title: "Recursion and Memoization",
    slug: "recursion-and-memoization",
    description:
      "A base case, then a smaller version of the same problem. Cache repeated calls, backtrack through choices, and know when to switch to a loop.",
    code: `# 1. Base case
# Base case first, then recurse on something smaller
def depth(node):
    if node is None:
        return 0
    return 1 + max(depth(node["left"]), depth(node["right"]))

tree = {"left": {"left": None, "right": None}, "right": None}
print(depth(tree))  # 2

# 2. Memoization
# Cache repeated calls with functools.cache
from functools import cache

@cache
def ways(n):
    # Ways to climb n stairs taking 1 or 2 steps at a time
    if n <= 1:
        return 1
    return ways(n - 1) + ways(n - 2)

print(ways(30))  # 1346269
# Without the cache this makes more than a million calls

# 3. Backtracking
# Choose, explore, undo
def subsets(nums):
    result, path = [], []

    def backtrack(start):
        result.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            backtrack(i + 1)
            path.pop()

    backtrack(0)
    return result

print(subsets([1, 2, 3]))
# [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]

# 4. itertools
# When you only need the combinations
from itertools import combinations, permutations, product
print(list(combinations([1, 2, 3], 2)))  # [(1, 2), (1, 3), (2, 3)]
print(len(list(permutations([1, 2, 3]))))  # 6
# product is nested loops: every pair from "ab" and "xy"
print(["".join(p) for p in product("ab", "xy")])  # ['ax', 'ay', 'bx', 'by']

# 5. Iterative version
# Turn deep recursion into a loop with your own stack
# Python stops at about 1000 nested calls by default, so a long linked
# list or a skewed tree can overflow. The same depth, iteratively:
def depth_iterative(root):
    best = 0
    stack = [(root, 1)] if root else []
    while stack:
        node, d = stack.pop()
        best = max(best, d)
        for child in (node["left"], node["right"]):
            if child:
                stack.append((child, d + 1))
    return best

print(depth_iterative(tree))  # 2`,
  },
  {
    title: "Classes and Objects",
    slug: "classes-and-objects",
    description:
      "A class groups data with the methods that work on it. __repr__, inheritance, dataclasses, the node classes interviews use, and the shared default gotcha.",
    code: `# 1. Basics
# A class with __init__, methods and __repr__
class Monster:
    def __init__(self, name, hp):
        self.name = name
        self.hp = hp

    def take_damage(self, amount):
        self.hp = max(0, self.hp - amount)
        return self.hp

    def __repr__(self):
        return f"Monster({self.name!r}, {self.hp})"

rathalos = Monster("Rathalos", 100)
print(rathalos.take_damage(30))  # 70
print(rathalos)                  # Monster('Rathalos', 70)

# 2. Inheritance
class ElderDragon(Monster):
    def __init__(self, name, hp, ability):
        super().__init__(name, hp)
        self.ability = ability

    def take_damage(self, amount):
        # Elder dragons shrug off half the damage
        return super().take_damage(amount // 2)

fatalis = ElderDragon("Fatalis", 100, "Black Flame")
print(fatalis.take_damage(30))       # 85
print(isinstance(fatalis, Monster))  # True

# 3. dataclass
# Writes __init__, __repr__ and __eq__ for you
from dataclasses import dataclass, field

@dataclass
class Quest:
    name: str
    stars: int = 1
    rewards: list = field(default_factory=list)

q = Quest("Hunt Rathalos", 5)
print(q)  # Quest(name='Hunt Rathalos', stars=5, rewards=[])
print(q == Quest("Hunt Rathalos", 5))  # True

# order=True makes instances comparable, so they sort and fit in a heap
@dataclass(order=True)
class Task:
    priority: int
    name: str

print(min(Task(2, "craft"), Task(1, "hunt")))  # Task(priority=1, name='hunt')

# 4. Nodes
# The node classes interviews use
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build_list(values):
    dummy = ListNode()
    tail = dummy
    for v in values:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next

def reverse_list(head):
    prev = None
    while head:
        nxt = head.next
        head.next = prev
        prev = head
        head = nxt
    return prev

def to_values(head):
    values = []
    while head:
        values.append(head.val)
        head = head.next
    return values

print(to_values(reverse_list(build_list([1, 2, 3]))))  # [3, 2, 1]

root = TreeNode(1, TreeNode(2), TreeNode(3))
print(root.left.val, root.right.val)  # 2 3

# 5. Gotcha
# A mutable default is shared between calls
def add_part(part, bag=[]):
    bag.append(part)
    return bag

add_part("Wing")
print(add_part("Ruby"))  # ['Wing', 'Ruby']

# Use None and make a new list inside
def add_part_safe(part, bag=None):
    if bag is None:
        bag = []
    bag.append(part)
    return bag

add_part_safe("Wing")
print(add_part_safe("Ruby"))  # ['Ruby']`,
  },
];

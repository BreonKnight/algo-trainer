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
      "if, elif and else, while loops, break and continue, and catching errors with try and except.",
    code: `# 1. Basic if-elif-else conditions
monster_health = 75
monster_state = "normal"

# Simple if condition
if monster_health < 30:
    monster_state = "enraged"
    print("Monster is enraged!")

# if-elif-else chain
if monster_health <= 0:
    print("Monster defeated!")
elif monster_health < 25:
    print("Monster is limping!")
elif monster_health < 50:
    print("Monster is wounded!")
else:
    print("Monster is healthy")

# 2. Nested conditions
def check_monster_status(health, is_enraged, element):
    if health <= 0:
        return "Defeated"
    elif is_enraged:
        if element == "fire":
            return "Enraged and on fire!"
        else:
            return "Enraged!"
    elif health < 25:
        return "Limping"
    else:
        return "Normal"

# 3. While loops
def hunt_monster(initial_health):
    health = initial_health
    hits = 0
    
    while health > 0:
        damage = 10
        health -= damage
        hits += 1
        print(f"Hit {hits}: Monster health at {health}")
    
    print(f"Monster defeated in {hits} hits!")

# 4. Break and Continue
def search_for_rare_part(parts_list):
    for part in parts_list:
        if part == "Ruby":
            print("Found rare part!")
            break  # Exit loop when found
        elif part == "Scale+":
            print("Found enhanced part, but keep looking...")
            continue  # Skip to next iteration
        print(f"Found {part}")

# 5. Try-Except error handling
def safe_monster_attack(monster, damage):
    try:
        if damage < 0:
            raise ValueError("Damage cannot be negative")
        if monster.health <= 0:
            raise Exception("Monster is already defeated")
        
        monster.health -= damage
        return f"Dealt {damage} damage. Monster health: {monster.health}"
    
    except ValueError as e:
        print(f"Invalid attack: {e}")
        return "Attack failed"
    except Exception as e:
        print(f"Attack error: {e}")
        return "Attack failed"
    finally:
        print("Attack attempt completed")

# 6. Custom exceptions
class MonsterError(Exception):
    """Base exception for monster-related errors"""
    pass

class MonsterDefeatedError(MonsterError):
    """Raised when trying to attack a defeated monster"""
    pass

class InvalidDamageError(MonsterError):
    """Raised when damage value is invalid"""
    pass

# 7. Using custom exceptions
def advanced_monster_attack(monster, damage):
    try:
        if damage < 0:
            raise InvalidDamageError("Damage cannot be negative")
        if monster.health <= 0:
            raise MonsterDefeatedError("Monster is already defeated")
        
        monster.health -= damage
        return f"Dealt {damage} damage. Monster health: {monster.health}"
    
    except MonsterDefeatedError as e:
        print(f"Monster error: {e}")
        return "Cannot attack defeated monster"
    except InvalidDamageError as e:
        print(f"Damage error: {e}")
        return "Invalid damage value"
    except MonsterError as e:
        print(f"General monster error: {e}")
        return "Attack failed"
    finally:
        print("Attack attempt completed")

# 8. Context managers (with statement)
class MonsterHunt:
    def __init__(self, monster_name):
        self.monster_name = monster_name
        self.is_hunt_active = False
    
    def __enter__(self):
        self.is_hunt_active = True
        print(f"Starting hunt for {self.monster_name}")
        return self
    
    def __exit__(self, exc_type, exc_val, exc_tb):
        self.is_hunt_active = False
        if exc_type:
            print(f"Hunt failed: {exc_val}")
        else:
            print(f"Hunt for {self.monster_name} completed")

# Using the context manager
def start_hunt(monster_name):
    with MonsterHunt(monster_name) as hunt:
        if hunt.is_hunt_active:
            print("Hunt is in progress")
            # Hunt logic here
            if monster_name == "Rathalos":
                raise Exception("Rathalos escaped!")`,
  },
  {
    title: "Enumerate and Range",
    slug: "enumerate-and-range",
    description:
      "Use enumerate when you need the index and the value, and range when you only need the index.",
    code: `# 1. Enumerate - When you need both index and value
monster_parts = ['Scale+', 'Wing', 'Plate', 'Ruby']

# Basic enumerate - returns (index, value) pairs
for index, part in enumerate(monster_parts):
    print(f"Index {index}: {part}")
    # Output:
    # Index 0: Scale+
    # Index 1: Wing
    # Index 2: Plate
    # Index 3: Ruby

# Enumerate with start index
for index, part in enumerate(monster_parts, start=1):
    print(f"Part #{index}: {part}")
    # Output:
    # Part #1: Scale+
    # Part #2: Wing
    # Part #3: Plate
    # Part #4: Ruby

# 2. Range - When you need precise control over indices
# range(stop) - 0 to stop-1
for i in range(len(monster_parts)):
    print(f"Position {i}: {monster_parts[i]}")

# range(start, stop) - start to stop-1
for i in range(1, len(monster_parts)):  # Skip first element
    print(f"Rare part at {i}: {monster_parts[i]}")

# range(start, stop, step) - start to stop-1 with step
for i in range(0, len(monster_parts), 2):  # Every other part
    print(f"Even index {i}: {monster_parts[i]}")

# 3. When to use each:
# Use enumerate when:
# - You need both index and value
# - You want to track position while iterating
for i, part in enumerate(monster_parts):
    if part.endswith('+'):  # Enhanced parts
        print(f"Enhanced part found at position {i}")

# Use range when:
# - You need to iterate backwards
# - You need to skip elements
# - You need to modify elements at specific indices
for i in range(len(monster_parts) - 1, -1, -1):  # Reverse iteration
    print(f"Processing part {i}: {monster_parts[i]}")

# Use simple for-in when:
# - You only need values
# - Order doesn't matter
for part in monster_parts:
    print(f"Processing: {part}")

# 4. Bounds checking and safety
# Always check bounds when using range with indices
def safe_get_part(parts, index):
    if 0 <= index < len(parts):  # Bounds check
        return parts[index]
    return None

# Safe iteration with range
for i in range(len(monster_parts)):
    part = safe_get_part(monster_parts, i)
    if part:
        print(f"Safe access at {i}: {part}")

# 5. Common patterns
# Iterate over adjacent pairs
for i in range(len(monster_parts) - 1):
    current = monster_parts[i]
    next_part = monster_parts[i + 1]
    print(f"Comparing {current} with {next_part}")

# Iterate over every third element
for i in range(0, len(monster_parts), 3):
    print(f"Every third part at {i}: {monster_parts[i]}")

# Iterate backwards with step
for i in range(len(monster_parts) - 1, -1, -2):
    print(f"Backwards every other at {i}: {monster_parts[i]}")`,
  },
  {
    title: "Array Swapping",
    slug: "array-swapping",
    description: "Swap two items in one line with tuple assignment: a, b = b, a.",
    code: `# Swapping monster positions in a hunt
monsters = ['Rathalos', 'Nargacuga', 'Zinogre']

# Basic swap
monsters[0], monsters[1] = monsters[1], monsters[0]
# Now: ['Nargacuga', 'Rathalos', 'Zinogre']

# Swapping multiple elements
monsters[0], monsters[1], monsters[2] = monsters[2], monsters[0], monsters[1]
# Now: ['Zinogre', 'Nargacuga', 'Rathalos']

# Swapping in a loop (reversing array)
left, right = 0, len(monsters) - 1
while left < right:
    monsters[left], monsters[right] = monsters[right], monsters[left]
    left += 1
    right -= 1`,
  },
  {
    title: "Stacks and Queues",
    slug: "stacks-and-queues",
    description:
      "A list works as a stack with append and pop. For a queue, use collections.deque so taking from the front is O(1).",
    code: `# Using lists as stacks
quest_stack = []
quest_stack.append('Hunt Rathalos')    # Push
quest_stack.append('Capture Nargacuga')
quest_stack.append('Slay Zinogre')

next_quest = quest_stack.pop()         # Pop
# next_quest is 'Slay Zinogre'

# Using deque as a queue
from collections import deque
quest_queue = deque(['Hunt Rathalos', 'Capture Nargacuga'])
quest_queue.append('Slay Zinogre')     # Enqueue
first_quest = quest_queue.popleft()    # Dequeue
# first_quest is 'Hunt Rathalos'

# Stack for tracking monster states
monster_states = []
monster_states.append('Normal')        # Push
monster_states.append('Enraged')
monster_states.append('Exhausted')
current_state = monster_states.pop()   # Pop
# current_state is 'Exhausted'`,
  },
  {
    title: "Sets",
    slug: "sets",
    description: "Sets hold each item once and check membership in O(1) on average.",
    code: `# Unique monster parts from quests
monster_parts = {'Rathalos Scale+', 'Rathalos Wing', 'Rathalos Plate'}
rare_parts = {'Rathalos Plate', 'Rathalos Ruby'}

# Set operations
common_parts = monster_parts & rare_parts  # Intersection
all_parts = monster_parts | rare_parts     # Union
unique_to_quest = monster_parts - rare_parts  # Difference

# Adding and removing
monster_parts.add('Rathalos Tail')
monster_parts.remove('Rathalos Wing')`,
  },
  {
    title: "Dictionaries",
    slug: "dictionaries",
    description: "Dictionaries map keys to values, with O(1) lookups on average.",
    code: `# Monster weakness mapping
monster_weaknesses = {
    'Rathalos': {'dragon': 3, 'flash': 'weak'},
    'Nargacuga': {'thunder': 2, 'pitfall': 'weak'},
    'Zinogre': {'ice': 3, 'shock': 'immune'}
}

# Dictionary comprehension
element_effectiveness = {
    monster: data['dragon']
    for monster, data in monster_weaknesses.items()
    if 'dragon' in data
}

# Get with default
zinogre_water = monster_weaknesses.get('Zinogre', {}).get('water', 0)`,
  },
  {
    title: "List Slicing",
    slug: "list-slicing",
    description:
      "seq[start:stop:step] returns part of a list or string without changing the original.",
    code: `# Quest rewards list
rewards = ['Plate', 'Scale+', 'Wing', 'Ruby', 'Tail', 'Gem']

# Basic slicing
first_three = rewards[:3]      # ['Plate', 'Scale+', 'Wing']
last_two = rewards[-2:]        # ['Tail', 'Gem']
middle = rewards[2:4]          # ['Wing', 'Ruby']

# Step slicing
every_other = rewards[::2]     # ['Plate', 'Wing', 'Tail']
reversed_list = rewards[::-1]  # ['Gem', 'Tail', 'Ruby', 'Wing', 'Scale+', 'Plate']

# Copy list
rewards_backup = rewards[:]`,
  },
  {
    title: "Collections Module",
    slug: "collections-module",
    description:
      "deque, Counter and defaultdict cover most of the queue and counting work in interview problems.",
    code: `from collections import deque, Counter, defaultdict

# Deque for efficient queue operations
quest_queue = deque(['Hunt Rathalos', 'Capture Nargacuga', 'Slay Zinogre'])
quest_queue.append('Hunt Rajang')      # Add to right
quest_queue.appendleft('Hunt Magnamalo')  # Add to left
next_quest = quest_queue.popleft()     # Remove from left

# Counter for counting occurrences
monster_parts = ['Scale+', 'Wing', 'Scale+', 'Plate', 'Scale+', 'Ruby']
part_counts = Counter(monster_parts)
most_common = part_counts.most_common(2)  # [('Scale+', 3), ('Wing', 1)]

# DefaultDict for automatic default values
monster_locations = defaultdict(list)
monster_locations['Ancient Forest'].append('Rathalos')
monster_locations['Coral Highlands'].append('Legiana')
# No KeyError if key doesn't exist
print(monster_locations['Hoarfrost Reach'])  # []`,
  },
  {
    title: "Heap Queue (heapq)",
    slug: "heap-queue-heapq",
    description:
      "heapq keeps a list ordered as a min heap, so the smallest item is always at index 0. Push and pop are O(log n).",
    code: `import heapq

# Priority queue for quest rewards
quest_rewards = []
heapq.heappush(quest_rewards, (1, 'Scale+'))     # Common
heapq.heappush(quest_rewards, (4, 'Ruby'))       # Very Rare
heapq.heappush(quest_rewards, (3, 'Plate'))      # Rare
heapq.heappush(quest_rewards, (2, 'Wing'))       # Uncommon

# Get rarest items first
rarest_item = heapq.heappop(quest_rewards)  # (1, 'Scale+')

# Find n smallest/largest
monsters = [(4, 'Rathalos'), (2, 'Jagras'), (5, 'Fatalis'), 
           (3, 'Nargacuga'), (1, 'Kelbi')]
weakest = heapq.nsmallest(2, monsters)  # First 2 weakest
strongest = heapq.nlargest(2, monsters)  # First 2 strongest`,
  },
  {
    title: "Classes and Objects",
    slug: "classes-and-objects",
    description: "A class groups data with the methods that work on it.",
    code: `class Monster:
    def __init__(self, name, element, weakness):
        self.name = name
        self.element = element
        self.weakness = weakness
        self.health = 100
        self.is_enraged = False

    def take_damage(self, amount):
        self.health -= amount
        if self.health < 30 and not self.is_enraged:
            self.enrage()

    def enrage(self):
        self.is_enraged = True
        print(f"{self.name} is enraged!")

    def get_status(self):
        return f"{self.name} ({self.health}% HP) - {'Enraged' if self.is_enraged else 'Normal'}"

# Creating monster instances
rathalos = Monster("Rathalos", "Fire", "Dragon")
nargacuga = Monster("Nargacuga", "None", "Thunder")

# Using the monsters
rathalos.take_damage(50)
print(rathalos.get_status())  # Rathalos (50% HP) - Normal
rathalos.take_damage(30)
print(rathalos.get_status())  # Rathalos (20% HP) - Enraged

# Inheritance example
class ElderDragon(Monster):
    def __init__(self, name, element, weakness, special_ability):
        super().__init__(name, element, weakness)
        self.special_ability = special_ability

    def use_special_ability(self):
        print(f"{self.name} uses {self.special_ability}!")

fatalis = ElderDragon("Fatalis", "Fire", "Dragon", "Black Flame")
fatalis.use_special_ability()  # Fatalis uses Black Flame!`,
  },
];

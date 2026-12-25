import type { Concept } from "@/components/features/CSMath/types";

export const allConcepts: Concept[] = [
  {
    id: 1,
    title: "Set Theory: Union of Monster Territories",
    category: "Set Theory",
    monsterHunterExample:
      "When Rathalos and Rathian share a territory, their combined hunting grounds form a union. Just like how the Ancient Forest and Wildspire Waste can overlap during certain hunts. If Rathalos can be found in areas {1, 2, 3} and Rathian in areas {2, 3, 4}, their combined territory is {1, 2, 3, 4} - all areas where either monster can appear.",
    clrsExplanation:
      "In CLRS, set union (A ∪ B) represents all elements that are in either set A or set B. This is fundamental for understanding data structures like disjoint sets, which are used in algorithms like Kruskal's Algorithm's minimum spanning tree. The union operation helps us efficiently combine different sets of data while maintaining their relationships.",
    mathematicalNotation:
      "A ∪ B = {x | x ∈ A or x ∈ B}\n\nBreaking this down:\n- A ∪ B means 'A union B' (all elements in either set)\n- {x | ...} means 'the set of all x such that...'\n- x ∈ A means 'x is an element of set A'\n\nExample with monster territories:\nIf:\nA = {1, 2, 3} (Rathalos areas)\nB = {2, 3, 4} (Rathian areas)\nThen:\nA ∪ B = {1, 2, 3, 4} (all areas where either monster appears)",
    plain: {
      title: "Set Theory: Union",
      example:
        "Two people follow different topics. Ana follows {python, graphs, sql} and Ben follows {graphs, rust}. The topics followed by either of them are the union, {python, graphs, sql, rust}. Graphs appears only once, because a set holds each element only once.",
      notation:
        "A ∪ B = {x | x ∈ A or x ∈ B}\n\nBreaking this down:\n- A ∪ B means 'A union B' (all elements in either set)\n- {x | ...} means 'the set of all x such that...'\n- x ∈ A means 'x is an element of set A'\n\nExample:\nIf:\nA = {1, 2, 3}\nB = {2, 3, 4}\nThen:\nA ∪ B = {1, 2, 3, 4}",
    },
  },
  {
    id: 2,
    title: "Graph Theory: Monster Migration Patterns",
    category: "Graph Theory",
    monsterHunterExample:
      "Think of each monster's nest as a node, and their migration paths as edges. When Nergigante moves between regions, it creates an adjacency list of possible locations. For example, if Nergigante can move from its nest to areas 2, 3, and 5, but not directly to area 4, this creates specific connections in our graph that help us predict its movement patterns.",
    clrsExplanation:
      "In CLRS, graphs are fundamental for representing relationships between objects. Nodes (vertices) represent entities, and edges represent relationships between them. This structure is crucial for algorithms like Dijkstra's Algorithm shortest path and depth-first search, which help us solve problems like finding the most efficient route between locations or detecting cycles in a graph of dependencies.",
    mathematicalNotation:
      "G = (V, E) where V is the set of vertices and E is the set of edges\n\nBreaking this down:\n- G represents the entire graph\n- V is the set of vertices (nodes/locations)\n- E is the set of edges (connections/paths)\n\nExample with monster migration:\nIf a monster can move between 4 areas:\nV = {1, 2, 3, 4} (the areas)\nE = {(1,2), (2,3), (3,4), (1,4)} (possible movements)\nThis means the monster can move:\n1 → 2 → 3 → 4 or 1 → 4 directly",
    plain: {
      title: "Graph Theory: Vertices and Edges",
      example:
        "A map of direct flights is a graph: each airport is a vertex and each direct flight is an edge. If Boston has direct flights to Chicago, Denver and Miami but not to Seattle, its adjacency list is [Chicago, Denver, Miami], and reaching Seattle means following a path through other airports.",
      notation:
        "G = (V, E) where V is the set of vertices and E is the set of edges\n\nBreaking this down:\n- G represents the entire graph\n- V is the set of vertices (nodes/locations)\n- E is the set of edges (connections/paths)\n\nExample:\nA graph with 4 vertices:\nV = {1, 2, 3, 4}\nE = {(1,2), (2,3), (3,4), (1,4)}\nWith undirected edges you can travel\n1 → 2 → 3 → 4, or go from 1 to 4 directly",
    },
  },
  {
    id: 3,
    title: "Big-O Analysis: Monster Attack Patterns",
    category: "Algorithm Analysis",
    monsterHunterExample:
      "When facing a Diablos, its charge attack takes O(1) time to initiate, but its burrowing attack takes O(n) time where n is the distance it needs to travel. Think of it like this: the charge is instant (constant time), but the burrow gets longer the farther it needs to go (linear time). This helps us predict and prepare for different attack patterns based on their time complexity.",
    clrsExplanation:
      "Big-O notation describes the upper bound of an algorithm's time complexity. It's crucial for understanding how algorithms scale with input size. For example, a linear search (O(n)) might be fine for a short list, but for a large sorted one, we'd want a binary search (O(log n)) instead. This concept helps us choose the most efficient algorithms for different situations.",
    mathematicalNotation:
      "O(f(n)) = {g(n) | ∃c > 0, n₀ > 0 : 0 ≤ g(n) ≤ c·f(n) ∀n ≥ n₀}\n\nBreaking this down:\n- O(f(n)) means 'order of f(n)'\n- ∃ means 'there exists'\n- ∀ means 'for all'\n- The equation says g(n) grows no faster than f(n) times some constant\n\nExample with monster attacks:\n- Charge attack: O(1) (constant time, same duration always)\n- Burrow attack: O(n) (time increases linearly with distance)\n- Area attack: O(n²) (time increases quadratically with area size)",
    plain: {
      title: "Big-O Analysis: Growth Rates",
      example:
        "Reading an array element by its index takes the same time whether the array holds ten items or ten million: O(1). Scanning an unsorted list for a value takes time proportional to its length: O(n). Comparing every pair of items, as a simple duplicate check does, takes O(n²), so doubling the list roughly quadruples the work.",
      notation:
        "O(f(n)) = {g(n) | ∃c > 0, n₀ > 0 : 0 ≤ g(n) ≤ c·f(n) ∀n ≥ n₀}\n\nBreaking this down:\n- O(f(n)) means 'order of f(n)'\n- ∃ means 'there exists'\n- ∀ means 'for all'\n- The equation says g(n) grows no faster than f(n) times some constant\n\nExamples:\n- Reading an array element by index: O(1)\n- Scanning a list once: O(n)\n- Comparing every pair of elements: O(n²)",
    },
  },
  {
    id: 4,
    title: "Probability: Monster Drop Rates",
    category: "Probability",
    monsterHunterExample:
      "When hunting a Rathalos, the chance of getting a Rathalos Plate (1%) is like a Bernoulli trial - each carve is an independent event with a small probability of success. Think of it like rolling a 100-sided die where only one side gives you the rare drop.",
    clrsExplanation:
      "In CLRS, probability theory is essential for analyzing randomized algorithms. The expected value and probability distributions help us understand average-case performance. For example, when analyzing quicksort's average case, we use probability to show that random pivot selection leads to balanced partitions most of the time, resulting in O(n log n) average time complexity.",
    mathematicalNotation:
      "E[X] = Σ x·P(X=x) for discrete random variables\n\nThis notation means:\n- E[X] is the expected value (average outcome)\n- Σ means 'sum of'\n- x represents each possible outcome\n- P(X=x) is the probability of that outcome\n\nFor example, if a monster has three possible drops with probabilities:\n- Common drop (80%): worth 1 point\n- Rare drop (15%): worth 10 points\n- Ultra rare drop (5%): worth 100 points\n\nThe expected value would be:\nE[X] = (1 × 0.8) + (10 × 0.15) + (100 × 0.05) = 7.3 points per hunt",
    plain: {
      title: "Probability: Expected Value",
      example:
        "Flipping a fair coin is a Bernoulli trial: there is one outcome that counts as success, it has probability 1/2, and each flip is independent of the others. A rare event works the same way. If a flaky test fails on 1% of runs, each run is a Bernoulli trial with success probability 0.01, like rolling a 100 sided die and waiting for one particular face.",
      notation:
        "E[X] = Σ x·P(X=x) for discrete random variables\n\nThis notation means:\n- E[X] is the expected value (average outcome)\n- Σ means 'sum of'\n- x represents each possible outcome\n- P(X=x) is the probability of that outcome\n\nFor example, a game pays out with these probabilities:\n- Common prize (80%): worth 1 point\n- Rare prize (15%): worth 10 points\n- Very rare prize (5%): worth 100 points\n\nThe expected value would be:\nE[X] = (1 × 0.8) + (10 × 0.15) + (100 × 0.05) = 7.3 points per play",
    },
  },
  {
    id: 5,
    title: "Number Theory: Monster Health and Damage",
    category: "Number Theory",
    monsterHunterExample:
      "Monster attack patterns often loop. If a Rathalos repeats a cycle of 7 moves and you have watched 23 moves since the fight started, the next move is move 23 mod 7 = 2 of its cycle, counting from 0. Like a clock wrapping around after 12 hours, the count wraps back to the start every 7 moves.",
    clrsExplanation:
      "In CLRS, number theory concepts like modular arithmetic and greatest common divisors are crucial for cryptographic algorithms and hashing functions. For instance, the RSA encryption algorithm relies heavily on modular arithmetic to create secure public-key cryptography. Understanding how numbers wrap around in modular systems helps us design efficient algorithms for data security and integrity checks.",
    mathematicalNotation:
      "a ≡ b (mod n) means n divides (a - b)\n\nBreaking this down:\n- ≡ means 'is congruent to'\n- mod n means 'modulo n' (the remainder after division by n)\n- The statement 'a ≡ b (mod n)' is read as 'a is congruent to b modulo n'\n\nExample with monster health:\nIf a monster has 1000 health and takes 300 damage:\n1000 ≡ 700 (mod 300) because 300 divides (1000 - 700)\nThis is like saying both 1000 and 700 leave the same remainder when divided by 300",
    plain: {
      title: "Number Theory: Modular Arithmetic",
      example:
        "A clock does arithmetic modulo 12: four hours after 10 o'clock it is 2 o'clock, because (10 + 4) mod 12 = 2. Hash tables use the same idea to turn a large key into a bucket index. With 8 buckets, key 29 goes in bucket 29 mod 8 = 5.",
      notation:
        "a ≡ b (mod n) means n divides (a - b)\n\nBreaking this down:\n- ≡ means 'is congruent to'\n- mod n means 'modulo n' (the remainder after division by n)\n- The statement 'a ≡ b (mod n)' is read as 'a is congruent to b modulo n'\n\nExample:\n29 ≡ 5 (mod 8) because 8 divides (29 - 5) = 24\nBoth 29 and 5 leave a remainder of 5 when divided by 8",
    },
  },
  {
    id: 6,
    title: "Linear Algebra: Monster Movement Vectors",
    category: "Linear Algebra",
    monsterHunterExample:
      "When a Kushala Daora creates a tornado, its movement can be represented as a vector in 3D space. The wind pressure affecting hunters is a scalar multiple of this vector. Think of it like tracking a monster's position in the Ancient Forest - you need three numbers to pinpoint its exact location: how far east/west, north/south, and up/down it is from the camp.",
    clrsExplanation:
      "In CLRS, linear algebra appears in Strassen's algorithm, which multiplies matrices faster than the obvious O(n³) method, and in the matrix operations chapter, which solves systems of linear equations with LUP decomposition. Writing data as vectors and matrices lets one operation act on many values at once, which is why these methods matter in graphics, scientific computing and machine learning.",
    mathematicalNotation:
      "v = [x, y, z] where x, y, z ∈ ℝ\n\nThis notation represents:\n- v is a vector (a quantity with both magnitude and direction)\n- [x, y, z] shows the vector's components in 3D space\n- x, y, z are real numbers (∈ ℝ means 'is an element of the set of real numbers')\n\nExample with monster movement:\nIf a monster moves 5 units east, 3 units north, and 2 units up:\nv = [5, 3, 2]\nThe magnitude (total distance moved) would be √(5² + 3² + 2²) = √38 ≈ 6.16 units",
    plain: {
      title: "Linear Algebra: Vectors",
      example:
        "A drone's position relative to its launch pad can be written as a vector of three numbers: how far east, how far north and how high it is. If it flies 5 meters east, 3 meters north and climbs 2 meters, its displacement is [5, 3, 2]. Multiplying every component by 2, a scalar multiple, describes a flight twice as far in the same direction.",
      notation:
        "v = [x, y, z] where x, y, z ∈ ℝ\n\nThis notation represents:\n- v is a vector (a quantity with both magnitude and direction)\n- [x, y, z] shows the vector's components in 3D space\n- x, y, z are real numbers (∈ ℝ means 'is an element of the set of real numbers')\n\nExample:\nIf something moves 5 units east, 3 units north, and 2 units up:\nv = [5, 3, 2]\nThe magnitude (the straight line distance) would be √(5² + 3² + 2²) = √38 ≈ 6.16 units",
    },
  },
  {
    id: 7,
    title: "Recurrence Relations: Monster Attack Patterns",
    category: "Algorithm Analysis",
    monsterHunterExample:
      "A Teostra's supernova attack follows a pattern: every 100 seconds, it charges up (T(n) = T(n-1) + 100). This is similar to how merge sort's time complexity can be expressed recursively. Think of it like predicting when a monster will enrage - if it enrages every 5 minutes, and the last enrage was at 10:00, you know the next one will be at 10:05.",
    clrsExplanation:
      "In CLRS, recurrence relations help us analyze recursive algorithms by expressing their running time in terms of smaller inputs. This is crucial for understanding how algorithms like merge sort and quicksort work. The recurrence relation T(n) = 2T(n/2) + O(n) tells us that to sort n elements, we need to sort two halves of size n/2 and then combine them in linear time.",
    mathematicalNotation:
      "T(n) = 2T(n/2) + O(n) for merge sort\n\nBreaking this down:\n- T(n) represents the time to sort n elements\n- 2T(n/2) means we sort two halves of size n/2\n- O(n) represents the linear time to merge the sorted halves\n\nExample with monster patterns:\nIf a monster has a pattern that repeats every 100 seconds:\nT(n) = T(n-1) + 100\nWhere:\n- T(n) is the time of the nth occurrence\n- T(n-1) is the time of the previous occurrence\n- 100 is the fixed interval between occurrences",
    plain: {
      title: "Recurrence Relations: Running Time",
      example:
        "A recurrence defines a value in terms of earlier values. If a backup job runs every 100 seconds, the time of its nth run is T(n) = T(n - 1) + 100, which unrolls to T(n) = T(1) + 100(n - 1). Merge sort's running time is written the same way: sorting n items costs two sorts of n/2 items plus a merge that takes linear time.",
      notation:
        "T(n) = 2T(n/2) + O(n) for merge sort\n\nBreaking this down:\n- T(n) represents the time to sort n elements\n- 2T(n/2) means we sort two halves of size n/2\n- O(n) represents the linear time to merge the sorted halves\n\nExample with a repeating job:\nIf a job runs every 100 seconds:\nT(n) = T(n-1) + 100\nWhere:\n- T(n) is the time of the nth run\n- T(n-1) is the time of the previous run\n- 100 is the fixed interval between runs",
    },
  },
  {
    id: 8,
    title: "Set Theory: Monster Weaknesses",
    category: "Set Theory",
    monsterHunterExample:
      "A monster's elemental weaknesses form a set of vulnerabilities. When using a weapon with multiple elements, we're effectively taking the intersection of these weakness sets. For example, if a monster is weak to both fire and water, and your weapon deals both types of damage, you're hitting the intersection of its weaknesses.",
    clrsExplanation:
      "In CLRS, set operations like intersection and difference are fundamental for algorithms involving multiple data sets or conditions. For instance, when implementing a graph algorithm, we often need to find the intersection of two sets of vertices or edges. Set theory helps us reason about the relationships between different parts of our data structures and algorithms.",
    mathematicalNotation:
      "A ∩ B = {x | x ∈ A and x ∈ B}\n\nBreaking this down:\n- A ∩ B means 'A intersection B' (elements common to both sets)\n- {x | ...} means 'the set of all x such that...'\n- x ∈ A means 'x is an element of set A'\n\nExample with monster weaknesses:\nIf:\nA = {fire, water, thunder} (monster's weaknesses)\nB = {fire, ice, dragon} (your weapon's elements)\nThen:\nA ∩ B = {fire} (the common element that will be most effective)",
    plain: {
      title: "Set Theory: Intersection",
      example:
        "If one store stocks {apples, bread, milk} and another stocks {bread, eggs, milk}, the items you can buy at both stores are the intersection, {bread, milk}. Finding the people who belong to two groups at once is the same operation on the two member lists.",
      notation:
        "A ∩ B = {x | x ∈ A and x ∈ B}\n\nBreaking this down:\n- A ∩ B means 'A intersection B' (elements common to both sets)\n- {x | ...} means 'the set of all x such that...'\n- x ∈ A means 'x is an element of set A'\n\nExample:\nIf:\nA = {apples, bread, milk}\nB = {bread, eggs, milk}\nThen:\nA ∩ B = {bread, milk}",
    },
  },
  {
    id: 9,
    title: "Graph Theory: Monster Territory Mapping",
    category: "Graph Theory",
    monsterHunterExample:
      "Mapping a monster's territory is like creating a directed graph where nodes are locations and edges are possible movement paths. The adjacency matrix tells us which areas are connected. For example, in the Ancient Forest, if a Rathalos can fly from Area 1 to Area 3, but not directly to Area 5, this creates specific connections in our graph.",
    clrsExplanation:
      "In CLRS, graph representations like adjacency matrices and lists are crucial for implementing graph algorithms efficiently. These data structures help us solve problems like finding the shortest path between two locations or determining whether one vertex can reach another. Graph theory provides the foundation for many important algorithms in computer science.",
    mathematicalNotation:
      "A[i][j] = 1 if edge (i,j) exists, 0 otherwise\n\nBreaking this down:\n- A is the adjacency matrix\n- i and j are indices representing nodes (locations)\n- A[i][j] = 1 means there's a direct path from node i to node j\n- A[i][j] = 0 means there's no direct path\n\nExample with monster territory:\nIf we have 3 areas:\nA = [\n  [0, 1, 1]  # Area 1 can reach Areas 2 and 3\n  [1, 0, 0]  # Area 2 can only reach Area 1\n  [0, 1, 0]  # Area 3 can only reach Area 2\n]",
    plain: {
      title: "Graph Theory: Adjacency Matrix",
      example:
        "The one way streets of a small town form a directed graph. An adjacency matrix records them in a grid: the entry in row i and column j is 1 if a street runs directly from intersection i to intersection j, and 0 if not. Checking for a street is a single lookup, at the cost of storing a value for every pair of intersections.",
      notation:
        "A[i][j] = 1 if edge (i,j) exists, 0 otherwise\n\nBreaking this down:\n- A is the adjacency matrix\n- i and j are indices representing nodes (locations)\n- A[i][j] = 1 means there's a direct path from node i to node j\n- A[i][j] = 0 means there's no direct path\n\nExample with 3 vertices:\nA = [\n  [0, 1, 1]  # vertex 1 has edges to vertices 2 and 3\n  [1, 0, 0]  # vertex 2 has an edge to vertex 1\n  [0, 1, 0]  # vertex 3 has an edge to vertex 2\n]",
    },
  },
  {
    id: 10,
    title: "Probability: Monster Behavior States",
    category: "Probability",
    monsterHunterExample:
      "A monster's state transitions (normal → enraged → exhausted) can be modeled as a Markov chain, where the probability of transitioning depends only on the current state. For example, if a monster is enraged, it has a 70% chance to stay enraged, 20% chance to return to normal, and 10% chance to become exhausted in the next time step.",
    clrsExplanation:
      "Markov chains are not a chapter of CLRS, but they build on its probability appendix. A Markov chain models a system whose next state depends only on its current state, not on how it got there. Random walks are the classic example, and they are used to analyze randomized algorithms such as the random walk algorithm for 2-SAT.",
    mathematicalNotation:
      "P(Xₙ₊₁ = x | Xₙ = xₙ, ..., X₁ = x₁) = P(Xₙ₊₁ = x | Xₙ = xₙ)\n\nBreaking this down:\n- P(...) means 'probability of...'\n- Xₙ represents the state at time n\n- | means 'given that'\n- The equation shows that the next state only depends on the current state\n\nExample with monster states:\nTransition probabilities from enraged state:\nP(normal | enraged) = 0.2\nP(enraged | enraged) = 0.7\nP(exhausted | enraged) = 0.1",
    plain: {
      title: "Probability: Markov Chains",
      example:
        "Weather can be modeled as a Markov chain if tomorrow depends only on today. Suppose a rainy day is followed by another rainy day 70% of the time, a cloudy day 20% of the time and a sunny day 10% of the time. Those three numbers describe the rainy state completely: how many rainy days came before does not change them.",
      notation:
        "P(Xₙ₊₁ = x | Xₙ = xₙ, ..., X₁ = x₁) = P(Xₙ₊₁ = x | Xₙ = xₙ)\n\nBreaking this down:\n- P(...) means 'probability of...'\n- Xₙ represents the state at time n\n- | means 'given that'\n- The equation shows that the next state only depends on the current state\n\nExample:\nTransition probabilities from the rainy state:\nP(rainy | rainy) = 0.7\nP(cloudy | rainy) = 0.2\nP(sunny | rainy) = 0.1\nThe probabilities leaving a state always add up to 1",
    },
  },
  {
    id: 11,
    title: "Floor and Ceiling: Monster Health Thresholds",
    category: "Algorithm Analysis",
    monsterHunterExample:
      "When calculating damage thresholds for breaking monster parts, we use floor and ceiling functions. For example, if a monster's tail requires 1000 damage to sever, and you deal 350 damage per hit, you'll need ⌈1000/350⌉ = 3 hits to break it. The ceiling function ensures we round up to account for partial damage.",
    clrsExplanation:
      "In CLRS, floor and ceiling functions are essential for analyzing algorithms that deal with integer operations or discrete steps. They help us calculate exact bounds for algorithms that can't perform fractional operations. For instance, in binary search, we use floor division to find the middle element, ensuring we always get a valid array index.",
    mathematicalNotation:
      "⌊x⌋ ≤ x < ⌊x⌋ + 1\n⌈x⌉ - 1 < x ≤ ⌈x⌉\n\nBreaking this down:\n- ⌊x⌋ is the greatest integer less than or equal to x\n- ⌈x⌉ is the smallest integer greater than or equal to x\n\nExample with monster damage:\nIf damage required = 1000 and damage per hit = 350:\nNumber of hits needed = ⌈1000/350⌉ = ⌈2.857⌉ = 3\nThis ensures we account for partial damage in the final hit",
    plain: {
      title: "Floor and Ceiling: Rounding to Whole Numbers",
      example:
        "A file of 1000 bytes split into packets that hold 350 bytes each needs ⌈1000/350⌉ = 3 packets: two full ones and a third that is only partly used. Rounding down instead, ⌊1000/350⌋ = 2 counts only the packets that are completely full.",
      notation:
        "⌊x⌋ ≤ x < ⌊x⌋ + 1\n⌈x⌉ - 1 < x ≤ ⌈x⌉\n\nBreaking this down:\n- ⌊x⌋ is the greatest integer less than or equal to x\n- ⌈x⌉ is the smallest integer greater than or equal to x\n\nExample:\nIf a file has 1000 bytes and each packet holds 350:\nPackets needed = ⌈1000/350⌉ = ⌈2.857⌉ = 3\nFull packets = ⌊1000/350⌋ = ⌊2.857⌋ = 2",
    },
  },
  {
    id: 12,
    title: "Logical Operations: Monster Status Effects",
    category: "Algorithm Analysis",
    monsterHunterExample:
      "When a monster is both poisoned (P) and paralyzed (Q), we can represent its status as P ∧ Q. If it's either poisoned or paralyzed, but not both, that's P ⊕ Q. These logical operations help us track and predict monster behavior patterns and status effect interactions.",
    clrsExplanation:
      "In CLRS, logical operations are fundamental for algorithm correctness proofs and boolean logic in computer science. They help us express complex conditions and relationships between different states or conditions in our algorithms. For example, in binary search, we use logical operations to determine which half of the array to search next.",
    mathematicalNotation:
      "P ∧ Q (AND): Both conditions are true\nP ∨ Q (OR): At least one condition is true\nP ⊕ Q (XOR): Exactly one condition is true\n¬P (NOT): The opposite of P\n\nExample with monster status:\nIf:\nP = monster is poisoned\nQ = monster is paralyzed\nThen:\nP ∧ Q = monster is both poisoned and paralyzed\nP ⊕ Q = monster is either poisoned or paralyzed, but not both\n¬P = monster is not poisoned",
    plain: {
      title: "Logical Operations: AND, OR, XOR, NOT",
      example:
        "A deploy might go ahead only if the tests pass (P) and the review is approved (Q): P ∧ Q. An alert might fire if the disk is full or memory is low: P ∨ Q. A hallway light with a switch at each end, where flipping either switch changes the light, behaves like XOR: P ⊕ Q.",
      notation:
        "P ∧ Q (AND): Both conditions are true\nP ∨ Q (OR): At least one condition is true\nP ⊕ Q (XOR): Exactly one condition is true\n¬P (NOT): The opposite of P\n\nExample:\nIf:\nP = the tests pass\nQ = the review is approved\nThen:\nP ∧ Q = the tests pass and the review is approved\nP ⊕ Q = exactly one of the two is true\n¬P = the tests do not pass",
    },
  },
  {
    id: 13,
    title: "Product Notation: Monster Drop Combinations",
    category: "Probability",
    monsterHunterExample:
      "When calculating the probability of getting specific combinations of monster drops, we use product notation. For example, if a monster has three possible drop slots, each with different probabilities, the chance of getting a specific combination is the product of the individual probabilities, as long as each slot is rolled independently.",
    clrsExplanation:
      "In CLRS, product notation is used in probability theory and combinatorics to calculate the probability of multiple independent events occurring together. This is crucial for analyzing randomized algorithms and understanding the likelihood of different outcomes in complex systems.",
    mathematicalNotation:
      "∏(i=1 to n) P(i) = P(1) × P(2) × ... × P(n)\n\nBreaking this down:\n- ∏ means 'product of'\n- P(i) represents the probability of event i\n- The expression multiplies all probabilities from 1 to n\n- The product is the chance that every event happens only when the events are independent\n\nExample with monster drops:\nIf a monster has three independent drop slots with probabilities:\n- Slot 1: 10% chance of rare drop\n- Slot 2: 5% chance of rare drop\n- Slot 3: 2% chance of rare drop\nThen:\nP(all rare drops) = ∏(i=1 to 3) P(i) = 0.1 × 0.05 × 0.02 = 0.0001 (0.01%)",
    plain: {
      title: "Product Notation: Independent Events",
      example:
        "If three servers are each up 99% of the time and fail independently, the chance that all three are up at once is 0.99 × 0.99 × 0.99 ≈ 0.970. Multiplying only works because the failures are independent. If the servers shared a power supply, one failure would make the others more likely.",
      notation:
        "∏(i=1 to n) P(i) = P(1) × P(2) × ... × P(n)\n\nBreaking this down:\n- ∏ means 'product of'\n- P(i) represents the probability of event i\n- The expression multiplies all probabilities from 1 to n\n- The product is the chance that every event happens only when the events are independent\n\nExample with three independent events:\n- Event 1: probability 0.1\n- Event 2: probability 0.05\n- Event 3: probability 0.02\nThen:\nP(all three) = ∏(i=1 to 3) P(i) = 0.1 × 0.05 × 0.02 = 0.0001 (0.01%)",
    },
  },
  {
    id: 14,
    title: "Proper Subsets: Monster Territory Hierarchies",
    category: "Set Theory",
    monsterHunterExample:
      "A monster's territory can be represented as a proper subset of the entire map. For example, if Rathalos's territory (A) is a proper subset of the Ancient Forest (B), written as A ⊂ B, it means Rathalos can only appear in certain areas of the forest, but not all of them.",
    clrsExplanation:
      "In CLRS, proper subset relationships are important for understanding hierarchical data structures and containment relationships. This concept is fundamental in algorithms that deal with set operations, such as those used in graph theory and database operations.",
    mathematicalNotation:
      "A ⊂ B means A is a proper subset of B\n\nBreaking this down:\n- A ⊂ B means every element of A is in B\n- But B contains at least one element not in A\n- This is different from A ⊆ B, which allows A to equal B\n\nExample with monster territories:\nIf:\nA = {Area 1, Area 2} (Rathalos's territory)\nB = {Area 1, Area 2, Area 3, Area 4} (Ancient Forest)\nThen:\nA ⊂ B because Rathalos can only appear in Areas 1 and 2,\nbut the forest contains additional areas (3 and 4)",
    plain: {
      title: "Set Theory: Proper Subsets",
      example:
        "The vowels {a, e, i, o, u} are a proper subset of the English alphabet: every vowel is a letter, and the alphabet has letters that are not vowels. The alphabet is a subset of itself, but not a proper subset, because nothing in it is left out.",
      notation:
        "A ⊂ B means A is a proper subset of B\n\nBreaking this down:\n- A ⊂ B means every element of A is in B\n- But B contains at least one element not in A\n- This is different from A ⊆ B, which allows A to equal B\n\nExample:\nIf:\nA = {1, 2}\nB = {1, 2, 3, 4}\nThen:\nA ⊂ B because every element of A is in B,\nand B also contains 3 and 4",
    },
  },
  {
    id: 15,
    title: "Binary Logarithms: Monster Search Patterns",
    category: "Algorithm Analysis",
    monsterHunterExample:
      "When searching for a monster in a sorted list of possible locations, binary search takes lg(n) steps to find the monster. For example, if there are 1000 possible locations, we need at most lg(1000) ≈ 10 steps to find the monster's exact location.",
    clrsExplanation:
      "In CLRS, binary logarithms are crucial for analyzing divide-and-conquer algorithms like binary search and merge sort. The lg(n) notation specifically refers to logarithms with base 2, which is common in computer science since many algorithms divide problems into two parts at each step.",
    mathematicalNotation:
      "lg(n) = log₂(n)\n\nBreaking this down:\n- lg(n) is the logarithm of n with base 2\n- It answers the question: '2 raised to what power equals n?'\n- This is different from ln(n), which uses base e\n\nExample with monster search:\nIf n = 1000 possible locations:\nlg(1000) ≈ 9.97\nThis means we need at most 10 steps to find the monster\nin a binary search of 1000 sorted locations",
    plain: {
      title: "Binary Logarithms: Halving Steps",
      example:
        "Guessing a number from 1 to 1000, where each wrong guess is answered with higher or lower, takes at most 10 guesses if you always pick the middle. Each guess halves the range, and 2¹⁰ = 1024 is the first power of 2 that reaches 1000. That count of halvings is the binary logarithm: lg(1000) ≈ 9.97.",
      notation:
        "lg(n) = log₂(n)\n\nBreaking this down:\n- lg(n) is the logarithm of n with base 2\n- It answers the question: '2 raised to what power equals n?'\n- This is different from ln(n), which uses base e\n\nExample:\nIf n = 1000 sorted values:\nlg(1000) ≈ 9.97\nThis means binary search needs at most 10 comparisons\nto find a value among 1000 sorted values",
    },
  },
];

export const conceptView = (concept: Concept, monsterHunter: boolean) =>
  monsterHunter
    ? {
        title: concept.title,
        exampleHeading: "Monster Hunter Example",
        example: concept.monsterHunterExample,
        notation: concept.mathematicalNotation,
      }
    : {
        title: concept.plain.title,
        exampleHeading: "Example",
        example: concept.plain.example,
        notation: concept.plain.notation,
      };

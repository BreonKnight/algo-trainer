import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const shellSortPattern: AlgorithmPattern = {
  title: "Shell Sort Algorithm",
  description:
    "An optimization of insertion sort that allows the exchange of items that are far apart. The idea is to arrange the list of elements so that, starting from any position, taking every hth element produces a sorted list. Such a list is said to be h-sorted. The algorithm starts with a large gap and reduces it until it becomes 1, at which point it becomes a regular insertion sort.",
  timeComplexity:
    "O(n²) worst case; no tight average bound is known for the n/2, n/4, ... gap sequence",
  spaceComplexity: "O(1)",
  pseudocode: `// Insertion sort on elements gap apart, with the gap halved each round
SHELL-SORT(A)
    n ← length(A)
    gap ← ⌊n / 2⌋
    while gap > 0
        for i ← gap to n - 1
            temp ← A[i]
            j ← i
            while j ≥ gap and A[j - gap] > temp
                A[j] ← A[j - gap]       // shift the larger value up by gap
                j ← j - gap
            A[j] ← temp
        gap ← ⌊gap / 2⌋
    return A
`,
  keySteps: [
    "Start with gap = n // 2",
    "For each i from gap to n - 1, insert A[i] into its chain of elements gap apart by shifting larger values up",
    "Halve the gap with integer division and repeat",
    "The last round uses gap 1, which is a plain insertion sort on a nearly sorted array",
  ],
  procedures: {
    "SHELL-SORT": "shell_sort",
  },
  example: `shell_sort([12, 34, 54, 2, 3]) -> [2, 3, 12, 34, 54]
  n = 5

  gap = 5 // 2 = 2: insertion sort each chain of elements 2 apart
    i = 2: 54 vs 12, already in order
    i = 3: 2 vs 34, shift 34 right -> [12, 34, 54, 34, 3] then place 2 -> [12, 2, 54, 34, 3]
    i = 4: 3 vs 54, shift; 3 vs 12, shift; place 3 -> [3, 2, 12, 34, 54]
  after gap 2: [3, 2, 12, 34, 54]

  gap = 2 // 2 = 1: plain insertion sort, with little left to move
    i = 1: 2 < 3, shift 3 and place 2 -> [2, 3, 12, 34, 54]
    the rest are already in order
  after gap 1: [2, 3, 12, 34, 54]

  gap = 0, so the loop ends.
`,
  implementation: `def shell_sort(arr):
    n = len(arr)
    
    # Start with a big gap, then reduce the gap
    gap = n // 2
    
    # Do a gapped insertion sort for this gap size
    while gap > 0:
        # Do insertion sort for elements at positions i, i+gap, i+2*gap, ...
        for i in range(gap, n):
            # Save current element
            temp = arr[i]
            
            # Shift earlier gap-sorted elements up until the correct
            # location for arr[i] is found
            j = i
            while j >= gap and arr[j - gap] > temp:
                arr[j] = arr[j - gap]
                j -= gap
            
            # Put temp (the original arr[i]) in its correct location
            arr[j] = temp
        
        # Reduce the gap
        gap //= 2
    
    return arr`,
  category: "Sorting",
  keyPoints: [
    "Optimization of insertion sort",
    "In-place sorting algorithm",
    "Not stable (may change relative order of equal elements)",
    "Performance depends on gap sequence",
  ],
  commonUseCases: [
    "Medium-sized arrays",
    "When memory is limited",
    "When stability is not required",
    "Embedded systems",
  ],
  relatedPatterns: ["Insertion Sort", "Comb Sort", "Bubble Sort"],
  tips: [
    "Halving the gap (Shell's original sequence) gives O(n²) in the worst case; Knuth's 1, 4, 13, 40, ... gives O(n^1.5) and Ciura's sequence is faster in practice.",
    "The last pass always has gap 1, which is plain insertion sort, so the result is sorted whatever gaps come before it.",
    "Shell sort is in place with O(1) extra space, but it is not stable: gapped moves can swap the order of equal elements.",
    "For nearly sorted data, plain insertion sort is usually the better choice; the large gaps help most when elements are far from their final positions.",
  ],
};

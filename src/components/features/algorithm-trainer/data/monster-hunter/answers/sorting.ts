import type { MonsterHunterAnswer } from "./types";

export const sortingAnswers: Record<string, MonsterHunterAnswer> = {
  "Quick Sort": {
    aliases: {
      partition: "split_pile",
      quick_sort: "sort_haul",
      quick_sort_wrapper: "sort_material_haul",
    },
    implementation: `def split_pile(arr, low, high):
    """Lomuto split: the last material in the range is the pivot."""
    pivot = arr[high]

    # End of the pile of values at most the pivot
    i = low - 1

    for j in range(low, high):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]

    # Drop the pivot right after the smaller pile, its final place
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1

def sort_haul(arr, low, high):
    if low < high:
        pi = split_pile(arr, low, high)

        # Sort each pile the same way
        sort_haul(arr, low, pi - 1)
        sort_haul(arr, pi + 1, high)

    return arr

def sort_material_haul(arr):
    """Sort the whole haul of material values in place."""
    return sort_haul(arr, 0, len(arr) - 1)
`,
    example: `sort_material_haul([7, 2, 9, 4, 5]) -> [2, 4, 5, 7, 9]
  The pivot is the last material of the range. split_pile moves every value
  at most the pivot to the front, then drops the pivot right after them.

  range 0..4, pivot 5: 7 stays, 2 is swapped to the front, 9 stays, 4 is swapped next
      [2, 4, 9, 7, 5]   then the pivot swaps into index 2
      [2, 4, 5, 7, 9]   5 is in its final place
  range 0..1, pivot 4: 2 is smaller, so the pivot stays at index 1
  range 3..4, pivot 9: 7 is smaller, so the pivot stays at index 4

  If the pivot is always the smallest or largest value (for example on a haul
  that is already sorted), every split is lopsided and the sort takes O(n^2).

haul = [7, 2, 9, 4, 5]
split_pile(haul, 0, 4) -> 2
list(haul) -> [2, 4, 5, 7, 9]
`,
  },
  "Merge Sort": {
    aliases: {
      merge: "merge_quest_halves",
      merge_sort: "sort_quest_board",
      merge_sort_wrapper: "sort_whole_board",
    },
    implementation: `def merge_quest_halves(arr, left, mid, right):
    """Merge the sorted board sections arr[left..mid] and arr[mid+1..right]."""
    # Copy each half onto a temporary board
    n1 = mid - left + 1
    n2 = right - mid
    L = [0] * n1
    R = [0] * n2

    for i in range(n1):
        L[i] = arr[left + i]
    for j in range(n2):
        R[j] = arr[mid + 1 + j]

    i = 0  # Next quest on the left board
    j = 0  # Next quest on the right board
    k = left  # Next slot on the guild board

    while i < n1 and j < n2:
        # Ties take from the left board, which keeps the sort stable
        if L[i] <= R[j]:
            arr[k] = L[i]
            i += 1
        else:
            arr[k] = R[j]
            j += 1
        k += 1

    # Pin up any quests left on the left board
    while i < n1:
        arr[k] = L[i]
        i += 1
        k += 1

    # Pin up any quests left on the right board
    while j < n2:
        arr[k] = R[j]
        j += 1
        k += 1

def sort_quest_board(arr, left, right):
    """Sort arr[left..right] by splitting, sorting each half, and merging."""
    if left < right:
        # Same as (left + right) // 2, but avoids overflow
        mid = left + (right - left) // 2

        sort_quest_board(arr, left, mid)
        sort_quest_board(arr, mid + 1, right)

        merge_quest_halves(arr, left, mid, right)

    return arr

def sort_whole_board(arr):
    return sort_quest_board(arr, 0, len(arr) - 1)`,
    example: `sort_whole_board([5, 2, 4, 1]) -> [1, 2, 4, 5]
  Split the rewards at mid = 1: [5, 2] | [4, 1], then down to single quests.
  The merges run in this order:
    [5] + [2]       -> [2, 5]
    [4] + [1]       -> [1, 4]
    [2, 5] + [1, 4] -> 1 from the right, 2 from the left, 4 from the right, then the leftover 5
                    -> [1, 2, 4, 5]

sort_whole_board([38, 27, 43, 3, 9, 82, 10]) -> [3, 9, 10, 27, 38, 43, 82]

board = [5, 7, 2, 6]
merge_quest_halves(board, 0, 1, 3)
list(board) -> [2, 5, 6, 7]
  The sorted sections [5, 7] and [2, 6] merge by always taking the smaller front reward.
`,
  },
  "Heap Sort": {
    aliases: { heapify: "sift_material_down", heap_sort: "material_pile_sort" },
    implementation: `def sift_material_down(arr, n, i):
    """Sink the material at slot i until the pile above slot n is a max heap again."""
    most_valuable = i
    left = 2 * i + 1
    right = 2 * i + 2

    if left < n and arr[left] > arr[most_valuable]:
        most_valuable = left

    if right < n and arr[right] > arr[most_valuable]:
        most_valuable = right

    if most_valuable != i:
        arr[i], arr[most_valuable] = arr[most_valuable], arr[i]
        sift_material_down(arr, n, most_valuable)

def material_pile_sort(arr):
    """Sort materials in place: build a max heap, then move the top to the back each round."""
    n = len(arr)

    # build the max heap from the last parent up
    for i in range(n // 2 - 1, -1, -1):
        sift_material_down(arr, n, i)

    # the most valuable goes to the back and the heap shrinks by one
    for i in range(n - 1, 0, -1):
        arr[i], arr[0] = arr[0], arr[i]
        sift_material_down(arr, i, 0)

    return arr
`,
    example: `material_pile_sort([4, 10, 3, 5, 1]) -> [1, 3, 4, 5, 10]

  Build the max heap (n = 5, parents are i = 1 and i = 0):
    sift i = 1: 10 is already more valuable than 5 and 1   [4, 10, 3, 5, 1]
    sift i = 0: swap 4 and 10, then 4 and 5               [10, 5, 3, 4, 1]

  Move the top to the back:
    i = 4: swap 10 to the end, sift 1 down    [5, 4, 3, 1, 10]
    i = 3: swap 5 to the end, sift 1 down     [4, 1, 3, 5, 10]
    i = 2: swap 4 to the end, 3 stays on top  [3, 1, 4, 5, 10]
    i = 1: swap 3 to the end                  [1, 3, 4, 5, 10]

pile = [1, 5, 3, 4, 10]
sift_material_down(pile, 4, 0)
list(pile) -> [5, 4, 3, 1, 10]
  Only slots 0..3 are the heap, so 10 at slot 4 is left alone.
`,
  },
  "Bubble Sort": {
    aliases: { bubble_sort: "rank_lineup_sort" },
    implementation: `def rank_lineup_sort(arr):
    """Sort hunters by rank by swapping neighbors that are out of order."""
    n = len(arr)

    for i in range(n):
        # Notice whether this pass moved anyone
        swapped = False

        # The last i hunters already stand in their final spots
        for j in range(0, n - i - 1):
            # A higher rank in front of a lower one: trade places
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True

        # Nobody moved, so the line is in order
        if not swapped:
            break

    return arr
`,
    example: `rank_lineup_sort([5, 1, 4, 2, 8]) -> [1, 2, 4, 5, 8]

  Pass i = 0 (compare j = 0..3):
    [5, 1, 4, 2, 8] -> [1, 5, 4, 2, 8]  (rank 5 > 1, swap)
    [1, 5, 4, 2, 8] -> [1, 4, 5, 2, 8]  (rank 5 > 4, swap)
    [1, 4, 5, 2, 8] -> [1, 4, 2, 5, 8]  (rank 5 > 2, swap)
    [1, 4, 2, 5, 8] -> [1, 4, 2, 5, 8]  (rank 5 < 8, no swap)

  Pass i = 1 (compare j = 0..2; rank 8 already stands at the end):
    [1, 4, 2, 5, 8] -> [1, 4, 2, 5, 8]  (1 < 4, no swap)
    [1, 4, 2, 5, 8] -> [1, 2, 4, 5, 8]  (4 > 2, swap)
    [1, 2, 4, 5, 8] -> [1, 2, 4, 5, 8]  (4 < 5, no swap)

  Pass i = 2 (compare j = 0..1):
    no swaps, so swapped stays false and the lineup stops early
`,
  },
  "Selection Sort": {
    aliases: { selection_sort: "smallest_monster_first" },
    implementation: `def smallest_monster_first(arr):
    """Line up captured monsters by size, pulling the smallest forward each pass."""
    n = len(arr)

    for i in range(n):
        # Find the smallest monster in the unsorted part of the line
        smallest = i
        for j in range(i + 1, n):
            if arr[j] < arr[smallest]:
                smallest = j

        # Swap it to the front of the unsorted part
        arr[i], arr[smallest] = arr[smallest], arr[i]

    return arr`,
    example: `smallest_monster_first([29, 10, 14, 37, 13]) -> [10, 13, 14, 29, 37]

  i = 0: smallest of [29, 10, 14, 37, 13] is 10 at index 1, swap -> [10, 29, 14, 37, 13]
  i = 1: smallest of [29, 14, 37, 13] is 13 at index 4, swap     -> [10, 13, 14, 37, 29]
  i = 2: smallest of [14, 37, 29] is 14, already in place (swaps with itself)
  i = 3: smallest of [37, 29] is 29 at index 4, swap             -> [10, 13, 14, 29, 37]
  i = 4: one monster left, already in place

smallest_monster_first([64, 25, 12, 22, 11]) -> [11, 12, 22, 25, 64]
`,
  },
  "Insertion Sort": {
    aliases: { insertion_sort: "slot_hunters" },
    implementation: `def slot_hunters(arr):
    """Each newcomer steps left past every higher rank until it reaches its spot."""
    for i in range(1, len(arr)):
        newcomer = arr[i]

        # Hunters of higher rank each shift one place right
        j = i - 1
        while j >= 0 and arr[j] > newcomer:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = newcomer

    return arr
`,
    example: `slot_hunters([5, 2, 4, 6, 1]) -> [1, 2, 4, 5, 6]

  i = 1, newcomer 2: steps past 5            -> [2, 5, 4, 6, 1]
  i = 2, newcomer 4: steps past 5            -> [2, 4, 5, 6, 1]
  i = 3, newcomer 6: 5 < 6, stays            -> [2, 4, 5, 6, 1]
  i = 4, newcomer 1: steps past 6, 5, 4, 2   -> [1, 2, 4, 5, 6]

slot_hunters([1, 2, 3]) -> [1, 2, 3]
  A lineup already in order never enters the while loop, so it runs in O(n).
`,
  },
  "Radix Sort": {
    aliases: { counting_sort: "sort_by_digit", radix_sort: "sort_material_serials" },
    implementation: `def sort_by_digit(arr, exp):
    """Stable counting sort of serial numbers on the digit worth exp."""
    n = len(arr)
    output = [0] * n
    count = [0] * 10

    # Count serials per digit
    for i in range(n):
        index = arr[i] // exp
        count[index % 10] += 1

    # Running totals give where each digit's run ends
    for i in range(1, 10):
        count[i] += count[i - 1]

    # Walk backward so equal digits keep their order
    i = n - 1
    while i >= 0:
        index = arr[i] // exp
        output[count[index % 10] - 1] = arr[i]
        count[index % 10] -= 1
        i -= 1

    for i in range(n):
        arr[i] = output[i]

def sort_material_serials(arr):
    if not arr:
        return arr
    # Digits only work for non negative serials, so sort the negatives by
    # their absolute value and put them, reversed, in front
    if any(x < 0 for x in arr):
        negatives = sort_material_serials([-x for x in arr if x < 0])
        positives = sort_material_serials([x for x in arr if x >= 0])
        arr[:] = [-x for x in reversed(negatives)] + positives
        return arr
    # The largest serial says how many digit passes are needed
    largest = max(arr)

    exp = 1
    while largest // exp > 0:
        sort_by_digit(arr, exp)
        exp *= 10

    return arr


serials = [170, 45, 75, 90, 802, 24, 2, 66]
print(sort_material_serials(serials))  # [2, 24, 45, 66, 75, 90, 170, 802]
`,
    example: `sort_material_serials([170, 45, 75, 90, 802, 24, 2, 66]) -> [2, 24, 45, 66, 75, 90, 170, 802]
  The largest serial, 802, has 3 digits, so there are 3 passes.

  exp = 1 (ones digit):     [170, 90, 802, 2, 24, 45, 75, 66]
  exp = 10 (tens digit):    [802, 2, 24, 45, 66, 170, 75, 90]
  exp = 100 (hundreds):     [2, 24, 45, 66, 75, 90, 170, 802]

  In the tens pass, 802 and 2 both have tens digit 0, and 802 stays ahead
  of 2 because the ones pass put it there and each pass is stable.

sort_material_serials([-5, 12, -30, 4]) -> [-30, -5, 4, 12]
  Negatives 5 and 30 are sorted by absolute value, reversed and negated in front.

crate = [170, 45, 75, 90]
sort_by_digit(crate, 1)
list(crate) -> [170, 90, 45, 75]
`,
  },
  "Counting Sort": {
    aliases: { counting_sort: "tally_monster_sizes" },
    implementation: `def tally_monster_sizes(arr):
    """Sort whole number monster sizes by counting how many of each size there are."""
    if not arr:
        return []

    # shift every size by the smallest so negative sizes work too
    smallest = min(arr)
    tally = [0] * (max(arr) - smallest + 1)

    for size in arr:
        tally[size - smallest] += 1

    # running totals: how many sizes are at or below each value
    for i in range(1, len(tally)):
        tally[i] += tally[i - 1]

    output = [0] * len(arr)

    # walk from the right so equal sizes keep their order
    for size in reversed(arr):
        output[tally[size - smallest] - 1] = size
        tally[size - smallest] -= 1

    return output
`,
    example: `tally_monster_sizes([3, 1, 3, 2]) -> [1, 2, 3, 3]

  smallest = 1, largest = 3, so the tally has 3 slots for the sizes 1..3
  counts:            [1, 1, 2]
  running totals:    [1, 2, 4]

  Place from the right end of the list:
    2 -> output[1]     [0, 2, 0, 0]
    3 -> output[3]     [0, 2, 0, 3]
    1 -> output[0]     [1, 2, 0, 3]
    3 -> output[2]     [1, 2, 3, 3]

tally_monster_sizes([4, 2, 2, 8, 3, 3, 1]) -> [1, 2, 2, 3, 3, 4, 8]
tally_monster_sizes([-2, 3, 0, -2, 1]) -> [-2, -2, 0, 1, 3]
tally_monster_sizes([]) -> []
`,
  },
  "Bucket Sort": {
    aliases: { bucket_sort: "size_bucket_sort" },
    implementation: `from typing import List

def size_bucket_sort(arr: List[float]) -> List[float]:
    """Sort monster sizes by dropping each into a bucket by where it falls in the range."""
    n = len(arr)
    if n <= 1:
        return arr

    buckets: List[List[float]] = [[] for _ in range(n)]

    smallest = min(arr)
    largest = max(arr)
    size_range = largest - smallest

    for size in arr:
        # Every size is the same, so they all share bucket 0
        if size_range == 0:
            bucket_index = 0
        else:
            bucket_index = int(((size - smallest) / size_range) * (n - 1))
        buckets[bucket_index].append(size)

    # Sort each small bucket
    for bucket in buckets:
        bucket.sort()

    # Join the buckets in order
    result = []
    for bucket in buckets:
        result.extend(bucket)
    return result`,
    example: `size_bucket_sort([42, 32, 23, 52, 25]) -> [23, 25, 32, 42, 52]

  n = 5 buckets, spread over the range smallest = 23 to largest = 52 (range 29):
  b = floor((size - smallest) / range * (n - 1))

  42 -> int(19 / 29 * 4) = 2     32 -> int(9 / 29 * 4) = 1
  23 -> 0     52 -> 4     25 -> int(2 / 29 * 4) = 0

  buckets: [23, 25] [32] [42] [] [52]
  Sort each bucket, then join them in order.

  When sizes are spread evenly, each bucket holds about one size and
  the sort is O(n). If they all land in one bucket, it is only as fast as
  the sort used inside that bucket.

size_bucket_sort([0.897, 0.565, 0.656, 0.1234, 0.665, 0.3434]) -> [0.1234, 0.3434, 0.565, 0.656, 0.665, 0.897]

size_bucket_sort([3, 3, 3]) -> [3, 3, 3]
  Three monsters of the same size give a range of 0, so all go to bucket 0.
`,
  },
  "Shell Sort": {
    aliases: { shell_sort: "wide_gap_box_sort" },
    implementation: `def wide_gap_box_sort(arr):
    """Sort the item box in place, comparing far apart items first, then closer ones."""
    n = len(arr)

    # start with a wide gap, then halve it
    gap = n // 2

    while gap > 0:
        # insertion sort on items gap slots apart
        for i in range(gap, n):
            item = arr[i]

            # shift larger items in this chain one gap to the right
            j = i
            while j >= gap and arr[j - gap] > item:
                arr[j] = arr[j - gap]
                j -= gap

            # drop the item into its slot
            arr[j] = item

        gap //= 2

    return arr
`,
    example: `wide_gap_box_sort([9, 8, 3, 7, 5, 6, 4, 1]) -> [1, 3, 4, 5, 6, 7, 8, 9]
  n = 8

  gap = 8 // 2 = 4: insertion sort each chain of items 4 apart
    chains (9, 5), (8, 6), (3, 4), (7, 1) each put the smaller item first
  after gap 4: [5, 6, 3, 1, 9, 8, 4, 7]

  gap = 4 // 2 = 2: the even slots become 3, 4, 5, 9 and the odd slots 1, 6, 7, 8
  after gap 2: [3, 1, 4, 6, 5, 7, 9, 8]

  gap = 2 // 2 = 1: plain insertion sort with only a few short shifts left
    1 moves in front of 3, 5 moves in front of 6, 8 moves in front of 9
  after gap 1: [1, 3, 4, 5, 6, 7, 8, 9]

  gap = 0, so the loop ends.

wide_gap_box_sort([12, 34, 54, 2, 3]) -> [2, 3, 12, 34, 54]
`,
  },
};

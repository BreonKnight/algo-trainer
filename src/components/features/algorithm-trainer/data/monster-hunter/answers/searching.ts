import type { MonsterHunterAnswer } from "./types";

export const searchingAnswers: Record<string, MonsterHunterAnswer> = {
  "Binary Search": {
    aliases: { binary_search: "crown_ledger_search" },
    implementation: `def crown_ledger_search(arr, target):
    """Index of a recorded monster size in the sorted ledger, or -1."""
    left, right = 0, len(arr) - 1

    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1  # Too small: the size is in the upper half
        else:
            right = mid - 1  # Too big: the size is in the lower half

    return -1
`,
    example: `sizes = [12, 18, 25, 31, 40, 47, 55]

  looking for size 40
  left = 0, right = 6: mid = 3, sizes[3] = 31 < 40, so left = 4
  left = 4, right = 6: mid = 5, sizes[5] = 47 > 40, so right = 4
  left = 4, right = 4: mid = 4, sizes[4] = 40, found
crown_ledger_search(sizes, 40) -> 4

  looking for size 30
  left = 0, right = 6: mid = 3, sizes[3] = 31 > 30, so right = 2
  left = 0, right = 2: mid = 1, sizes[1] = 18 < 30, so left = 2
  left = 2, right = 2: mid = 2, sizes[2] = 25 < 30, so left = 3
  left = 3 > right = 2, stop
crown_ledger_search(sizes, 30) -> -1
`,
  },
  "Binary Search on Answer": {
    aliases: { binary_search_answer: "lowest_winning_level" },
    implementation: `def lowest_winning_level(min_val, max_val, check):
    """First weapon level in [min_val, max_val] that passes check."""
    # check(level) must fail up to some level and pass from then on
    low, high = min_val, max_val
    while low < high:
        level = (low + high) // 2
        if check(level):
            high = level
        else:
            low = level + 1

    return low`,
    example: `  Quest: the lowest weapon level in 1..16 that beats it, where the true answer is 11
  low = 1, high = 16:  test 8, it fails, low = 9
  low = 9, high = 16:  test 12, it passes, high = 12
  low = 9, high = 12:  test 10, it fails, low = 11
  low = 11, high = 12: test 11, it passes, high = 11
  low = 11 = high, stop
lowest_winning_level(1, 16, lambda level: level >= 11) -> 11
  The check fails for 1 through 10 and passes from 11 on; the search finds where it flips.

  A smith can also size armor: the smallest x with x * x >= 16 defense points
lowest_winning_level(1, 16, lambda x: x * x >= 16) -> 4
`,
  },
  "Linear Search": {
    aliases: { linear_search: "sweep_item_box" },
    implementation: `def sweep_item_box(arr, target):
    """Check each item box slot in order; return the first slot holding target, or -1."""
    for slot in range(len(arr)):
        if arr[slot] == target:
            return slot
    return -1
`,
    example: `box = ["Iron Ore", "Monster Bone", "Rathalos Scale", "Monster Bone"]
  target = "Monster Bone"
  slot 0: Iron Ore, not it
  slot 1: Monster Bone, found
sweep_item_box(box, "Monster Bone") -> 1
  The second Monster Bone in slot 3 is never looked at.
sweep_item_box(box, "Kirin Horn") -> -1  (all four slots are checked first)
`,
  },
  "Exponential Search": {
    aliases: {
      binary_search: "search_stretch",
      exponential_search: "leap_trail_search",
      find_in_unbounded_array: "leap_endless_trail",
    },
    implementation: `from typing import List

def search_stretch(arr: List[int], target: int, left: int, right: int) -> int:
    """Binary search the trail markers between left and right; -1 if target is absent."""
    while left <= right:
        mid = (left + right) // 2

        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return -1  # No such marker

def leap_trail_search(arr: List[int], target: int) -> int:
    """Leap to markers 1, 2, 4, 8 and so on, then binary search the last stretch."""
    # Marker 0 is never a leap target, so check it first
    if not arr:
        return -1
    if arr[0] == target:
        return 0

    # Leap until passing the target or the trail end
    i = 1
    n = len(arr)

    while i < n and arr[i] <= target:
        i = i * 2

    return search_stretch(arr, target, i // 2, min(i, n - 1))

def leap_endless_trail(arr: List[int], target: int) -> int:
    """Same leaps on a trail whose length the scout never asks for."""
    # Only probe markers: one past the trail end counts as larger than target
    def marker_at(i):
        try:
            return arr[i]
        except IndexError:
            return float("inf")

    if marker_at(0) == target:
        return 0
    i = 1
    while marker_at(i) < target:
        i = i * 2
    # target can only be in arr[i // 2 .. i], so binary search that stretch
    left, right = i // 2, i
    while left <= right:
        mid = (left + right) // 2
        marker = marker_at(mid)
        if marker == target:
            return mid
        if marker < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1
`,
    example: `markers = [2, 3, 5, 8, 13, 21, 34, 55, 89]
  target = 34; marker 0 reads 2, not the target
  markers[1] = 3 <= 34, i = 2
  markers[2] = 5 <= 34, i = 4
  markers[4] = 13 <= 34, i = 8
  markers[8] = 89 > 34, so binary search indexes [4, 8]
  left = 4, right = 8: mid = 6, markers[6] = 34, found
leap_trail_search(markers, 34) -> 6
leap_trail_search(markers, 100) -> -1  (i grows to 16, the stretch is [8, 8], and markers[8] = 89)
search_stretch(markers, 55, 0, 8) -> 7
leap_endless_trail(markers, 34) -> 6
  It never asks for len(markers): it doubles i while markers[i] < 34 (1, 2, 4), then
  binary searches markers[4..8]. A marker past the trail end counts as too large.
leap_endless_trail([2, 3, 5], 10) -> -1
`,
  },
  "Interpolation Search": {
    aliases: { interpolation_search: "size_guess_search" },
    implementation: `from typing import List

def size_guess_search(arr: List[int], target: int) -> int:
    """
    Find a monster size in a sorted ledger by guessing its position from its value.

    Args:
        arr: Sorted ledger of recorded sizes
        target: Size to look for

    Returns:
        Index of the size if recorded, -1 otherwise
    """
    left = 0
    right = len(arr) - 1

    while left <= right and target >= arr[left] and target <= arr[right]:
        # Only one ledger entry left to check
        if left == right:
            if arr[left] == target:
                return left
            return -1

        # Every size in the range is equal, so the formula would divide by zero
        if arr[left] == arr[right]:
            return left if arr[left] == target else -1

        # Guess the page, assuming sizes are spread evenly
        guess = left + int((right - left) * (target - arr[left]) / (arr[right] - arr[left]))

        # Size found
        if arr[guess] == target:
            return guess

        # The size is larger, so it lies further into the ledger
        if arr[guess] < target:
            left = guess + 1
        # The size is smaller, so it lies earlier in the ledger
        else:
            right = guess - 1

    return -1  # Size not recorded`,
    example: `  Size guess search opens the ledger where the size should be, judging by its value:
  guess = left + (right - left) * (target - arr[left]) // (arr[right] - arr[left])

  Evenly spread sizes (the good case)
ledger = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
  target = 70: guess = 0 + 9 * (70 - 10) // (100 - 10) = 6, and ledger[6] = 70, found in 1 probe
size_guess_search(ledger, 70) -> 6

  Sizes that grow quickly (the weak case)
giants = [1, 2, 4, 8, 16, 32, 64, 128, 256, 512]
  target = 256: probe 4 (16), then 6 (64), then 7 (128), then 8 (256), found in 4 probes
size_guess_search(giants, 256) -> 8
  Binary search needs only 3 probes here. On skewed data the guesses creep
  forward, and the worst case is O(n).

  A size that was never recorded
  [10, 20, 30, 40, 50], target = 35: probe 2 (30) < 35, left = 3; now 35 < arr[3] = 40, stop
size_guess_search([10, 20, 30, 40, 50], 35) -> -1
`,
  },
  "Fibonacci Search": {
    aliases: { fibonacci_search: "golden_split_track" },
    implementation: `def golden_split_track(arr, target):
    """Find a footprint in a sorted line by Fibonacci sized jumps, or return -1."""
    n = len(arr)

    # Three consecutive Fibonacci numbers
    fib_m2 = 0  # (m-2)'th Fibonacci number
    fib_m1 = 1  # (m-1)'th Fibonacci number
    fib_m = fib_m2 + fib_m1  # m'th Fibonacci number

    # Grow to the smallest Fibonacci number >= n
    while fib_m < n:
        fib_m2 = fib_m1
        fib_m1 = fib_m
        fib_m = fib_m2 + fib_m1

    # Footprints up to offset are already ruled out
    offset = -1

    while fib_m > 1:
        # Probe fib_m2 steps past the ruled out stretch
        i = min(offset + fib_m2, n - 1)

        # Footprint too small: rule out everything up to i, step down once
        if arr[i] < target:
            fib_m = fib_m1
            fib_m1 = fib_m2
            fib_m2 = fib_m - fib_m1
            offset = i

        # Footprint too large: keep the front part, step down twice
        elif arr[i] > target:
            fib_m = fib_m2
            fib_m1 = fib_m1 - fib_m2
            fib_m2 = fib_m - fib_m1

        else:
            return i

    # One footprint may remain just past the offset
    if fib_m1 == 1 and offset + 1 < n and arr[offset + 1] == target:
        return offset + 1

    return -1

# Example: track footprint 85
prints = [10, 22, 35, 40, 45, 50, 80, 82, 85, 90, 100]
print(f"Footprint found at index: {golden_split_track(prints, 85)}")  # 8
`,
    example: `prints = [10, 22, 35, 40, 45, 50, 80, 82, 85, 90, 100]
  target = 85, n = 11
  Fibonacci numbers grow to fib_m = 13 (smallest >= 11), fib_m1 = 8, fib_m2 = 5; offset = -1
  i = min(-1 + 5, 10) = 4: prints[4] = 45 < 85, offset = 4, (fib_m, fib_m1, fib_m2) = (8, 5, 3)
  i = min(4 + 3, 10) = 7: prints[7] = 82 < 85, offset = 7, (fib_m, fib_m1, fib_m2) = (5, 3, 2)
  i = min(7 + 2, 10) = 9: prints[9] = 90 > 85, (fib_m, fib_m1, fib_m2) = (2, 1, 1)
  i = min(7 + 1, 10) = 8: prints[8] = 85, found
golden_split_track(prints, 85) -> 8
golden_split_track(prints, 10) -> 0
golden_split_track(prints, 36) -> -1  (probes 4, 1, 2, 3, then the loop ends with no match)
`,
  },
  "Ternary Search": {
    aliases: { ternary_search: "find_rank_in_ledger", find_maximum: "find_sweet_spot" },
    implementation: `def find_rank_in_ledger(arr, target):
    """Find target in a sorted ledger by splitting it into thirds."""
    left = 0
    right = len(arr) - 1

    while left <= right:
        # two cut points
        mid1 = left + (right - left) // 3
        mid2 = right - (right - left) // 3

        if arr[mid1] == target:
            return mid1
        if arr[mid2] == target:
            return mid2

        # keep only the third that can hold the target
        if target < arr[mid1]:
            right = mid1 - 1
        elif target > arr[mid2]:
            left = mid2 + 1
        else:
            left = mid1 + 1
            right = mid2 - 1

    return -1  # not in the ledger

def find_sweet_spot(func, left, right, precision=1e-6):
    """Distance where a damage curve that rises then falls is at its peak."""
    while right - left > precision:
        mid1 = left + (right - left) / 3
        mid2 = right - (right - left) / 3

        # the lower side cannot hold the peak
        if func(mid1) < func(mid2):
            left = mid1
        else:
            right = mid2

    return (left + right) / 2
`,
    example: `  Searching a sorted ledger of ranks
ranks = [1, 2, 3, 4, 5, 6, 7, 8, 9]
  target = 5
  left = 0, right = 8: mid1 = 2 (rank 3), mid2 = 6 (rank 7)
    5 is between 3 and 7, so search the middle third: left = 3, right = 5
  left = 3, right = 5: mid1 = 3 (rank 4), mid2 = 5 (rank 6)
    5 is between 4 and 6: left = 4, right = 4
  left = 4, right = 4: mid1 = mid2 = 4 (rank 5), found
find_rank_in_ledger(ranks, 5) -> 4
find_rank_in_ledger(ranks, 10) -> -1

  Finding the best distance from a monster
damage = lambda x: 9 - (x - 3) ** 2
  On [0, 6] the cut points are 2 and 4, both giving 8; f(2) is not smaller, so drop the right third.
  On [0, 4] the cut points are about 1.33 and 2.67; f(1.33) is smaller, so drop the left third.
  The range keeps shrinking toward 3 until it is narrower than the precision.
round(find_sweet_spot(damage, 0, 6), 4) -> 3.0
`,
  },
  "Jump Search": {
    aliases: { jump_search: "waypoint_leap_search" },
    implementation: `from typing import List
import math

def waypoint_leap_search(arr: List[int], target: int) -> int:
    """
    Leap between waypoints in a sorted list of monster sizes, then walk forward.

    Args:
        arr: Sorted monster sizes
        target: Size to look for

    Returns:
        Index of the size if recorded, -1 otherwise
    """
    n = len(arr)
    if n == 0:
        return -1
    step = int(math.sqrt(n))
    prev = 0

    # Leap from waypoint to waypoint until one is not below the target
    while arr[min(step, n) - 1] < target:
        prev = step
        step += int(math.sqrt(n))
        if prev >= n:
            return -1

    # Walk forward inside that stretch
    while arr[prev] < target:
        prev += 1
        if prev == min(step, n):
            return -1

    if arr[prev] == target:
        return prev

    return -1  # Size not recorded
`,
    example: `sizes = [3, 7, 12, 18, 21, 25, 30, 34, 41, 47, 52, 58, 63, 70, 77, 85]
  n = 16, so step = 4
  sizes[3] = 18 < 52, leap: prev = 4, step = 8
  sizes[7] = 34 < 52, leap: prev = 8, step = 12
  sizes[11] = 58 is not < 52, so 52 must be in sizes[8..11]
  walk: sizes[8] = 41 < 52, prev = 9; sizes[9] = 47 < 52, prev = 10; sizes[10] = 52, stop
waypoint_leap_search(sizes, 52) -> 10
waypoint_leap_search(sizes, 99) -> -1  (prev reaches 16 after four leaps)

small = [1, 3, 5, 7, 9, 11, 13, 15, 17]
  step = 3; small[2] = 5 < 8, leap to the stretch small[3..5]; small[5] = 11 is not < 8
  walk: small[3] = 7 < 8, prev = 4; small[4] = 9 is not 8
waypoint_leap_search(small, 8) -> -1
waypoint_leap_search(list(range(1, 1001)), 500) -> 499
`,
  },
};

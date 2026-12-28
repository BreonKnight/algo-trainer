import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/types";

export const bucketSortPattern: AlgorithmPattern = {
  title: "Bucket Sort",
  description:
    "A sorting algorithm that works by distributing elements into a number of buckets, then sorting each bucket individually. It's particularly efficient when the input is uniformly distributed over a range.",
  timeComplexity:
    "O(n) average for evenly spread values, O(n log n) worst case when most values land in one bucket (list.sort)",
  spaceComplexity: "O(n + k), where k is the number of buckets",
  pseudocode: `// n buckets spread evenly over the range [min(A), max(A)]
BUCKET-SORT(A)
    n ← length(A)
    if n ≤ 1
        return A
    buckets[0..n-1] ← empty lists
    min_val ← min(A)
    max_val ← max(A)
    range ← max_val - min_val
    for each x in A
        if range = 0
            b ← 0                                    // all values equal
        else
            b ← ⌊(x - min_val) / range × (n - 1)⌋
        append x to buckets[b]
    for each bucket in buckets
        sort bucket
    return the buckets concatenated in order
`,
  example: `bucket_sort([0.897, 0.565, 0.656, 0.1234, 0.665, 0.3434]) -> [0.1234, 0.3434, 0.565, 0.656, 0.665, 0.897]

  n = 6 buckets, spread over the range min = 0.1234 to max = 0.897:
  b = floor((x - min) / (max - min) * (n - 1))

  0.1234 -> 0     0.3434 -> 1     0.565 -> 2
  0.656  -> 3     0.665  -> 3     0.897 -> 5

  buckets: [0.1234] [0.3434] [0.565] [0.656, 0.665] [] [0.897]
  Sort each bucket, then join them in order.

  When the values are spread evenly, each bucket holds about one value and
  the sort is O(n). If they all land in one bucket, it is only as fast as
  the sort used inside that bucket.

bucket_sort([3, 3, 3]) -> [3, 3, 3]
  The range is 0, so every value goes to bucket 0.
`,
  implementation: `from typing import List

def bucket_sort(arr: List[float]) -> List[float]:
    n = len(arr)
    if n <= 1:
        return arr

    # Create buckets
    buckets: List[List[float]] = [[] for _ in range(n)]

    # Find min and max values
    min_val = min(arr)
    max_val = max(arr)
    value_range = max_val - min_val

    # Distribute elements into buckets
    for num in arr:
        # Handle edge case where all elements are the same
        if value_range == 0:
            bucket_index = 0
        else:
            bucket_index = int(((num - min_val) / value_range) * (n - 1))
        buckets[bucket_index].append(num)

    # Sort individual buckets
    for bucket in buckets:
        bucket.sort()

    # Concatenate all buckets
    result = []
    for bucket in buckets:
        result.extend(bucket)
    return result`,
  category: "Sorting",
  keySteps: [
    "Return arrays of length 0 or 1 unchanged",
    "Make n empty buckets and find the minimum, maximum and range",
    "Put each value in bucket floor((x - min) / range * (n - 1)), or bucket 0 when the range is 0",
    "Sort each bucket",
    "Concatenate the buckets in order",
  ],
  procedures: {
    "BUCKET-SORT": "bucket_sort",
  },
  tips: [
    "Choose the number of buckets carefully - too few buckets may lead to poor performance",
    "Bucket sort works best when the input is uniformly distributed",
    "Consider using a different sorting algorithm for small buckets",
    "Handle edge cases like empty arrays and arrays with one element",
  ],
  relatedPatterns: ["Counting Sort", "Radix Sort", "Insertion Sort"],
};

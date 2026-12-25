export interface SortingStep {
  array: number[];
  highlightedIndices: number[];
  sortedIndices?: number[];
  comparingIndices?: number[];
  metrics: { comparisons: number; swaps: number; steps: number };
  description: string;
}

class Recorder {
  readonly arr: number[];
  readonly steps: SortingStep[] = [];
  private comparisons = 0;
  private moves = 0;
  private readonly sorted = new Set<number>();

  constructor(data: number[]) {
    this.arr = [...data];
    this.snapshot("Initial array");
  }

  snapshot(description: string, highlighted: number[] = [], comparing: number[] = []) {
    this.steps.push({
      array: [...this.arr],
      highlightedIndices: highlighted,
      sortedIndices: [...this.sorted],
      comparingIndices: comparing,
      metrics: {
        comparisons: this.comparisons,
        swaps: this.moves,
        steps: this.steps.length,
      },
      description,
    });
  }

  compare(i: number, j: number) {
    this.comparisons++;
    this.snapshot(`Comparing ${this.arr[i]} and ${this.arr[j]}`, [i, j], [i, j]);
    return this.arr[i] - this.arr[j];
  }

  compareValues(a: number, b: number, highlighted: number[]) {
    this.comparisons++;
    this.snapshot(`Comparing ${a} and ${b}`, highlighted, highlighted);
    return a - b;
  }

  swap(i: number, j: number) {
    if (i === j) return;
    [this.arr[i], this.arr[j]] = [this.arr[j], this.arr[i]];
    this.moves++;
    this.snapshot(`Swapped ${this.arr[j]} and ${this.arr[i]}`, [i, j]);
  }

  write(index: number, value: number) {
    this.arr[index] = value;
    this.moves++;
    this.snapshot(`Placed ${value} at position ${index}`, [index]);
  }

  markSorted(...indices: number[]) {
    for (const index of indices) this.sorted.add(index);
  }

  finish() {
    this.markSorted(...this.arr.map((_, index) => index));
    this.snapshot("Array sorted");
    return this.steps;
  }
}

const bubble = (r: Recorder) => {
  const n = r.arr.length;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      if (r.compare(j, j + 1) > 0) {
        r.swap(j, j + 1);
        swapped = true;
      }
    }
    r.markSorted(n - 1 - i);
    if (!swapped) break;
  }
};

const insertion = (r: Recorder) => {
  for (let i = 1; i < r.arr.length; i++) {
    for (let j = i; j > 0 && r.compare(j - 1, j) > 0; j--) r.swap(j - 1, j);
  }
};

const shell = (r: Recorder) => {
  for (let gap = Math.floor(r.arr.length / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < r.arr.length; i++) {
      for (let j = i; j >= gap && r.compare(j - gap, j) > 0; j -= gap) r.swap(j - gap, j);
    }
    r.snapshot(`Finished passes with a gap of ${gap}`);
  }
};

const stack = (r: Recorder) => {
  for (let i = 1; i < r.arr.length; i++) {
    let top = i - 1;
    while (top >= 0 && r.compare(top, top + 1) > 0) {
      r.swap(top, top + 1);
      top--;
    }
    r.snapshot(`Pushed ${r.arr[top + 1]} onto the sorted stack`, [top + 1]);
  }
};

const selection = (r: Recorder) => {
  const n = r.arr.length;
  for (let i = 0; i < n - 1; i++) {
    let min = i;
    for (let j = i + 1; j < n; j++) if (r.compare(j, min) < 0) min = j;
    r.swap(i, min);
    r.markSorted(i);
  }
};

const quick = (r: Recorder) => {
  const sort = (lo: number, hi: number) => {
    if (lo > hi) return;
    if (lo === hi) return r.markSorted(lo);
    let store = lo;
    for (let j = lo; j < hi; j++) {
      if (r.compare(j, hi) < 0) {
        r.swap(store, j);
        store++;
      }
    }
    r.swap(store, hi);
    r.markSorted(store);
    r.snapshot(`Pivot ${r.arr[store]} is in its final place`, [store]);
    sort(lo, store - 1);
    sort(store + 1, hi);
  };
  sort(0, r.arr.length - 1);
};

const merge = (r: Recorder) => {
  const sort = (lo: number, hi: number) => {
    if (lo >= hi) return;
    const mid = Math.floor((lo + hi) / 2);
    sort(lo, mid);
    sort(mid + 1, hi);
    const left = r.arr.slice(lo, mid + 1);
    const right = r.arr.slice(mid + 1, hi + 1);
    let a = 0;
    let b = 0;
    let k = lo;
    while (a < left.length && b < right.length) {
      const takeLeft = r.compareValues(left[a], right[b], [k, Math.min(mid + 1 + b, hi)]) <= 0;
      r.write(k++, takeLeft ? left[a++] : right[b++]);
    }
    while (a < left.length) r.write(k++, left[a++]);
    while (b < right.length) r.write(k++, right[b++]);
  };
  sort(0, r.arr.length - 1);
};

const heap = (r: Recorder) => {
  const siftDown = (start: number, end: number) => {
    let root = start;
    for (;;) {
      let child = 2 * root + 1;
      if (child > end) return;
      if (child + 1 <= end && r.compare(child, child + 1) < 0) child++;
      if (r.compare(root, child) >= 0) return;
      r.swap(root, child);
      root = child;
    }
  };
  const n = r.arr.length;
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) siftDown(i, n - 1);
  for (let end = n - 1; end > 0; end--) {
    r.swap(0, end);
    r.markSorted(end);
    siftDown(0, end - 1);
  }
};

const integersOnly = (values: number[]) => values.every(Number.isInteger);

const counting = (r: Recorder) => {
  if (!integersOnly(r.arr)) return insertion(r);
  const counts = new Map<number, number>();
  for (const value of r.arr) counts.set(value, (counts.get(value) ?? 0) + 1);
  r.snapshot("Counted how often each value appears");
  let k = 0;
  for (const value of [...counts.keys()].sort((a, b) => a - b)) {
    for (let c = 0; c < counts.get(value)!; c++) {
      r.write(k, value);
      r.markSorted(k++);
    }
  }
};

const radix = (r: Recorder) => {
  if (!integersOnly(r.arr)) return insertion(r);
  const offset = Math.min(0, ...r.arr);
  const keyOf = (value: number) => value - offset;
  const largest = Math.max(...r.arr.map(keyOf));
  for (let place = 1; Math.floor(largest / place) > 0; place *= 10) {
    const buckets: number[][] = Array.from({ length: 10 }, () => []);
    for (const value of r.arr) buckets[Math.floor(keyOf(value) / place) % 10].push(value);
    r.snapshot(`Grouped values by the digit worth ${place}`);
    let k = 0;
    for (const bucket of buckets) for (const value of bucket) r.write(k++, value);
  }
};

const bucket = (r: Recorder) => {
  const n = r.arr.length;
  if (n < 2) return;
  const min = Math.min(...r.arr);
  const max = Math.max(...r.arr);
  const width = (max - min) / n || 1;
  const buckets: number[][] = Array.from({ length: n }, () => []);
  for (const value of r.arr)
    buckets[Math.min(n - 1, Math.floor((value - min) / width))].push(value);
  r.snapshot(`Spread the values over ${n} buckets`);
  let k = 0;
  for (const items of buckets) {
    const start = k;
    for (let i = 1; i < items.length; i++) {
      for (let j = i; j > 0 && r.compareValues(items[j - 1], items[j], [start]) > 0; j--) {
        [items[j - 1], items[j]] = [items[j], items[j - 1]];
      }
    }
    for (const value of items) {
      r.write(k, value);
      r.markSorted(k++);
    }
  }
};

export const sortingStepGenerators: Record<string, (r: Recorder) => void> = {
  "Quick Sort": quick,
  "Merge Sort": merge,
  "Bubble Sort": bubble,
  "Insertion Sort": insertion,
  "Shell Sort": shell,
  "Selection Sort": selection,
  "Heap Sort": heap,
  "Stack Sort": stack,
  "Radix Sort": radix,
  "Bucket Sort": bucket,
  "Counting Sort": counting,
};

export const sortingSteps = (algorithm: string, data: number[]): SortingStep[] => {
  const recorder = new Recorder(data);
  (sortingStepGenerators[algorithm] ?? insertion)(recorder);
  return recorder.finish();
};

import { describe, expect, it } from "vitest";

import {
  sortingStepGenerators,
  sortingSteps,
} from "@/components/features/algorithm-trainer/components/visualization/sortingSteps";
import { sortingPatterns } from "@/components/features/algorithm-trainer/patterns/sorting";

const inputs = [
  [5, 2, 9, 1, 5, 6, 3, 8, 7, 4],
  [1, 2, 3, 4, 5, 6],
  [9, 8, 7, 6, 5, 4, 3, 2, 1],
  [42],
  [3, 3, 3],
  [0, 100, 50, 25, 75, 10, 90],
];

describe("sortingSteps", () => {
  it("has a generator for every sort the comparison page offers", () => {
    expect(Object.keys(sortingStepGenerators).sort()).toEqual(Object.keys(sortingPatterns).sort());
  });

  describe.each(Object.keys(sortingStepGenerators))("%s", (algorithm) => {
    it.each(inputs.map((input) => [JSON.stringify(input), input] as const))(
      "sorts %s and marks every bar sorted at the end",
      (_label, input) => {
        const steps = sortingSteps(algorithm, input);
        const last = steps[steps.length - 1];

        expect(steps[0].array).toEqual(input);
        expect(last.array).toEqual([...input].sort((a, b) => a - b));
        expect([...(last.sortedIndices ?? [])].sort((a, b) => a - b)).toEqual(
          input.map((_, i) => i)
        );
      }
    );

    it("never changes the input array", () => {
      const input = [4, 1, 3, 2];
      sortingSteps(algorithm, input);
      expect(input).toEqual([4, 1, 3, 2]);
    });

    it("keeps counts that only go up and indices inside the array", () => {
      const steps = sortingSteps(algorithm, inputs[0]);
      for (let i = 1; i < steps.length; i++) {
        expect(steps[i].metrics.comparisons).toBeGreaterThanOrEqual(
          steps[i - 1].metrics.comparisons
        );
        expect(steps[i].metrics.swaps).toBeGreaterThanOrEqual(steps[i - 1].metrics.swaps);
        for (const index of [
          ...steps[i].highlightedIndices,
          ...(steps[i].comparingIndices ?? []),
        ]) {
          expect(index).toBeGreaterThanOrEqual(0);
          expect(index).toBeLessThan(inputs[0].length);
        }
      }
    });
  });

  it("does not mark bubble sort's bars sorted before they are", () => {
    const steps = sortingSteps("Bubble Sort", [3, 1, 2]);
    expect(steps[1].sortedIndices ?? []).toEqual([]);
  });

  it("runs different algorithms differently on the same input", () => {
    const input = [5, 2, 9, 1, 5, 6, 3, 8, 7, 4, 12, 0, 11, 10];
    const counts = ["Bubble Sort", "Quick Sort", "Merge Sort", "Insertion Sort"].map(
      (algorithm) => {
        const steps = sortingSteps(algorithm, input);
        const { comparisons, swaps } = steps[steps.length - 1].metrics;
        return `${comparisons}/${swaps}/${steps.length}`;
      }
    );
    expect(new Set(counts).size).toBe(counts.length);
  });

  it("makes more comparisons with bubble sort than merge sort on a larger list", () => {
    const input = Array.from({ length: 30 }, (_, i) => (i * 17) % 31);
    const comparisons = (algorithm: string) => {
      const steps = sortingSteps(algorithm, input);
      return steps[steps.length - 1].metrics.comparisons;
    };
    expect(comparisons("Bubble Sort")).toBeGreaterThan(comparisons("Merge Sort"));
  });
});

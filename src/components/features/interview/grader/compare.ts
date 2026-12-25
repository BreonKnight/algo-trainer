import type { Comparison } from "@/components/features/interview/grader/types";

const canonical = (value: unknown, sortLists: boolean): string => {
  if (Array.isArray(value)) {
    const items = value.map((item) => canonical(item, sortLists));
    if (sortLists) items.sort();
    return `[${items.join(",")}]`;
  }
  if (value !== null && typeof value === "object") {
    const entries = Object.keys(value)
      .sort()
      .map(
        (key) =>
          `${JSON.stringify(key)}:${canonical((value as Record<string, unknown>)[key], sortLists)}`
      );
    return `{${entries.join(",")}}`;
  }
  return value === undefined ? "undefined" : JSON.stringify(value);
};

export const matches = (actual: unknown, expected: unknown, comparison: Comparison): boolean => {
  if (comparison === "unordered" && Array.isArray(actual) && Array.isArray(expected)) {
    const sort = (list: unknown[]) => list.map((item) => canonical(item, false)).sort();
    return JSON.stringify(sort(actual)) === JSON.stringify(sort(expected));
  }
  const sortLists = comparison === "unorderedNested";
  return canonical(actual, sortLists) === canonical(expected, sortLists);
};

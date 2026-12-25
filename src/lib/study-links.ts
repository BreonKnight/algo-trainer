import { problems } from "@/components/features/interview/problems";
import { pythonTechniques } from "@/data/pythonTechniques";
import tutorials from "@/data/tutorials.json";

export const tutorialIdForPattern: Partial<Record<string, string>> = {
  BFS: "breadth-first-search",
  "Grid Traversal": "breadth-first-search",
  "Binary Search": "binary-search",
  "Binary Search on Answer": "binary-search",
  "Dijkstra's Algorithm": "dijkstra-s-algorithm",
  "Topological Sort": "topological-sort",
  Trie: "trie",
  "Union Find": "union-find",
};

export const pythonTopicForPattern: Partial<Record<string, string>> = {
  "Hash Table": "dictionaries",
  "Sliding Window": "dictionaries",
  "Prefix Sums": "enumerate-range-and-zip",
  "Two Pointers": "swapping-and-two-pointers",
  "Interval Scheduling": "sorting",
  "Stack Implementation": "stacks-and-queues",
  "Monotonic Stack": "stacks-and-queues",
  BFS: "stacks-and-queues",
  "Grid Traversal": "stacks-and-queues",
  "Topological Sort": "collections-module",
  "Heap Implementation": "heap-queue-heapq",
  "Dijkstra's Algorithm": "heap-queue-heapq",
  "Binary Search": "binary-search-and-bisect",
  "Binary Search on Answer": "binary-search-and-bisect",
  Backtracking: "recursion-and-memoization",
  "Dynamic Programming": "recursion-and-memoization",
  Trie: "classes-and-objects",
  "Union Find": "classes-and-objects",
};

const tutorialTitles = new Map(
  Object.values(tutorials as Record<string, { id: string; title: string }[]>)
    .flat()
    .map((t) => [t.id, t.title])
);
const pythonTitles = new Map(pythonTechniques.map((t) => [t.slug, t.title]));

export interface StudyLink {
  label: string;
  to: string;
}

export const trainerHref = (pattern: string) =>
  `/algorithm-trainer?pattern=${encodeURIComponent(pattern)}`;

export function studyLinks(pattern: string): StudyLink[] {
  const links: StudyLink[] = [{ label: `${pattern} in the trainer`, to: trainerHref(pattern) }];
  const tutorialId = tutorialIdForPattern[pattern];
  if (tutorialId) {
    links.push({
      label: `${tutorialTitles.get(tutorialId)} tutorial`,
      to: `/tutorials/${tutorialId}`,
    });
  }
  const topic = pythonTopicForPattern[pattern];
  if (topic) {
    links.push({
      label: `Python: ${pythonTitles.get(topic)}`,
      to: `/python-techniques?topic=${topic}`,
    });
  }
  return links;
}

export const problemsForPattern = (pattern: string) =>
  problems.filter((problem) => problem.pattern === pattern);

export const problemsForTutorial = (tutorialId: string) =>
  problems.filter((problem) => tutorialIdForPattern[problem.pattern] === tutorialId);

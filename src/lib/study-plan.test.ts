import { describe, expect, it } from "vitest";

import {
  type QuizResult,
  type StudyState,
  dueReviews,
  nextQuizResult,
  nextStepFor,
  nextSteps,
  reviewDueAt,
} from "@/lib/study-plan";

const DAY = 24 * 60 * 60 * 1000;
const NOW = Date.UTC(2026, 11, 26, 12);

const tutorials = [
  { id: "bubble-sort", title: "Bubble Sort" },
  { id: "binary-search", title: "Binary Search" },
  { id: "trie", title: "Trie" },
];
const problemsByTutorial: Record<string, { id: string; title: string }[]> = {
  "binary-search": [
    { id: "search-insert", title: "Search Insert Position" },
    { id: "rotated", title: "Search Rotated Array" },
  ],
};
const catalog = {
  tutorials,
  problemsFor: (id: string) => problemsByTutorial[id] ?? [],
};

const state = (overrides: Partial<StudyState> = {}): StudyState => ({
  done: new Set(),
  quiz: {},
  solved: new Set(),
  ...overrides,
});

const result = (correct: number, total: number, daysAgo: number, step = 0): QuizResult => ({
  correct,
  total,
  takenAt: NOW - daysAgo * DAY,
  step,
});

describe("review timing", () => {
  it("brings a missed quiz back the next day", () => {
    const next = nextQuizResult(undefined, 1, 3, NOW);
    expect(next).toEqual({ correct: 1, total: 3, takenAt: NOW, step: 0 });
    expect(reviewDueAt(next)).toBe(NOW + DAY);
  });

  it("spaces reviews out to 3 and then 7 days while answers stay right", () => {
    const first = nextQuizResult(undefined, 3, 3, NOW);
    expect(reviewDueAt(first)).toBe(NOW + 3 * DAY);
    const second = nextQuizResult(first, 3, 3, NOW);
    expect(reviewDueAt(second)).toBe(NOW + 7 * DAY);
  });

  it("stops growing the gap at 30 days", () => {
    let current: QuizResult | undefined;
    for (let i = 0; i < 10; i += 1) current = nextQuizResult(current, 3, 3, NOW);
    expect(reviewDueAt(current!)).toBe(NOW + 30 * DAY);
  });

  it("starts the gaps over after a miss", () => {
    const strong = result(3, 3, 0, 3);
    const missed = nextQuizResult(strong, 2, 3, NOW);
    expect(reviewDueAt(missed)).toBe(NOW + DAY);
  });

  it("lists due reviews with the lowest score first and skips ones not due", () => {
    const quiz = {
      trie: result(2, 3, 2),
      "bubble-sort": result(0, 3, 1),
      "binary-search": result(3, 3, 1, 1),
    };
    expect(dueReviews(quiz, NOW).map((review) => review.tutorialId)).toEqual([
      "bubble-sort",
      "trie",
    ]);
  });
});

describe("next steps", () => {
  it("starts a new learner on the first tutorial", () => {
    expect(nextSteps(state(), catalog, NOW)).toEqual([
      {
        kind: "learn",
        tutorialId: "bubble-sort",
        label: "Bubble Sort",
        to: "/tutorials/bubble-sort",
      },
    ]);
  });

  it("asks for the quiz once a tutorial is marked done", () => {
    const steps = nextSteps(state({ done: new Set(["bubble-sort"]) }), catalog, NOW);
    expect(steps.map((step) => [step.kind, step.tutorialId])).toEqual([
      ["quiz", "bubble-sort"],
      ["learn", "binary-search"],
    ]);
    expect(steps[0].to).toBe("/tutorials/bubble-sort#quiz");
  });

  it("sends you to an unsolved interview problem after the quiz", () => {
    const steps = nextSteps(
      state({
        done: new Set(["bubble-sort", "binary-search"]),
        quiz: { "bubble-sort": result(3, 3, 0), "binary-search": result(3, 3, 0) },
        solved: new Set(["search-insert"]),
      }),
      catalog,
      NOW
    );
    expect(steps[0]).toEqual({
      kind: "practice",
      tutorialId: "binary-search",
      label: "Search Rotated Array",
      to: "/interview/rotated",
    });
    expect(steps.map((step) => step.kind)).toEqual(["practice", "learn"]);
  });

  it("puts reviews that are due ahead of everything else", () => {
    const steps = nextSteps(
      state({ done: new Set(["bubble-sort"]), quiz: { "bubble-sort": result(1, 3, 2) } }),
      catalog,
      NOW
    );
    expect(steps[0]).toEqual({
      kind: "review",
      tutorialId: "bubble-sort",
      label: "Bubble Sort",
      to: "/tutorials/bubble-sort#quiz",
    });
  });

  it("returns at most three steps", () => {
    const quiz = Object.fromEntries(tutorials.map((t) => [t.id, result(0, 3, 5)]));
    const extra = [...tutorials, { id: "heap", title: "Heap" }];
    const steps = nextSteps(state({ quiz }), { ...catalog, tutorials: extra }, NOW);
    expect(steps).toHaveLength(3);
  });

  it("is empty when every tutorial, quiz and problem is finished", () => {
    const all = new Set(tutorials.map((t) => t.id));
    const quiz = Object.fromEntries(tutorials.map((t) => [t.id, result(3, 3, 0)]));
    const solved = new Set(["search-insert", "rotated"]);
    expect(nextSteps(state({ done: all, quiz, solved }), catalog, NOW)).toEqual([]);
  });
});

describe("the step after one tutorial", () => {
  it("points to that tutorial's own unsolved problem", () => {
    const step = nextStepFor("binary-search", state(), catalog);
    expect(step).toMatchObject({ kind: "practice", to: "/interview/search-insert" });
  });

  it("moves on to the next tutorial when it has no problems left", () => {
    expect(nextStepFor("bubble-sort", state(), catalog)).toMatchObject({
      kind: "learn",
      tutorialId: "binary-search",
    });
  });

  it("has nothing after the last tutorial", () => {
    expect(nextStepFor("trie", state(), catalog)).toBeUndefined();
  });
});

import { describe, expect, it } from "vitest";

import {
  type Attempt,
  loadAttempts,
  recordAttempt,
  summarize,
} from "@/components/features/interview/history/attempts";

const memoryStorage = () => {
  const values = new Map<string, string>();
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => void values.set(key, value),
  };
};

const attempt = (overrides: Partial<Attempt>): Attempt => ({
  problemId: "pair-sum",
  language: "typescript",
  finishedAt: 1,
  seconds: 300,
  passed: true,
  usedHint: false,
  ...overrides,
});

describe("attempt history", () => {
  it("saves attempts and reads them back", () => {
    const storage = memoryStorage();
    recordAttempt(attempt({ seconds: 100 }), storage);
    recordAttempt(attempt({ seconds: 200 }), storage);

    expect(loadAttempts(storage).map((a) => a.seconds)).toEqual([100, 200]);
  });

  it("starts empty when nothing is stored or the stored value is unreadable", () => {
    const storage = memoryStorage();
    expect(loadAttempts(storage)).toEqual([]);

    storage.setItem("interview.attempts", "{not json");
    expect(loadAttempts(storage)).toEqual([]);
  });

  it("marks a problem solved with its best passing time", () => {
    const summary = summarize(
      [
        attempt({ seconds: 900, passed: false }),
        attempt({ seconds: 600 }),
        attempt({ seconds: 400 }),
      ],
      { "pair-sum": 15 }
    );

    expect(summary.get("pair-sum")).toEqual({
      status: "solved",
      attempts: 3,
      bestSeconds: 400,
      needsReview: false,
    });
  });

  it("asks for review when the latest attempt failed, used the hint, or ran over time", () => {
    const limits = { a: 15, b: 15, c: 15, d: 15 };
    const summary = summarize(
      [
        attempt({ problemId: "a" }),
        attempt({ problemId: "a", passed: false }),
        attempt({ problemId: "b", usedHint: true }),
        attempt({ problemId: "c", seconds: 16 * 60 }),
        attempt({ problemId: "d", seconds: 10 * 60 }),
      ],
      limits
    );

    expect(summary.get("a")?.needsReview).toBe(true);
    expect(summary.get("b")?.needsReview).toBe(true);
    expect(summary.get("c")?.needsReview).toBe(true);
    expect(summary.get("d")?.needsReview).toBe(false);
  });

  it("marks a problem attempted when it was never passed", () => {
    const summary = summarize([attempt({ passed: false })], { "pair-sum": 15 });

    expect(summary.get("pair-sum")).toEqual({
      status: "attempted",
      attempts: 1,
      needsReview: true,
    });
  });
});

import { describe, expect, it } from "vitest";

import type { Attempt } from "@/components/features/interview/history/attempts";
import { progressStats } from "@/components/features/progress/stats";

const problems = [
  { id: "a", title: "Problem A", minutes: 10 },
  { id: "b", title: "Problem B", minutes: 10 },
  { id: "c", title: "Problem C", minutes: 10 },
];

const attempt = (problemId: string, passed: boolean, finishedAt: number): Attempt => ({
  problemId,
  language: "python",
  finishedAt,
  seconds: 120,
  passed,
  usedHint: false,
});

const progress = { level: 2, experience: 1250, points: 340, streak: 3 };

describe("progressStats", () => {
  it("reports the stored level, streak and points", () => {
    const stats = progressStats(progress, [], problems);

    expect(stats).toMatchObject({
      level: 2,
      xpToNextLevel: 750,
      levelPercent: 25,
      streak: 3,
      points: 340,
    });
  });

  it("counts interview problems solved, tried and waiting for review", () => {
    const stats = progressStats(
      progress,
      [attempt("a", false, 1), attempt("a", true, 2), attempt("b", false, 3)],
      problems
    );

    expect(stats).toMatchObject({ solved: 1, tried: 2, total: 3, needsReview: 1 });
  });

  it("lists the three latest attempts, newest first, with problem titles", () => {
    const stats = progressStats(
      progress,
      [attempt("a", false, 1), attempt("b", true, 2), attempt("c", true, 3), attempt("a", true, 4)],
      problems
    );

    expect(stats.recent).toEqual([
      { title: "Problem A", passed: true, seconds: 120, finishedAt: 4 },
      { title: "Problem C", passed: true, seconds: 120, finishedAt: 3 },
      { title: "Problem B", passed: true, seconds: 120, finishedAt: 2 },
    ]);
  });

  it("skips attempts for problems that no longer exist", () => {
    const stats = progressStats(progress, [attempt("gone", true, 1)], problems);

    expect(stats).toMatchObject({ solved: 0, tried: 0, recent: [] });
  });
});

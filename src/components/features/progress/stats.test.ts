import { describe, expect, it } from "vitest";

import type { Attempt } from "@/components/features/interview/history/attempts";
import { progressStats } from "@/components/features/progress/stats";
import { dayKey } from "@/lib/study-plan";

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

const DAY = 24 * 60 * 60 * 1000;
const noon = (daysAgo: number, now: number) => {
  const d = new Date(now - daysAgo * DAY);
  d.setHours(12, 0, 0, 0);
  return d.getTime();
};
const NOW = new Date(2026, 11, 24, 18).getTime();

describe("progressStats", () => {
  it("counts a streak of days in a row with a submitted attempt", () => {
    const attempts = [
      attempt("a", false, noon(0, NOW)),
      attempt("b", true, noon(1, NOW)),
      attempt("c", true, noon(1, NOW)),
      attempt("a", true, noon(2, NOW)),
      attempt("a", true, noon(4, NOW)),
    ];
    expect(progressStats(attempts, problems, NOW).streak).toBe(3);
  });

  it("keeps the streak alive until the end of today", () => {
    const attempts = [attempt("a", true, noon(1, NOW)), attempt("b", true, noon(2, NOW))];
    expect(progressStats(attempts, problems, NOW).streak).toBe(2);
  });

  it("drops the streak after a missed day", () => {
    expect(progressStats([attempt("a", true, noon(2, NOW))], problems, NOW).streak).toBe(0);
    expect(progressStats([], problems, NOW).streak).toBe(0);
  });

  it("counts quiz, check and trainer days in the streak alongside attempts", () => {
    const attempts = [attempt("a", true, noon(2, NOW))];
    const studyDays = [dayKey(noon(0, NOW)), dayKey(noon(1, NOW))];
    expect(progressStats(attempts, problems, NOW, studyDays).streak).toBe(3);
    expect(progressStats([], problems, NOW, studyDays).streak).toBe(2);
  });

  it("does not report points or levels", () => {
    const stats = progressStats([], problems, NOW);
    expect(Object.keys(stats)).not.toContain("points");
    expect(Object.keys(stats)).not.toContain("level");
  });

  it("counts interview problems solved, tried and waiting for review", () => {
    const stats = progressStats(
      [attempt("a", false, 1), attempt("a", true, 2), attempt("b", false, 3)],
      problems
    );

    expect(stats).toMatchObject({ solved: 1, tried: 2, total: 3, needsReview: 1 });
  });

  it("lists the three latest attempts, newest first, with problem titles", () => {
    const stats = progressStats(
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
    const stats = progressStats([attempt("gone", true, 1)], problems);

    expect(stats).toMatchObject({ solved: 0, tried: 0, recent: [] });
  });
});

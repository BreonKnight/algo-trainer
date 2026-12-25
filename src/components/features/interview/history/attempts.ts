import type { Language } from "@/components/features/interview/grader/types";

export interface Attempt {
  problemId: string;
  language: Language;
  finishedAt: number;
  seconds: number;
  passed: boolean;
  usedHint: boolean;
}

export interface ProblemSummary {
  status: "solved" | "attempted";
  attempts: number;
  bestSeconds?: number;
  needsReview: boolean;
}

interface KeyValueStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

const KEY = "interview.attempts";

export const loadAttempts = (storage: KeyValueStorage = localStorage): Attempt[] => {
  try {
    const parsed = JSON.parse(storage.getItem(KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const recordAttempt = (attempt: Attempt, storage: KeyValueStorage = localStorage) => {
  storage.setItem(KEY, JSON.stringify([...loadAttempts(storage), attempt]));
};

export const summarize = (attempts: Attempt[], minutesById: Record<string, number>) => {
  const byProblem = new Map<string, Attempt[]>();
  for (const attempt of attempts) {
    byProblem.set(attempt.problemId, [...(byProblem.get(attempt.problemId) ?? []), attempt]);
  }

  const summary = new Map<string, ProblemSummary>();
  for (const [problemId, list] of byProblem) {
    const latest = list[list.length - 1];
    const passing = list.filter((attempt) => attempt.passed).map((attempt) => attempt.seconds);
    const overTime = latest.seconds > (minutesById[problemId] ?? Infinity) * 60;
    summary.set(problemId, {
      status: passing.length ? "solved" : "attempted",
      attempts: list.length,
      ...(passing.length ? { bestSeconds: Math.min(...passing) } : {}),
      needsReview: !latest.passed || latest.usedHint || overTime,
    });
  }
  return summary;
};

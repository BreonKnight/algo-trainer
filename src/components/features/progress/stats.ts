import { type Attempt, summarize } from "@/components/features/interview/history/attempts";

const dayKey = (time: number) => {
  const d = new Date(time);
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
};

const practiceStreak = (attempts: Attempt[], now: number) => {
  const days = new Set(attempts.map((attempt) => dayKey(attempt.finishedAt)));
  const cursor = new Date(now);
  if (!days.has(dayKey(cursor.getTime()))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (days.has(dayKey(cursor.getTime()))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
};

interface ProblemInfo {
  id: string;
  title: string;
  minutes: number;
}

export const progressStats = (
  attempts: Attempt[],
  problems: ProblemInfo[],
  now: number = Date.now()
) => {
  const byId = new Map(problems.map((problem) => [problem.id, problem]));
  const known = attempts.filter((attempt) => byId.has(attempt.problemId));
  const summary = summarize(
    known,
    Object.fromEntries(problems.map((problem) => [problem.id, problem.minutes]))
  );
  const summaries = [...summary.values()];

  return {
    streak: practiceStreak(known, now),
    solved: summaries.filter((entry) => entry.status === "solved").length,
    tried: summaries.length,
    total: problems.length,
    needsReview: summaries.filter((entry) => entry.needsReview).length,
    recent: [...known]
      .sort((a, b) => b.finishedAt - a.finishedAt)
      .slice(0, 3)
      .map((attempt) => ({
        title: byId.get(attempt.problemId)!.title,
        passed: attempt.passed,
        seconds: attempt.seconds,
        finishedAt: attempt.finishedAt,
      })),
  };
};

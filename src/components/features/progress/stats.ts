import { type Attempt, summarize } from "@/components/features/interview/history/attempts";
import { activityStreak, dayKey } from "@/lib/study-plan";

interface ProblemInfo {
  id: string;
  title: string;
  minutes: number;
}

export const progressStats = (
  attempts: Attempt[],
  problems: ProblemInfo[],
  now: number = Date.now(),
  studyDays: string[] = []
) => {
  const byId = new Map(problems.map((problem) => [problem.id, problem]));
  const known = attempts.filter((attempt) => byId.has(attempt.problemId));
  const summary = summarize(
    known,
    Object.fromEntries(problems.map((problem) => [problem.id, problem.minutes]))
  );
  const summaries = [...summary.values()];

  return {
    streak: activityStreak(
      new Set([...known.map((attempt) => dayKey(attempt.finishedAt)), ...studyDays]),
      now
    ),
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

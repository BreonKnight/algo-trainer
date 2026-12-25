import { type Attempt, summarize } from "@/components/features/interview/history/attempts";

const XP_PER_LEVEL = 1000;

interface StoredProgress {
  level: number;
  experience: number;
  points: number;
  streak: number;
}

interface ProblemInfo {
  id: string;
  title: string;
  minutes: number;
}

export const progressStats = (
  progress: StoredProgress,
  attempts: Attempt[],
  problems: ProblemInfo[]
) => {
  const byId = new Map(problems.map((problem) => [problem.id, problem]));
  const known = attempts.filter((attempt) => byId.has(attempt.problemId));
  const summary = summarize(
    known,
    Object.fromEntries(problems.map((problem) => [problem.id, problem.minutes]))
  );
  const summaries = [...summary.values()];
  const xpIntoLevel = progress.experience % XP_PER_LEVEL;

  return {
    level: progress.level,
    xpToNextLevel: XP_PER_LEVEL - xpIntoLevel,
    levelPercent: Math.round((xpIntoLevel / XP_PER_LEVEL) * 100),
    streak: progress.streak,
    points: progress.points,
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

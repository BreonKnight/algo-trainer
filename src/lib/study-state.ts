import { loadAttempts, summarize } from "@/components/features/interview/history/attempts";
import { allTutorials, isTutorialDone } from "@/components/features/tutorials/catalog";
import { problemsForTutorial } from "@/lib/study-links";
import {
  type QuizResult,
  type StudyCatalog,
  type StudyState,
  nextQuizResult,
} from "@/lib/study-plan";

const QUIZ_KEY = "quiz.results";

export function loadQuizResults(): Record<string, QuizResult> {
  try {
    const parsed = JSON.parse(localStorage.getItem(QUIZ_KEY) ?? "{}");
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

export function saveQuizResult(
  tutorialId: string,
  correct: number,
  total: number,
  now = Date.now()
) {
  const results = loadQuizResults();
  const result = nextQuizResult(results[tutorialId], correct, total, now);
  localStorage.setItem(QUIZ_KEY, JSON.stringify({ ...results, [tutorialId]: result }));
  return result;
}

export const studyCatalog: StudyCatalog = {
  tutorials: allTutorials.map(({ id, title }) => ({ id, title })),
  problemsFor: (tutorialId) =>
    problemsForTutorial(tutorialId).map(({ id, title }) => ({ id, title })),
};

export function loadStudyState(): StudyState {
  const solved = [...summarize(loadAttempts(), {})]
    .filter(([, summary]) => summary.status === "solved")
    .map(([problemId]) => problemId);
  return {
    done: new Set(allTutorials.filter((t) => isTutorialDone(t.id)).map((t) => t.id)),
    quiz: loadQuizResults(),
    solved: new Set(solved),
  };
}

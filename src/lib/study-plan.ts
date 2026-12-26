const DAY = 24 * 60 * 60 * 1000;
export const REVIEW_DAYS = [1, 3, 7, 14, 30];

export interface QuizResult {
  correct: number;
  total: number;
  takenAt: number;
  step: number;
}

export interface StudyState {
  done: Set<string>;
  quiz: Record<string, QuizResult>;
  solved: Set<string>;
}

export interface StudyCatalog {
  tutorials: { id: string; title: string }[];
  problemsFor: (tutorialId: string) => { id: string; title: string }[];
}

export interface StudyStep {
  kind: "review" | "quiz" | "practice" | "learn";
  tutorialId: string;
  label: string;
  to: string;
}

const isPerfect = (result: QuizResult) => result.correct === result.total;

export function nextQuizResult(
  previous: QuizResult | undefined,
  correct: number,
  total: number,
  now: number
): QuizResult {
  let step = 0;
  if (correct === total) {
    step =
      previous && isPerfect(previous) ? Math.min(previous.step + 1, REVIEW_DAYS.length - 1) : 1;
  }
  return { correct, total, takenAt: now, step };
}

export const reviewDueAt = (result: QuizResult) =>
  result.takenAt + REVIEW_DAYS[Math.min(result.step, REVIEW_DAYS.length - 1)] * DAY;

export const dueReviews = (quiz: Record<string, QuizResult>, now: number) =>
  Object.entries(quiz)
    .filter(([, result]) => reviewDueAt(result) <= now)
    .sort(
      ([, a], [, b]) => a.correct / a.total - b.correct / b.total || reviewDueAt(a) - reviewDueAt(b)
    )
    .map(([tutorialId, result]) => ({ tutorialId, result }));

const tutorialPath = (id: string) => `/tutorials/${id}`;

const practiceStep = (
  tutorialId: string,
  state: StudyState,
  catalog: StudyCatalog
): StudyStep | undefined => {
  const problem = catalog.problemsFor(tutorialId).find((p) => !state.solved.has(p.id));
  return (
    problem && {
      kind: "practice",
      tutorialId,
      label: problem.title,
      to: `/interview/${problem.id}`,
    }
  );
};

const learnStep = (tutorial: { id: string; title: string }): StudyStep => ({
  kind: "learn",
  tutorialId: tutorial.id,
  label: tutorial.title,
  to: tutorialPath(tutorial.id),
});

const notStarted = (id: string, state: StudyState) => !state.done.has(id) && !state.quiz[id];

export function nextSteps(
  state: StudyState,
  catalog: StudyCatalog,
  now: number,
  limit = 3
): StudyStep[] {
  const titles = new Map(catalog.tutorials.map((t) => [t.id, t.title]));
  const reviews: StudyStep[] = dueReviews(state.quiz, now)
    .filter(({ tutorialId }) => titles.has(tutorialId))
    .map(({ tutorialId }) => ({
      kind: "review",
      tutorialId,
      label: titles.get(tutorialId)!,
      to: `${tutorialPath(tutorialId)}#quiz`,
    }));
  const reviewing = new Set(reviews.map((step) => step.tutorialId));

  const inProgress: StudyStep[] = [];
  for (const tutorial of catalog.tutorials) {
    if (reviewing.has(tutorial.id) || notStarted(tutorial.id, state)) continue;
    if (!state.quiz[tutorial.id]) {
      inProgress.push({
        kind: "quiz",
        tutorialId: tutorial.id,
        label: tutorial.title,
        to: `${tutorialPath(tutorial.id)}#quiz`,
      });
      continue;
    }
    const practice = practiceStep(tutorial.id, state, catalog);
    if (practice) inProgress.push(practice);
  }

  const fresh = catalog.tutorials.find((t) => notStarted(t.id, state) && !reviewing.has(t.id));
  return [...reviews, ...inProgress, ...(fresh ? [learnStep(fresh)] : [])].slice(0, limit);
}

export function nextStepFor(
  tutorialId: string,
  state: StudyState,
  catalog: StudyCatalog
): StudyStep | undefined {
  const practice = practiceStep(tutorialId, state, catalog);
  if (practice) return practice;
  const index = catalog.tutorials.findIndex((t) => t.id === tutorialId);
  const next = catalog.tutorials.slice(index + 1).find((t) => !state.done.has(t.id));
  return next && learnStep(next);
}

const DAY = 24 * 60 * 60 * 1000;
export const STUDY_EVENT = "algo-trainer:study";
export const REVIEW_DAYS = [1, 3, 7, 14, 30];

export interface QuizResult {
  correct: number;
  total: number;
  takenAt: number;
  step: number;
}

export interface ReviewItem {
  key: string;
  source: string;
  label: string;
  to: string;
  result: QuizResult;
}

export interface StudyState {
  done: Set<string>;
  quiz: Record<string, QuizResult>;
  solved: Set<string>;
  trainer?: Set<string>;
  otherReviews?: ReviewItem[];
}

export interface StudyCatalog {
  tutorials: { id: string; title: string }[];
  problemsFor: (tutorialId: string) => { id: string; title: string }[];
  trainerPatternFor?: (tutorialId: string) => string | undefined;
}

export interface StudyStep {
  kind: "review" | "quiz" | "trainer" | "practice" | "learn";
  key: string;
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

export const reviewWhen = (dueAt: number, now: number) => {
  const days = Math.round((dueAt - now) / DAY);
  return days <= 1 ? "tomorrow" : `in ${days} days`;
};

const byScoreThenDue = (a: QuizResult, b: QuizResult) =>
  a.correct / a.total - b.correct / b.total || reviewDueAt(a) - reviewDueAt(b);

export const dueReviews = (quiz: Record<string, QuizResult>, now: number) =>
  Object.entries(quiz)
    .filter(([, result]) => reviewDueAt(result) <= now)
    .sort(([, a], [, b]) => byScoreThenDue(a, b))
    .map(([key, result]) => ({ key, result }));

const tutorialPath = (id: string) => `/tutorials/${id}`;

export function reviewItems(state: StudyState, catalog: StudyCatalog): ReviewItem[] {
  const tutorialItems = catalog.tutorials
    .filter((t) => state.quiz[t.id])
    .map((t) => ({
      key: t.id,
      source: "Tutorial quiz",
      label: t.title,
      to: `${tutorialPath(t.id)}#quiz`,
      result: state.quiz[t.id],
    }));
  return [...tutorialItems, ...(state.otherReviews ?? [])];
}

export const dueItems = (state: StudyState, catalog: StudyCatalog, now: number) =>
  reviewItems(state, catalog)
    .filter((item) => reviewDueAt(item.result) <= now)
    .sort((a, b) => byScoreThenDue(a.result, b.result));

interface AttemptLike {
  problemId: string;
  finishedAt: number;
  seconds: number;
  passed: boolean;
  usedHint: boolean;
}

export function interviewReviews(
  attempts: AttemptLike[],
  problems: { id: string; title: string; minutes: number }[]
): ReviewItem[] {
  return problems.flatMap((problem) => {
    const list = attempts
      .filter((attempt) => attempt.problemId === problem.id)
      .sort((a, b) => a.finishedAt - b.finishedAt);
    const clean = list.map((a) => a.passed && !a.usedHint && a.seconds <= problem.minutes * 60);
    if (!clean.includes(false)) return [];
    let result: QuizResult | undefined;
    list.forEach((attempt, i) => {
      result = nextQuizResult(result, clean[i] ? 1 : 0, 1, attempt.finishedAt);
    });
    return [
      {
        key: `interview:${problem.id}`,
        source: "Interview problem",
        label: problem.title,
        to: `/interview/${problem.id}`,
        result: result!,
      },
    ];
  });
}

export const dayKey = (time: number) => {
  const d = new Date(time);
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
};

export function activityStreak(days: Set<string>, now: number) {
  const cursor = new Date(now);
  if (!days.has(dayKey(cursor.getTime()))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (days.has(dayKey(cursor.getTime()))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

const trainerHref = (pattern: string) =>
  `/algorithm-trainer?pattern=${encodeURIComponent(pattern)}`;

const afterQuizStep = (
  tutorialId: string,
  state: StudyState,
  catalog: StudyCatalog
): StudyStep | undefined => {
  const pattern = catalog.trainerPatternFor?.(tutorialId);
  if (pattern && !state.trainer?.has(pattern)) {
    return { kind: "trainer", key: tutorialId, label: pattern, to: trainerHref(pattern) };
  }
  const problem = catalog.problemsFor(tutorialId).find((p) => !state.solved.has(p.id));
  return (
    problem && {
      kind: "practice",
      key: tutorialId,
      label: problem.title,
      to: `/interview/${problem.id}`,
    }
  );
};

const learnStep = (tutorial: { id: string; title: string }): StudyStep => ({
  kind: "learn",
  key: tutorial.id,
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
  const reviews: StudyStep[] = dueItems(state, catalog, now).map((item) => ({
    kind: "review",
    key: item.key,
    label: item.label,
    to: item.to,
  }));
  const reviewing = new Set(reviews.map((step) => step.key));

  const inProgress: StudyStep[] = [];
  for (const tutorial of catalog.tutorials) {
    if (reviewing.has(tutorial.id) || notStarted(tutorial.id, state)) continue;
    if (!state.quiz[tutorial.id]) {
      inProgress.push({
        kind: "quiz",
        key: tutorial.id,
        label: tutorial.title,
        to: `${tutorialPath(tutorial.id)}#quiz`,
      });
      continue;
    }
    const step = afterQuizStep(tutorial.id, state, catalog);
    if (step) inProgress.push(step);
  }

  const fresh = catalog.tutorials.find((t) => notStarted(t.id, state) && !reviewing.has(t.id));
  return [...reviews, ...inProgress, ...(fresh ? [learnStep(fresh)] : [])].slice(0, limit);
}

export function nextStepFor(
  tutorialId: string,
  state: StudyState,
  catalog: StudyCatalog
): StudyStep | undefined {
  const step = afterQuizStep(tutorialId, state, catalog);
  if (step) return step;
  const index = catalog.tutorials.findIndex((t) => t.id === tutorialId);
  const next = catalog.tutorials.slice(index + 1).find((t) => !state.done.has(t.id));
  return next && learnStep(next);
}

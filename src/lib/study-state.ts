import { guideEntries } from "@/components/features/algorithm-practice/guide";
import { currentPatternName } from "@/components/features/algorithm-trainer/retired-patterns";
import { allConcepts } from "@/components/features/CSMath/concepts";
import { loadAttempts, summarize } from "@/components/features/interview/history/attempts";
import { problems } from "@/components/features/interview/problems";
import { topics } from "@/components/features/systemsDesign/topics";
import { allTutorials, isTutorialDone } from "@/components/features/tutorials/catalog";
import { problemsForTutorial, trainerPatternForTutorial } from "@/lib/study-links";
import {
  type QuizResult,
  type ReviewItem,
  type StudyCatalog,
  type StudyState,
  STUDY_EVENT,
  dayKey,
  interviewReviews,
  nextQuizResult,
} from "@/lib/study-plan";

const QUIZ_KEY = "quiz.results";
const CHECK_KEY = "quiz.checks";
const TRAINER_KEY = "quiz.trainer";
const ACTIVITY_KEY = "quiz.activity";
const MAX_ACTIVITY_DAYS = 400;

function readJson<T extends object>(key: string, fallback: T): T {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) ?? "null");
    return parsed && typeof parsed === "object" && Array.isArray(parsed) === Array.isArray(fallback)
      ? parsed
      : fallback;
  } catch {
    return fallback;
  }
}

export function loadActivityDays() {
  return new Set(readJson<string[]>(ACTIVITY_KEY, []));
}

function recordActivity(now: number) {
  const days = loadActivityDays();
  days.add(dayKey(now));
  localStorage.setItem(ACTIVITY_KEY, JSON.stringify([...days].slice(-MAX_ACTIVITY_DAYS)));
}

export const loadQuizResults = () => readJson<Record<string, QuizResult>>(QUIZ_KEY, {});

export function saveQuizResult(
  tutorialId: string,
  correct: number,
  total: number,
  now = Date.now()
) {
  const results = loadQuizResults();
  const result = nextQuizResult(results[tutorialId], correct, total, now);
  localStorage.setItem(QUIZ_KEY, JSON.stringify({ ...results, [tutorialId]: result }));
  recordActivity(now);
  return result;
}

const titleFrom =
  <T extends { slug: string }>(items: T[], pick: (item: T) => string) =>
  (slug: string) => {
    const item = items.find((entry) => entry.slug === slug);
    return item && pick(item);
  };

export const CHECK_PAGES = {
  "algo-guide": {
    name: "Algo Guide",
    path: "/algo-guide",
    title: titleFrom(guideEntries, (e) => e.name),
  },
  "cs-math": { name: "CS Math", path: "/cs-math", title: titleFrom(allConcepts, (c) => c.title) },
  "systems-design": {
    name: "Systems Design",
    path: "/systems-design",
    title: titleFrom(topics, (t) => t.title),
  },
} satisfies Record<
  string,
  { name: string; path: string; title: (slug: string) => string | undefined }
>;

export type CheckPage = keyof typeof CHECK_PAGES;

const loadCheckResults = () => readJson<Record<string, QuizResult>>(CHECK_KEY, {});

export function loadCheckResult(page: CheckPage, slug: string): QuizResult | undefined {
  return loadCheckResults()[`${page}:${slug}`];
}

export const checkedSlugs = (page: CheckPage) =>
  Object.keys(loadCheckResults())
    .filter((key) => key.startsWith(`${page}:`))
    .map((key) => key.slice(page.length + 1));

export function saveCheckResult(page: CheckPage, slug: string, gotIt: boolean, now = Date.now()) {
  const results = loadCheckResults();
  const key = `${page}:${slug}`;
  const result = nextQuizResult(results[key], gotIt ? 1 : 0, 1, now);
  localStorage.setItem(CHECK_KEY, JSON.stringify({ ...results, [key]: result }));
  recordActivity(now);
  window.dispatchEvent(new Event(STUDY_EVENT));
  return result;
}

function checkReviews(): ReviewItem[] {
  return Object.entries(loadCheckResults()).flatMap(([key, result]) => {
    const [page, slug] = key.split(":") as [CheckPage, string];
    const info = CHECK_PAGES[page];
    const label = info?.title(slug);
    if (!info || !label) return [];
    return [{ key, source: info.name, label, to: `${info.path}?topic=${slug}#check`, result }];
  });
}

export function recordTrainerRun(pattern: string, now = Date.now()) {
  const runs = readJson<Record<string, number>>(TRAINER_KEY, {});
  localStorage.setItem(TRAINER_KEY, JSON.stringify({ ...runs, [pattern]: now }));
  recordActivity(now);
}

export const studyCatalog: StudyCatalog = {
  tutorials: allTutorials.map(({ id, title }) => ({ id, title })),
  problemsFor: (tutorialId) =>
    problemsForTutorial(tutorialId).map(({ id, title }) => ({ id, title })),
  trainerPatternFor: (tutorialId) => trainerPatternForTutorial[tutorialId],
};

export function loadStudyState(): StudyState {
  const attempts = loadAttempts();
  const solved = [...summarize(attempts, {})]
    .filter(([, summary]) => summary.status === "solved")
    .map(([problemId]) => problemId);
  return {
    done: new Set(allTutorials.filter((t) => isTutorialDone(t.id)).map((t) => t.id)),
    quiz: loadQuizResults(),
    solved: new Set(solved),
    trainer: new Set(
      Object.keys(readJson<Record<string, number>>(TRAINER_KEY, {})).map(currentPatternName)
    ),
    otherReviews: [...checkReviews(), ...interviewReviews(attempts, problems)],
  };
}

import tutorialsData from "@/data/tutorials.json";
import { STUDY_EVENT } from "@/lib/study-plan";

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Tutorial {
  id: string;
  title: string;
  description: string;
  videoUrl?: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  duration: number;
  prerequisites: string[];
  implementations: {
    python: string;
    javascript: string;
  };
  pseudocode?: string;
  quiz: QuizQuestion[];
}

const byCategory = tutorialsData as unknown as Record<string, Tutorial[]>;

export const tutorialCategories = [
  { key: "sorting", name: "Sorting" },
  { key: "searching", name: "Searching" },
  { key: "graph", name: "Graphs" },
  { key: "dynamic-programming", name: "Dynamic Programming" },
  { key: "string", name: "Strings" },
  { key: "data-structures", name: "Data Structures" },
]
  .filter((c) => byCategory[c.key]?.length)
  .map((c) => ({ ...c, tutorials: byCategory[c.key] }));

export const allTutorials = tutorialCategories.flatMap((c) => c.tutorials);

export const findTutorial = (id: string | undefined) => allTutorials.find((t) => t.id === id);

export const categoryOf = (id: string) =>
  tutorialCategories.find((c) => c.tutorials.some((t) => t.id === id))?.name;

const doneKey = (id: string) => `tutorial-${id}`;

export const isTutorialDone = (id: string) => localStorage.getItem(doneKey(id)) === "completed";

export function setTutorialDone(id: string, done: boolean) {
  if (done) localStorage.setItem(doneKey(id), "completed");
  else localStorage.removeItem(doneKey(id));
  window.dispatchEvent(new Event(STUDY_EVENT));
}

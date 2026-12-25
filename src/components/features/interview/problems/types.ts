import type { Comparison, Language } from "@/components/features/interview/grader/types";

export type Difficulty = "easy" | "medium" | "hard";

export interface TestCase {
  args: unknown[];
  expected: unknown;
  hidden?: boolean;
}

export interface Problem {
  id: string;
  title: string;
  difficulty: Difficulty;
  pattern: string;
  minutes: number;
  prompt: string;
  constraints: string[];
  functionName: Record<Language, string>;
  starter: Record<Language, string>;
  solution: Record<Language, string>;
  comparison?: Comparison;
  tests: TestCase[];
}

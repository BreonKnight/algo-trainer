import { arrayProblems } from "@/components/features/interview/problems/arrays";
import { backtrackingProblems } from "@/components/features/interview/problems/backtracking";
import { dynamicProblems } from "@/components/features/interview/problems/dynamic";
import { graphProblems } from "@/components/features/interview/problems/graphs";
import { searchProblems } from "@/components/features/interview/problems/search";
import { stackProblems } from "@/components/features/interview/problems/stacks";
import { windowProblems } from "@/components/features/interview/problems/windows";

export type { Problem, TestCase, Difficulty } from "@/components/features/interview/problems/types";

export const problems = [
  ...arrayProblems,
  ...windowProblems,
  ...searchProblems,
  ...stackProblems,
  ...graphProblems,
  ...dynamicProblems,
  ...backtrackingProblems,
];

export const findProblem = (id: string) => problems.find((problem) => problem.id === id);

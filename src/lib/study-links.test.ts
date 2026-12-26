import { describe, expect, it } from "vitest";

import { monsterHunterPatternsByCategory } from "@/components/features/algorithm-trainer/data/monster-hunter/monsterHunterPatternsCombined";
import { problems } from "@/components/features/interview/problems";
import { pythonTechniques } from "@/data/pythonTechniques";
import tutorials from "@/data/tutorials.json";
import {
  problemsForPattern,
  problemsForTutorial,
  pythonTopicForPattern,
  studyLinks,
  trainerHref,
  trainerPatternForTutorial,
  tutorialIdForPattern,
} from "@/lib/study-links";

const trainerPatterns = new Set<string>(Object.values(monsterHunterPatternsByCategory).flat());
const tutorialIds = new Set(
  Object.values(tutorials as Record<string, { id: string }[]>)
    .flat()
    .map((t) => t.id)
);
const pythonSlugs = new Set(pythonTechniques.map((t) => t.slug));

describe("study links", () => {
  it("points only at tutorials, topics and trainer patterns that exist", () => {
    Object.values(tutorialIdForPattern).forEach((id) =>
      expect(tutorialIds.has(id!), id).toBe(true)
    );
    Object.values(pythonTopicForPattern).forEach((slug) =>
      expect(pythonSlugs.has(slug!), slug).toBe(true)
    );
  });

  it("gives every tutorial a trainer pattern that exists", () => {
    for (const id of tutorialIds) {
      const pattern = trainerPatternForTutorial[id];
      expect(pattern, id).toBeTruthy();
      expect(trainerPatterns.has(pattern!), `${id}: ${pattern}`).toBe(true);
    }
  });

  it("gives every interview problem a trainer pattern and a Python topic", () => {
    for (const problem of problems) {
      expect(trainerPatterns.has(problem.pattern), problem.pattern).toBe(true);
      expect(pythonTopicForPattern[problem.pattern], problem.pattern).toBeDefined();
    }
  });

  it("lists the trainer, tutorial and Python links for a pattern", () => {
    expect(studyLinks("Binary Search")).toEqual([
      { label: "Binary Search in the trainer", to: "/algorithm-trainer?pattern=Binary%20Search" },
      { label: "Binary Search tutorial", to: "/tutorials/binary-search" },
      {
        label: "Python: Binary Search and bisect",
        to: "/python-techniques?topic=binary-search-and-bisect",
      },
    ]);
  });

  it("leaves out the tutorial when there is none", () => {
    expect(studyLinks("Sliding Window").map((l) => l.to)).toEqual([
      trainerHref("Sliding Window"),
      "/python-techniques?topic=dictionaries",
    ]);
  });

  it("finds the problems that practice a pattern or a tutorial", () => {
    expect(problemsForPattern("Sliding Window").length).toBe(2);
    expect(problemsForPattern("Not a pattern")).toEqual([]);
    const forBinarySearch = problemsForTutorial("binary-search").map((p) => p.pattern);
    expect(new Set(forBinarySearch)).toEqual(new Set(["Binary Search", "Binary Search on Answer"]));
    expect(problemsForTutorial("bubble-sort")).toEqual([]);
  });
});

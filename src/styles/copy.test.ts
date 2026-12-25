import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

const PAGES = [
  "src/components/features/algorithm-practice/AlgoGuide.tsx",
  "src/components/features/progress/ProgressView.tsx",
  "src/components/features/CSMath/CSMath.tsx",
  "src/components/features/algorithm-tutorials/AlgorithmTutorials.tsx",
  "src/components/features/practice/Practice.tsx",
  "src/components/features/systemsDesign/SystemsDesign.tsx",
  "src/components/layouts/help/HelpModal.tsx",
  "src/components/features/gamification/GamificationButton.tsx",
  "src/components/features/algorithm-trainer/components/core/PythonTechniques.tsx",
];

const BANNED = [
  /Master algorithms/i,
  /journey/i,
  /Maximize your learning/i,
  /Keep it up/i,
  /days strong/i,
  /points collected/i,
  /Academy/,
  /structured approaches/i,
  /Simulate real interview scenarios/i,
  /comprehensive/i,
  /fundamental to writing/i,
  /powerful/i,
  /crucial/i,
  /Available Tutorials/,
  /Todoist|Strava|Try Forest|Use Notion/,
  /algorithm mastery/i,
  /section\.emoji/,
  /in JavaScript;/,
];

describe("page copy", () => {
  it("has no marketing or filler phrases", () => {
    const hits: string[] = [];
    for (const file of PAGES) {
      const source = readFileSync(resolve(file), "utf8");
      for (const pattern of BANNED) {
        if (pattern.test(source)) hits.push(`${file}: ${pattern}`);
      }
    }
    expect(hits).toEqual([]);
  });

  it("uses no en or em dashes in the study content", () => {
    for (const file of [
      "src/components/features/systemsDesign/chapters.ts",
      "src/components/features/algorithm-practice/AlgoGuide.tsx",
    ]) {
      expect(readFileSync(resolve(file), "utf8"), file).not.toMatch(/[\u2013\u2014]/);
    }
  });

  it("drops the filler line from the systems design notes", () => {
    const notes = readFileSync(
      resolve("src/components/features/systemsDesign/chapters.ts"),
      "utf8"
    );
    expect(notes).not.toMatch(/outside the box/);
  });
});

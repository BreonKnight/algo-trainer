// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";

import { guideEntries } from "@/components/features/algorithm-practice/guide";
import { allConcepts } from "@/components/features/CSMath/concepts";
import { topics } from "@/components/features/systemsDesign/topics";
import { dayKey } from "@/lib/study-plan";
import {
  CHECK_PAGES,
  loadActivityDays,
  loadStudyState,
  recordTrainerRun,
  saveCheckResult,
  saveQuizResult,
  studyCatalog,
} from "@/lib/study-state";

const DAY = 24 * 60 * 60 * 1000;
const NOW = Date.UTC(2026, 11, 26, 12);

beforeEach(() => localStorage.clear());

describe("study storage", () => {
  it("saves a check yourself answer and offers it for review with the page's title", () => {
    const concept = allConcepts[0];
    const result = saveCheckResult("cs-math", concept.slug, false, NOW - 2 * DAY);
    expect(result).toMatchObject({ correct: 0, total: 1, step: 0 });
    const item = loadStudyState().otherReviews?.find((r) => r.key === `cs-math:${concept.slug}`);
    expect(item).toMatchObject({
      source: "CS Math",
      label: concept.title,
      to: `/cs-math?topic=${concept.slug}#check`,
    });
  });

  it("knows the title of every page that has a check", () => {
    expect(CHECK_PAGES["algo-guide"].title(guideEntries[0].slug)).toBe(guideEntries[0].name);
    expect(CHECK_PAGES["systems-design"].title(topics[0].slug)).toBe(topics[0].title);
    expect(CHECK_PAGES["cs-math"].title("no-such-topic")).toBeUndefined();
  });

  it("remembers the patterns you ran cleanly in the trainer", () => {
    recordTrainerRun("Binary Search", NOW);
    expect(loadStudyState().trainer?.has("Binary Search")).toBe(true);
  });

  it("counts a run saved under a retired pattern name for the page that replaced it", () => {
    localStorage.setItem("quiz.trainer", JSON.stringify({ "Binary Indexed Tree": NOW }));
    expect(loadStudyState().trainer?.has("Fenwick Tree")).toBe(true);
  });

  it("adds interview problems that need another look to the reviews", () => {
    localStorage.setItem(
      "interview.attempts",
      JSON.stringify([
        {
          problemId: "pair-sum",
          language: "python",
          finishedAt: NOW - DAY,
          seconds: 60,
          passed: false,
          usedHint: false,
        },
      ])
    );
    const keys = loadStudyState().otherReviews?.map((r) => r.key);
    expect(keys).toContain("interview:pair-sum");
  });

  it("logs the day of every quiz, check and trainer run for the streak", () => {
    saveQuizResult("trie", 3, 3, NOW - 2 * DAY);
    saveCheckResult("algo-guide", guideEntries[0].slug, true, NOW - DAY);
    recordTrainerRun("BFS", NOW);
    recordTrainerRun("DFS", NOW);
    expect([...loadActivityDays()].sort()).toEqual(
      [dayKey(NOW - 2 * DAY), dayKey(NOW - DAY), dayKey(NOW)].sort()
    );
  });

  it("links each tutorial to its trainer pattern", () => {
    expect(studyCatalog.trainerPatternFor?.("bubble-sort")).toBe("Bubble Sort");
  });
});

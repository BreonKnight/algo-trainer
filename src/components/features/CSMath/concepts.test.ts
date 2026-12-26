import { describe, expect, it } from "vitest";

import { monsterHunterPatternsByCategory } from "@/components/features/algorithm-trainer/data/monster-hunter/monsterHunterPatternsCombined";
import {
  CATEGORIES,
  allConcepts,
  conceptView,
  findConcept,
} from "@/components/features/CSMath/concepts";
import { symbols } from "@/components/features/CSMath/symbols";
import { problems } from "@/components/features/interview/problems";

const themed =
  /\b(monsters?|hunters?|hunts?|hunting|rathalos|rathian|nergigante|diablos|teostra|kushala|quests?|carves?|palico|ancient forest)\b/i;
const trainerPatterns = new Set<string>(Object.values(monsterHunterPatternsByCategory).flat());
const problemIds = new Set(problems.map((p) => p.id));
const bySlug = (slug: string) => allConcepts.find((c) => c.slug === slug)!;

describe("CS Math concepts", () => {
  it("covers the math that interviews test", () => {
    const slugs = allConcepts.map((c) => c.slug);
    for (const slug of [
      "logarithms",
      "summations",
      "big-o",
      "recurrences",
      "master-theorem",
      "amortized-analysis",
      "counting",
      "induction",
      "bits",
      "modular-arithmetic",
    ]) {
      expect(slugs).toContain(slug);
    }
    expect(allConcepts.length).toBeGreaterThanOrEqual(22);
  });

  it("gives every concept a unique slug", () => {
    expect(new Set(allConcepts.map((c) => c.slug)).size).toBe(allConcepts.length);
  });

  it("lists concepts grouped by category in the category order", () => {
    const order = allConcepts.map((c) => CATEGORIES.indexOf(c.category));
    expect(order.every((i) => i >= 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });

  it.each(allConcepts.map((c) => [c.slug, c] as const))(
    "%s fills every section, with no Monster Hunter words outside its themed version",
    (_slug, c) => {
      const plain = [
        c.title,
        c.idea,
        c.example,
        c.notation,
        c.interview,
        c.check.question,
        c.check.answer,
        ...c.breakdown,
      ];
      for (const text of plain) {
        expect(text.trim().length).toBeGreaterThan(0);
        expect(text).not.toMatch(themed);
      }
      expect(c.breakdown.length).toBeGreaterThan(0);
      expect(c.monsterHunter.title.trim()).not.toBe("");
      expect(c.monsterHunter.example.trim()).not.toBe("");
    }
  );

  it("links only to trainer patterns and problems that exist", () => {
    for (const c of allConcepts) {
      for (const pattern of c.patterns)
        expect(trainerPatterns.has(pattern), `${c.slug}: ${pattern}`).toBe(true);
      for (const id of c.problems) expect(problemIds.has(id), `${c.slug}: ${id}`).toBe(true);
      expect(c.patterns.length + c.problems.length, c.slug).toBeGreaterThan(0);
    }
  });

  it("describes Θ as a tight bound, not as an exact count", () => {
    const text = JSON.stringify(bySlug("big-o"));
    expect(text).toMatch(/Θ/);
    expect(text).toMatch(/Ω/);
    expect(text).not.toMatch(/exactly n log n/i);
  });

  it("states all three master theorem cases", () => {
    const notation = bySlug("master-theorem").notation;
    expect(notation.match(/Case \d/g)?.length).toBe(3);
  });

  it("says a product of probabilities needs independent events", () => {
    expect(bySlug("independent-events").notation).toMatch(/independent/);
  });

  it("gives induction a base case and an inductive step", () => {
    const text = JSON.stringify(bySlug("induction"));
    expect(text).toMatch(/base case/i);
    expect(text).toMatch(/inductive step/i);
  });

  it("finds a concept by slug and falls back to the first", () => {
    expect(findConcept("master-theorem").slug).toBe("master-theorem");
    expect(findConcept("nope")).toBe(allConcepts[0]);
    expect(findConcept(null)).toBe(allConcepts[0]);
  });
});

describe("conceptView", () => {
  const c = allConcepts[0];

  it("shows the plain title and example by default", () => {
    expect(conceptView(c, false)).toEqual({
      title: c.title,
      exampleHeading: "Example",
      example: c.example,
    });
  });

  it("shows the Monster Hunter title and example when the setting is on", () => {
    expect(conceptView(c, true)).toEqual({
      title: c.monsterHunter.title,
      exampleHeading: "Monster Hunter example",
      example: c.monsterHunter.example,
    });
  });
});

describe("symbols", () => {
  it("gives each symbol its own meaning and example", () => {
    expect(new Set(symbols.map((s) => s.symbol)).size).toBe(symbols.length);
    expect(new Set(symbols.map((s) => s.example)).size).toBe(symbols.length);
    for (const s of symbols) {
      expect(s.name.trim(), s.symbol).not.toBe("");
      expect(s.meaning.trim(), s.symbol).not.toBe("");
    }
  });

  it("links symbols only to concepts that exist", () => {
    const slugs = new Set(allConcepts.map((c) => c.slug));
    for (const s of symbols) if (s.topic) expect(slugs.has(s.topic), s.symbol).toBe(true);
  });

  it("does not call Θ an exact count", () => {
    const theta = symbols.find((s) => s.symbol.startsWith("Θ"))!;
    expect(`${theta.meaning} ${theta.example}`).not.toMatch(/exactly/i);
  });
});

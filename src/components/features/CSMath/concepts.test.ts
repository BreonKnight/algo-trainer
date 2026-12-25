import { describe, expect, it } from "vitest";

import { allConcepts, conceptView } from "@/components/features/CSMath/concepts";

const themed =
  /\b(monsters?|hunters?|hunts?|hunting|rathalos|rathian|nergigante|diablos|teostra|kushala|quests?|carves?|ancient forest)\b/i;

describe("CS Math concepts", () => {
  it.each(allConcepts.map((concept) => [concept.title, concept] as const))(
    "%s has a plain version with no Monster Hunter references",
    (_title, concept) => {
      for (const text of [concept.plain.title, concept.plain.example, concept.plain.notation]) {
        expect(text.trim().length).toBeGreaterThan(0);
        expect(text).not.toMatch(themed);
      }
    }
  );

  it("keeps every CLRS explanation free of Monster Hunter references", () => {
    for (const concept of allConcepts) {
      expect(concept.clrsExplanation, concept.title).not.toMatch(themed);
    }
  });

  it("does not describe a percentage reduction as modular arithmetic", () => {
    for (const concept of allConcepts) {
      expect(concept.monsterHunterExample).not.toMatch(/100 mod 30/);
    }
  });

  it("does not credit Markov chains with the quicksort analysis", () => {
    for (const concept of allConcepts) {
      expect(concept.clrsExplanation).not.toMatch(/Markov[\s\S]*quicksort/i);
    }
  });

  it("states that a product of probabilities needs independent events", () => {
    const product = allConcepts.find(
      (concept) => concept.category === "Probability" && concept.mathematicalNotation.includes("∏")
    )!;
    expect(product.mathematicalNotation).toMatch(/independent/);
    expect(product.plain.notation).toMatch(/independent/);
  });

  it("gives every concept a unique id", () => {
    expect(new Set(allConcepts.map((concept) => concept.id)).size).toBe(allConcepts.length);
  });
});

describe("conceptView", () => {
  const concept = allConcepts[0];

  it("shows the plain version by default", () => {
    expect(conceptView(concept, false)).toEqual({
      title: concept.plain.title,
      exampleHeading: "Example",
      example: concept.plain.example,
      notation: concept.plain.notation,
    });
  });

  it("shows the Monster Hunter version when the setting is on", () => {
    expect(conceptView(concept, true)).toEqual({
      title: concept.title,
      exampleHeading: "Monster Hunter Example",
      example: concept.monsterHunterExample,
      notation: concept.mathematicalNotation,
    });
  });
});

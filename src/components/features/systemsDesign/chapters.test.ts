import { describe, expect, it } from "vitest";

import { BOOK_PARTS, chapters } from "@/components/features/systemsDesign/chapters";

const themed = /\b(monsters?|hunters?|hunts?|guild|palico|felyne|quests?|capcom)\b/i;
const byNumber = (n: number) => chapters.find((c) => c.number === n)!;

describe("Systems Design chapters", () => {
  it("covers all 12 chapters once, in book order", () => {
    expect(chapters.map((c) => c.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(new Set(chapters.map((c) => c.slug)).size).toBe(12);
  });

  it("places every chapter in its part of the book", () => {
    expect(BOOK_PARTS.map((p) => p.chapters)).toEqual([
      [1, 2, 3, 4],
      [5, 6, 7, 8, 9],
      [10, 11, 12],
    ]);
    for (const c of chapters) {
      expect(BOOK_PARTS.some((p) => p.chapters.includes(c.number))).toBe(true);
    }
  });

  it.each(chapters.map((c) => [c.title, c] as const))(
    "%s fills every section with real notes",
    (_title, c) => {
      const plain = [
        c.title,
        c.summary,
        c.interview,
        c.check.question,
        c.check.answer,
        ...c.keyIdeas.map((k) => `${k.term} ${k.detail}`),
        ...c.takeaways,
        ...c.terms,
        ...c.pitfalls,
        ...c.practices,
      ];
      for (const text of plain) {
        expect(text.trim()).not.toBe("");
        expect(text).not.toMatch(themed);
      }
      expect(c.keyIdeas.length).toBeGreaterThan(2);
      expect(c.monsterHunter.title.trim()).not.toBe("");
      expect(c.monsterHunter.summary.trim()).not.toBe("");
    }
  );

  it("keeps each chapter's terms to that chapter", () => {
    expect(byNumber(2).terms).not.toContain("CAP theorem");
    expect(byNumber(2).terms).not.toContain("ACID properties");
    expect(byNumber(6).terms).not.toContain("Partition tolerance");
    expect(byNumber(12).terms).not.toContain("Data mesh");
  });

  it("does not treat linearizability and serializability as the same thing", () => {
    const text = JSON.stringify(byNumber(9));
    expect(text).not.toMatch(/linearizability\/serializability/i);
    expect(byNumber(9).check.answer).toMatch(/serializability/i);
  });
});

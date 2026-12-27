import { createHash } from "node:crypto";

import { describe, expect, it } from "vitest";

import { patterns } from "@/components/features/algorithm-trainer/patterns";
import reviews from "@/components/features/algorithm-trainer/patterns/pattern-reviews.json";
import {
  EXAMPLE_RUNNER,
  python,
  runPython,
} from "@/components/features/algorithm-trainer/patterns/runners";

interface TeachingFields {
  implementation: string;
  pseudocode: string;
  example: string;
  procedures?: Record<string, string>;
}

const all = Object.entries(patterns as Record<string, TeachingFields>);

export const implementationStamp = (code: string) =>
  createHash("sha256").update(code).digest("hex").slice(0, 12);

const procedureHeaders = (pseudocode: string) =>
  [...pseudocode.matchAll(/^(?:Algorithm )?([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*)\(/gm)].map((m) => m[1]);

const defines = (code: string, name: string) =>
  new RegExp(`^\\s*(?:def|class) ${name}\\b`, "m").test(code);

describe("what each trainer page teaches", () => {
  it("has textbook pseudocode with named procedures", () => {
    const missing = all
      .filter(([, p]) => procedureHeaders(p.pseudocode).length === 0)
      .map(([k]) => k);
    expect(missing).toEqual([]);
  });

  it("maps every pseudocode procedure to a function in the answer", () => {
    const problems: string[] = [];
    for (const [key, p] of all) {
      const procedures = p.procedures ?? {};
      for (const header of procedureHeaders(p.pseudocode)) {
        if (!(header in procedures)) problems.push(`${key}: ${header} is not mapped`);
      }
      for (const [header, fn] of Object.entries(procedures)) {
        if (!procedureHeaders(p.pseudocode).includes(header))
          problems.push(`${key}: ${header} is not in the pseudocode`);
        if (!defines(p.implementation, fn))
          problems.push(`${key}: ${header} maps to ${fn}, which the answer does not define`);
      }
    }
    expect(problems).toEqual([]);
  });

  it("was reviewed after its answer last changed", () => {
    const stale = all
      .filter(
        ([key, p]) =>
          (reviews as Record<string, string>)[key] !== implementationStamp(p.implementation)
      )
      .map(([key]) => key);
    expect(
      stale,
      "Review the pseudocode and example of these pages against their new code, then run: npm run patterns:approve -- <name>"
    ).toEqual([]);
  });

  it.skipIf(!python)(
    "states example results that the code really gives",
    () => {
      const entries = all.map(([key, p]) => ({
        key,
        implementation: p.implementation,
        example: p.example,
      }));
      const { stderr, report: raw } = runPython(EXAMPLE_RUNNER, entries);
      expect(stderr).toBe("");
      const report = raw as { fails: string[]; unchecked: string[] };
      expect(report.fails).toEqual([]);
      expect(report.unchecked).toEqual([]);
    },
    150_000
  );
});

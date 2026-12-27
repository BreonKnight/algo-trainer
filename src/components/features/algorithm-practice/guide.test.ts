import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { GUIDE_CATEGORIES, guideEntries } from "@/components/features/algorithm-practice/guide";
import { patternsByCategory } from "@/components/features/algorithm-trainer/data/pattern-categories";
import { problems } from "@/components/features/interview/problems";

const trainerPatterns = new Set<string>(Object.values(patternsByCategory).flat());
const problemIds = new Set(problems.map((p) => p.id));
const entry = (slug: string) => guideEntries.find((e) => e.slug === slug)!;

describe("algorithm guide", () => {
  it("gives every entry a unique slug, grouped in category order", () => {
    expect(new Set(guideEntries.map((e) => e.slug)).size).toBe(guideEntries.length);
    const names = GUIDE_CATEGORIES.map((c) => c.name);
    const order = guideEntries.map((e) => names.indexOf(e.category));
    expect(order.every((i) => i >= 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });

  it.each(guideEntries.map((e) => [e.slug, e] as const))("%s fills every section", (_slug, e) => {
    for (const text of [e.name, e.what, e.why, e.explanation, e.code, e.time, e.space]) {
      expect(text.trim()).not.toBe("");
    }
    expect(e.clues.length).toBeGreaterThan(0);
    expect(e.check.question.trim()).not.toBe("");
    expect(e.check.answer.trim()).not.toBe("");
    expect(e.leetCode.length).toBeGreaterThan(0);
  });

  it("writes every code sample in Python", () => {
    for (const e of guideEntries) {
      expect(e.code, e.slug).not.toMatch(/\bfunction\b|\bconst\b|=>|;\s*$/m);
      expect(e.code, e.slug).toMatch(/\bdef\b|\bclass\b/);
    }
  });

  it("links only to trainer patterns and problems that exist", () => {
    for (const e of guideEntries) {
      expect(e.patterns.length, e.slug).toBeGreaterThan(0);
      for (const p of e.patterns) expect(trainerPatterns.has(p), `${e.slug}: ${p}`).toBe(true);
      for (const id of e.problems) expect(problemIds.has(id), `${e.slug}: ${id}`).toBe(true);
    }
  });

  it("points only at LeetCode problems that exist and are free", () => {
    const missingOrPaid = [
      "huffman-coding",
      "0-1-knapsack",
      "meeting-rooms",
      "graph-valid-tree",
      "number-of-connected-components-in-an-undirected-graph",
      "one-edit-distance",
      "encode-and-decode-strings",
    ];
    for (const e of guideEntries) {
      for (const p of e.leetCode) {
        expect(p.slug, e.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
        expect(missingOrPaid, e.slug).not.toContain(p.slug);
      }
    }
  });

  it("keeps merge sort stable by taking from the left half on ties", () => {
    expect(entry("merge-sort").code).toMatch(/left\[i\] <= right\[j\]/);
  });

  it("shows the O(n log n) LIS it promises", () => {
    const lis = entry("lis");
    expect(lis.code).toMatch(/bisect_left/);
    expect(lis.time).toMatch(/O\(n log n\)/);
  });

  it("charges quicksort's copying version for the lists it builds", () => {
    expect(entry("quicksort").space).toMatch(/O\(n\)/);
  });

  it("marks BFS nodes as visited when they are queued", () => {
    const code = entry("graph-traversals").code;
    const bfs = code.slice(code.indexOf("def bfs"), code.indexOf("def dfs"));
    expect(bfs).toMatch(/visited\.add\(neighbor\)/);
  });
});

const python = ["python3.13", "python3.12", "python3.11", "python3"].find(
  (cmd) => spawnSync(cmd, ["--version"]).status === 0
);

describe("algorithm guide code", () => {
  it.skipIf(!python)(
    "runs and gives correct results for every entry",
    () => {
      const checks = readFileSync(join(__dirname, "guide_checks.py"), "utf8");
      const run = spawnSync(python as string, ["-I", "-c", checks], {
        input: JSON.stringify(Object.fromEntries(guideEntries.map((e) => [e.slug, e.code]))),
        encoding: "utf8",
        timeout: 120_000,
      });
      expect(run.stderr).toBe("");
      const report = JSON.parse(run.stdout) as {
        fails: string[];
        missing: string[];
        stale: string[];
      };
      expect(report.fails).toEqual([]);
      expect(report.missing).toEqual([]);
      expect(report.stale).toEqual([]);
    },
    150_000
  );
});

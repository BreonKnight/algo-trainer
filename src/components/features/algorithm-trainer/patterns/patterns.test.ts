import { describe, expect, it } from "vitest";

import { monsterHunterPatternsByCategory } from "@/components/features/algorithm-trainer/data/monster-hunter/monsterHunterPatternsCombined";
import { patterns } from "@/components/features/algorithm-trainer/patterns";

describe("trainer patterns", () => {
  it("gives every pattern in the trainer a plain description", () => {
    const missing = (Object.values(monsterHunterPatternsByCategory).flat() as string[]).filter(
      (name) => !(patterns as Record<string, { description?: string }>)[name]?.description?.trim()
    );
    expect(missing).toEqual([]);
  });

  it("writes examples and code in Python, with no mangled names", () => {
    const javascript = /console\.log|\b(const|let|var) \w+ =|===|!==|=>|;\s*$/m;
    const problems: string[] = [];
    for (const [key, p] of Object.entries(patterns as Record<string, Record<string, unknown>>)) {
      for (const field of ["example", "pseudocode", "implementation", "description"]) {
        const text = String(p[field] ?? "");
        if (/(Pattern){2,}/.test(text)) problems.push(`${key} ${field}: mangled name`);
        if (field !== "description" && javascript.test(text)) {
          problems.push(`${key} ${field}: ${text.match(javascript)?.[0]}`);
        }
      }
    }
    expect(problems).toEqual([]);
  });

  it("keeps Monster Hunter wording out of the normal pages", () => {
    const themed = Object.entries(patterns as Record<string, Record<string, unknown>>)
      .filter(([, p]) => /monster|hunter/i.test(JSON.stringify(p)))
      .map(([key]) => key);
    expect(themed).toEqual([]);
  });

  it("uses a deque, not list.pop(0) or list.insert(0, ...), in queue code", () => {
    const slow = Object.entries(patterns as Record<string, { implementation?: string }>)
      .filter(([, p]) => /\.pop\(0\)|\.insert\(0,/.test(p.implementation ?? ""))
      .map(([key]) => key);
    expect(slow).toEqual([]);
  });
});

import { spawnSync } from "node:child_process";

import { describe, expect, it } from "vitest";

import { pythonTechniques, splitIntoParts } from "@/data/pythonTechniques";

const CHECK_OUTPUTS = String.raw`
import contextlib, io, json, re, sys

topics = json.load(sys.stdin)
pattern = re.compile(r"^(\s*)print\((.*)\)\s+# (.+)$")
report = {"fails": [], "checks": {}}
for topic in topics:
    lines = []
    for line in topic["code"].split("\n"):
        match = pattern.match(line)
        if match:
            indent, args, expected = match.groups()
            lines.append(f"{indent}__check({expected.strip()!r}, {args})")
        else:
            lines.append(line)
    slug = topic["slug"]
    report["checks"][slug] = 0

    def check(expected, *args, sep=" ", slug=slug):
        report["checks"][slug] += 1
        got = sep.join(str(a) for a in args)
        if got != expected:
            report["fails"].append(f"{slug}: expected {expected!r}, got {got!r}")

    scope = {"__check": check, "__name__": "__main__"}
    try:
        with contextlib.redirect_stdout(io.StringIO()):
            exec(compile("\n".join(lines), slug, "exec"), scope)
    except Exception as e:
        report["fails"].append(f"{slug}: {type(e).__name__}: {e}")
print(json.dumps(report))
`;

const hasPython = spawnSync("python3", ["--version"]).status === 0;

describe("python techniques content", () => {
  it("covers the topics interviews lean on", () => {
    expect(pythonTechniques.map((t) => t.title)).toEqual([
      "Control Flow and Error Handling",
      "Enumerate, Range and Zip",
      "Comprehensions and Generators",
      "Strings",
      "List Slicing",
      "Swapping and Two Pointers",
      "Sorting",
      "Dictionaries",
      "Sets",
      "Stacks and Queues",
      "Collections Module",
      "Heap Queue (heapq)",
      "Binary Search and bisect",
      "Recursion and Memoization",
      "Classes and Objects",
    ]);
  });

  it("gives every topic a unique slug built from its title", () => {
    for (const t of pythonTechniques) {
      expect(t.slug).toBe(
        t.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "")
      );
    }
    expect(new Set(pythonTechniques.map((t) => t.slug)).size).toBe(pythonTechniques.length);
  });

  it("splits every topic into at least four numbered parts in order", () => {
    for (const t of pythonTechniques) {
      const headers = t.code.split("\n").filter((line) => /^# \d+\. /.test(line));
      expect(headers.length, t.title).toBeGreaterThanOrEqual(4);
      headers.forEach((line, i) => expect(line.startsWith(`# ${i + 1}. `), line).toBe(true));
      expect(splitIntoParts(t.code)[0].label, t.title).not.toBe("");
    }
  });

  it("keeps part labels short enough for a button", () => {
    for (const t of pythonTechniques) {
      for (const part of splitIntoParts(t.code)) {
        expect(part.label.length, `${t.title}: ${part.label}`).toBeLessThanOrEqual(24);
      }
    }
  });

  it("keeps code lines short enough to read on a phone", () => {
    for (const t of pythonTechniques) {
      for (const line of t.code.split("\n")) {
        expect(line.length, `${t.title}: ${line}`).toBeLessThanOrEqual(80);
      }
    }
  });

  it.skipIf(!hasPython)("prints what every output comment says", () => {
    const run = spawnSync("python3", ["-c", CHECK_OUTPUTS], {
      input: JSON.stringify(pythonTechniques),
      encoding: "utf8",
    });
    expect(run.stderr).toBe("");
    const report = JSON.parse(run.stdout) as { fails: string[]; checks: Record<string, number> };
    expect(report.fails).toEqual([]);
    for (const t of pythonTechniques) {
      expect(report.checks[t.slug], t.title).toBeGreaterThanOrEqual(4);
    }
  });
});

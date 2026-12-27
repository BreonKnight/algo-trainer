import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";

import { describe, expect, it } from "vitest";

import { patterns } from "@/components/features/algorithm-trainer/patterns";
import reviews from "@/components/features/algorithm-trainer/patterns/pattern-reviews.json";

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

const RUNNER = String.raw`
import ast, contextlib, io, json, re, signal, sys, warnings

warnings.simplefilter("ignore")

def on_alarm(*_):
    raise TimeoutError()

signal.signal(signal.SIGALRM, on_alarm)
STARTS = re.compile(r"^(?:for |import |from |[A-Za-z_][\w.]*\s*(?:=(?!=)|\(|\.|\[))")
RESULT = re.compile(r"^(?P<expr>\S.*?)\s+->\s+(?P<rest>.+)$")
STOP = re.compile(r"\s{2,}|\s\(|,\s(?=[a-z])|;\s")

def literal(rest):
    ends = [len(rest)] + sorted({m.start() for m in STOP.finditer(rest)}, reverse=True)
    for end in ends:
        try:
            return True, ast.literal_eval(rest[:end].strip())
        except Exception:
            continue
    return False, None

def same(a, b):
    if isinstance(a, float) or isinstance(b, float):
        try:
            return abs(a - b) < 1e-6
        except Exception:
            return False
    return a == b

entries = json.load(sys.stdin)
report = {"fails": [], "unchecked": []}
for entry in entries:
    key = entry["key"]
    scope = {"__name__": "__main__"}
    checked = 0
    signal.alarm(10)
    try:
        with contextlib.redirect_stdout(io.StringIO()):
            exec(compile(entry["implementation"], key, "exec"), scope)
            lines = entry["example"].split("\n")
            i = 0
            while i < len(lines):
                line = lines[i]
                m = RESULT.match(line)
                if m:
                    ok, expected = literal(m.group("rest"))
                    try:
                        compile(m.group("expr"), key, "eval")
                    except SyntaxError:
                        ok = False
                    if not ok:
                        report["fails"].append(f"{key}: cannot check the line '{line.strip()}'; indent it if it is not a result")
                    else:
                        actual = eval(m.group("expr"), scope)
                        if not same(actual, expected):
                            report["fails"].append(f"{key}: example says {m.group('expr')} -> {expected!r}, the code gives {actual!r}")
                        checked += 1
                    i += 1
                    continue
                if STARTS.match(line) and "->" not in line:
                    block, end = None, i
                    for j in range(i + 1, min(i + 16, len(lines)) + 1):
                        try:
                            block, end = compile("\n".join(lines[i:j]), key, "exec"), j
                        except SyntaxError:
                            pass
                    if block is not None:
                        exec(block, scope)
                        i = end
                        continue
                i += 1
    except TimeoutError:
        report["fails"].append(f"{key}: the example took longer than 10 seconds")
    except BaseException as e:
        report["fails"].append(f"{key}: running the example raised {type(e).__name__}: {e}")
    finally:
        signal.alarm(0)
    if checked == 0:
        report["unchecked"].append(key)
print(json.dumps(report))
`;

const python = ["python3.13", "python3.12", "python3.11", "python3"].find(
  (cmd) => spawnSync(cmd, ["--version"]).status === 0
);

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
      const run = spawnSync(python as string, ["-I", "-c", RUNNER], {
        input: JSON.stringify(entries),
        encoding: "utf8",
        timeout: 120_000,
      });
      expect(run.stderr).toBe("");
      const report = JSON.parse(run.stdout) as { fails: string[]; unchecked: string[] };
      expect(report.fails).toEqual([]);
      expect(report.unchecked).toEqual([]);
    },
    150_000
  );
});

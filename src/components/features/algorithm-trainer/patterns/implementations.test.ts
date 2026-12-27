import { spawnSync } from "node:child_process";

import { describe, expect, it } from "vitest";

import { patterns } from "@/components/features/algorithm-trainer/patterns";
import CHECKS from "@/components/features/algorithm-trainer/patterns/pattern_checks.py?raw";

const RUNNER = String.raw`
import contextlib, io, json, signal, sys, traceback

class Timeout(Exception):
    pass

def on_alarm(*_):
    raise Timeout()

signal.signal(signal.SIGALRM, on_alarm)
checks_source, entries = json.load(sys.stdin)
checks_scope = {"__name__": "pattern_checks"}
exec(compile(checks_source, "pattern_checks.py", "exec"), checks_scope)
CHECKS = checks_scope["CHECKS"]
report = {"fails": [], "unchecked": [], "stale": sorted(set(CHECKS) - {e["key"] for e in entries})}

def run(label, fn):
    signal.alarm(5)
    try:
        with contextlib.redirect_stdout(io.StringIO()):
            fn()
        return True
    except Timeout:
        report["fails"].append(f"{label}: took longer than 5 seconds")
    except AssertionError as e:
        line = traceback.extract_tb(e.__traceback__)[-1].lineno
        report["fails"].append(f"{label}: check failed at pattern_checks.py:{line} {e}".rstrip())
    except BaseException as e:
        report["fails"].append(f"{label}: {type(e).__name__}: {e}")
    finally:
        signal.alarm(0)
    return False

for entry in entries:
    key = entry["key"]
    scope = {"__name__": "__main__"}
    if not run(f"{key} (running the answer)", lambda: exec(compile(entry["implementation"], key, "exec"), scope)):
        continue
    if key not in CHECKS:
        report["unchecked"].append(key)
        continue
    run(f"{key} (checking the answer)", lambda: CHECKS[key](scope))
print(json.dumps(report))
`;

const python = ["python3.13", "python3.12", "python3.11", "python3"].find(
  (cmd) => spawnSync(cmd, ["--version"]).status === 0
);

const entries = Object.entries(patterns as Record<string, { implementation: string }>).map(
  ([key, p]) => ({ key, implementation: p.implementation })
);

describe("trainer pattern answers", () => {
  it.skipIf(!python)(
    "run and give correct results",
    () => {
      const run = spawnSync(python as string, ["-I", "-c", RUNNER], {
        input: JSON.stringify([CHECKS, entries]),
        encoding: "utf8",
        timeout: 120_000,
      });
      expect(run.stderr).toBe("");
      const report = JSON.parse(run.stdout) as {
        fails: string[];
        unchecked: string[];
        stale: string[];
      };
      expect(report.fails).toEqual([]);
      expect(report.unchecked).toEqual([]);
      expect(report.stale).toEqual([]);
    },
    150_000
  );
});

import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";

export const python = ["python3.13", "python3.12", "python3.11", "python3"].find(
  (cmd) => spawnSync(cmd, ["--version"]).status === 0
);

export const CHECK_RUNNER = String.raw`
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
    missing = [themed for themed in entry.get("aliases", {}).values() if themed not in scope]
    if missing:
        report["fails"].append(f"{key}: the answer does not define {', '.join(missing)}")
        continue
    for real, themed in entry.get("aliases", {}).items():
        scope[real] = scope[themed]
    run(f"{key} (checking the answer)", lambda: CHECKS[key](scope))
print(json.dumps(report))
`;

export const EXAMPLE_RUNNER = String.raw`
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

export const runPython = (runner: string, input: unknown) => {
  const run = spawnSync(python as string, ["-I", "-c", runner], {
    input: JSON.stringify(input),
    encoding: "utf8",
    timeout: 120_000,
  });
  return { stderr: run.stderr, report: JSON.parse(run.stdout || "{}") };
};

export const stamp = (code: string) => createHash("sha256").update(code).digest("hex").slice(0, 12);

export const themedStamp = (realCode: string, themedCode: string) =>
  stamp(`${realCode}\n${themedCode}`);

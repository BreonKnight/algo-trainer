import type { RunOutcome } from "@/components/features/interview/grader/types";

export const buildPythonHarness = (
  code: string,
  functionName: string,
  tests: { args: unknown[] }[]
) => `
import io as __io, json as __json, time as __time, contextlib as __ctx

def __algo_run(__source, __name, __cases):
    __out = __io.StringIO()
    __result = {"cases": [], "logs": []}
    __scope = {"__name__": "solution"}
    with __ctx.redirect_stdout(__out):
        try:
            exec(compile(__source, "solution.py", "exec"), __scope)
        except BaseException as __e:
            __result["error"] = f"{type(__e).__name__}: {__e}"
        __fn = __scope.get(__name)
        if "error" not in __result and not callable(__fn):
            __result["error"] = f"Define a function named {__name}."
        if "error" not in __result:
            for __args in __json.loads(__cases):
                __start = __time.perf_counter()
                try:
                    __value = __json.loads(__json.dumps(__fn(*__args)))
                    __result["cases"].append({"status": "ok", "value": __value, "ms": (__time.perf_counter() - __start) * 1000})
                except Exception as __e:
                    __result["cases"].append({"status": "error", "error": f"{type(__e).__name__}: {__e}", "ms": (__time.perf_counter() - __start) * 1000})
    __result["logs"] = [__line for __line in __out.getvalue().split("\\n") if __line]
    return __json.dumps(__result)

__algo_result = __algo_run(${JSON.stringify(code)}, ${JSON.stringify(functionName)}, ${JSON.stringify(
  JSON.stringify(tests.map((test) => test.args))
)})
`;

export const parsePythonRun = (json: string): RunOutcome => {
  const parsed = JSON.parse(json) as RunOutcome;
  return {
    cases: parsed.cases,
    logs: parsed.logs,
    ...(parsed.error ? { error: parsed.error } : {}),
  };
};

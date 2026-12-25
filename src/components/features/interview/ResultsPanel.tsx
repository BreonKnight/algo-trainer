import { CheckCircle2, XCircle } from "lucide-react";

import { formatArgs, formatValue } from "@/components/features/interview/format";
import type { GradedRun } from "@/components/features/interview/grade";

interface ResultsPanelProps {
  run: GradedRun;
  parameterNames: string[];
}

export const ResultsPanel = ({ run, parameterNames }: ResultsPanelProps) => {
  const passed = run.cases.filter((c) => c.passed).length;

  return (
    <section
      aria-label="Results"
      className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card-bg)] p-4"
    >
      {run.error ? (
        <pre className="whitespace-pre-wrap text-sm text-[var(--error)]">{run.error}</pre>
      ) : (
        <>
          <p className="mb-3 text-sm font-semibold text-[var(--text-main)]">
            {passed} of {run.cases.length} {run.kind === "examples" ? "examples" : "tests"} passed
          </p>
          <ul className="space-y-2">
            {run.cases.map((result) => (
              <li
                key={result.index}
                className="rounded-md border border-[var(--border)] p-3 text-sm"
              >
                <div className="mb-1 flex items-center gap-2 font-medium text-[var(--text-main)]">
                  {result.passed ? (
                    <CheckCircle2 className="h-4 w-4 text-green-500" aria-label="Passed" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-500" aria-label="Failed" />
                  )}
                  {`Test ${result.index + 1}`}
                  {result.hidden && (
                    <span className="text-xs text-[var(--text-secondary)]">hidden</span>
                  )}
                  <span className="ml-auto text-xs text-[var(--text-secondary)]">
                    {result.ms.toFixed(1)} ms
                  </span>
                </div>
                {!result.passed && (
                  <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 font-mono text-xs text-[var(--text-secondary)]">
                    <dt>Input</dt>
                    <dd className="whitespace-pre-wrap">
                      {formatArgs(result.args, parameterNames)}
                    </dd>
                    <dt>Expected</dt>
                    <dd>{formatValue(result.expected)}</dd>
                    <dt>{result.error ? "Error" : "Got"}</dt>
                    <dd className={result.error ? "text-[var(--error)]" : undefined}>
                      {result.error ?? formatValue(result.actual)}
                    </dd>
                  </dl>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
      {run.logs.length > 0 && (
        <details className="mt-3 text-sm">
          <summary className="cursor-pointer text-[var(--text-secondary)]">
            Output ({run.logs.length} lines)
          </summary>
          <pre className="mt-2 max-h-48 overflow-auto whitespace-pre-wrap font-mono text-xs text-[var(--text-main)]">
            {run.logs.join("\n")}
          </pre>
        </details>
      )}
    </section>
  );
};

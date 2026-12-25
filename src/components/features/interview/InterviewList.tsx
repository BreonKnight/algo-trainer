import { CheckCircle2, Circle, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { formatClock } from "@/components/features/interview/format";
import { loadAttempts, summarize } from "@/components/features/interview/history/attempts";
import { problems } from "@/components/features/interview/problems";
import { cn } from "@/lib/utils";

type Filter = "all" | "review" | "new";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "review", label: "Needs review" },
  { value: "new", label: "Not tried" },
];

const difficultyColor = {
  easy: "text-green-500",
  medium: "text-yellow-500",
  hard: "text-red-500",
} as const;

const InterviewList = () => {
  const [filter, setFilter] = useState<Filter>("all");
  const summary = useMemo(
    () => summarize(loadAttempts(), Object.fromEntries(problems.map((p) => [p.id, p.minutes]))),
    []
  );

  const solved = [...summary.values()].filter((s) => s.status === "solved").length;
  const review = [...summary.values()].filter((s) => s.needsReview).length;
  const visible = problems.filter((problem) => {
    const entry = summary.get(problem.id);
    if (filter === "review") return entry?.needsReview;
    if (filter === "new") return !entry;
    return true;
  });

  return (
    <div className="mx-auto max-w-4xl px-4 pb-12 text-left text-[var(--text-main)]">
      <header className="mb-6">
        <h1 className="text-3xl font-semibold">Interview practice</h1>
        <p className="mt-2 text-[var(--text-secondary)]">
          Timed problems graded against hidden tests, in TypeScript or Python. Your code runs in
          your browser.
        </p>
        <p className="mt-3 text-sm">
          <span className="font-semibold">{solved}</span> of {problems.length} solved ·{" "}
          <span className="font-semibold">{review}</span> to review
        </p>
      </header>

      <div role="tablist" aria-label="Filter problems" className="mb-4 flex gap-2">
        {FILTERS.map((option) => (
          <button
            key={option.value}
            role="tab"
            aria-selected={filter === option.value}
            onClick={() => setFilter(option.value)}
            className={cn(
              "rounded-full border px-3 py-1 text-sm",
              filter === option.value
                ? "border-[var(--accent)] text-[var(--accent)]"
                : "border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
            )}
          >
            {option.label}
          </button>
        ))}
      </div>

      <ul className="divide-y divide-[var(--border)] rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card-bg)]">
        {visible.map((problem) => {
          const entry = summary.get(problem.id);
          return (
            <li key={problem.id}>
              <Link
                to={`/interview/${problem.id}`}
                className="flex items-center gap-4 px-4 py-3 hover:bg-[var(--bg-secondary)]"
              >
                {entry?.status === "solved" && !entry.needsReview ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-green-500" aria-label="Solved" />
                ) : entry?.needsReview ? (
                  <RotateCcw
                    className="h-5 w-5 shrink-0 text-yellow-500"
                    aria-label="Needs review"
                  />
                ) : (
                  <Circle
                    className="h-5 w-5 shrink-0 text-[var(--text-secondary)]"
                    aria-label="Not tried"
                  />
                )}
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{problem.title}</span>
                  <span className="block text-xs text-[var(--text-secondary)]">
                    {problem.pattern}
                  </span>
                </span>
                <span
                  className={cn("w-16 text-sm capitalize", difficultyColor[problem.difficulty])}
                >
                  {problem.difficulty}
                </span>
                <span className="w-24 text-right font-mono text-sm text-[var(--text-secondary)]">
                  {entry?.bestSeconds !== undefined
                    ? `best ${formatClock(entry.bestSeconds)}`
                    : `${problem.minutes} min`}
                </span>
              </Link>
            </li>
          );
        })}
        {visible.length === 0 && (
          <li className="px-4 py-6 text-center text-sm text-[var(--text-secondary)]">
            Nothing here yet.
          </li>
        )}
      </ul>
    </div>
  );
};

export default InterviewList;

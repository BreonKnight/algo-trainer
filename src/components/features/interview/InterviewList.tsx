import { CheckCircle2, Circle, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { formatClock } from "@/components/features/interview/format";
import { loadAttempts, summarize } from "@/components/features/interview/history/attempts";
import { problems } from "@/components/features/interview/problems";
import { Background } from "@/components/ui/background";
import { cn } from "@/lib/utils";

type Filter = "all" | "review" | "new";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "review", label: "Needs review" },
  { value: "new", label: "Not tried" },
];

const difficultyColor = {
  easy: "text-success",
  medium: "text-yellow-500",
  hard: "text-destructive",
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
    <Background>
      <div className="mx-auto w-full max-w-6xl px-4 pb-12 pt-2 text-left text-foreground sm:px-6">
        <header className="mb-6">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Interview Practice
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Timed problems graded against hidden tests, in TypeScript or Python. Your code runs in
            your browser.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{solved}</span> of {problems.length}{" "}
            solved · <span className="font-semibold text-foreground">{review}</span> to review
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
                "rounded-full border px-3 py-1 text-sm transition-colors",
                filter === option.value
                  ? "border-primary bg-primary/15 text-foreground"
                  : "border-border text-muted-foreground hover:text-foreground"
              )}
            >
              {option.label}
            </button>
          ))}
        </div>

        <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-card">
          {visible.map((problem) => {
            const entry = summary.get(problem.id);
            return (
              <li key={problem.id}>
                <Link
                  to={`/interview/${problem.id}`}
                  className="flex items-center gap-4 px-4 py-3 transition-colors hover:bg-primary/10"
                >
                  {entry?.status === "solved" && !entry.needsReview ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-success" aria-label="Solved" />
                  ) : entry?.needsReview ? (
                    <RotateCcw
                      className="h-5 w-5 shrink-0 text-yellow-500"
                      aria-label="Needs review"
                    />
                  ) : (
                    <Circle
                      className="h-5 w-5 shrink-0 text-muted-foreground"
                      aria-label="Not tried"
                    />
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">{problem.title}</span>
                    <span className="block text-xs text-muted-foreground">{problem.pattern}</span>
                  </span>
                  <span
                    className={cn("w-16 text-sm capitalize", difficultyColor[problem.difficulty])}
                  >
                    {problem.difficulty}
                  </span>
                  <span className="w-24 text-right font-mono text-sm text-muted-foreground">
                    {entry?.bestSeconds !== undefined
                      ? `best ${formatClock(entry.bestSeconds)}`
                      : `${problem.minutes} min`}
                  </span>
                </Link>
              </li>
            );
          })}
          {visible.length === 0 && (
            <li className="px-4 py-6 text-center text-sm text-muted-foreground">
              Nothing here yet.
            </li>
          )}
        </ul>
      </div>
    </Background>
  );
};

export default InterviewList;

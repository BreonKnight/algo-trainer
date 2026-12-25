import Editor, { type OnMount } from "@monaco-editor/react";
import { ArrowLeft, ArrowRight, Lightbulb, Play, RotateCcw, Send, Timer } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

import { patterns } from "@/components/features/algorithm-trainer/patterns";
import {
  formatArgs,
  formatClock,
  formatValue,
  parameterNames,
} from "@/components/features/interview/format";
import { type GradedRun, grade } from "@/components/features/interview/grade";
import type { Language } from "@/components/features/interview/grader/types";
import { useGrader } from "@/components/features/interview/grader/useGrader";
import { recordAttempt } from "@/components/features/interview/history/attempts";
import { type Problem, findProblem, problems } from "@/components/features/interview/problems";
import { ResultsPanel } from "@/components/features/interview/ResultsPanel";
import {
  clearDraft,
  loadDraft,
  loadLanguage,
  saveDraft,
  saveLanguage,
} from "@/components/features/interview/storage";
import { useTheme } from "@/components/theme/use-theme";
import { Button } from "@/components/ui/button";
import { studyLinks } from "@/lib/study-links";
import { cn } from "@/lib/utils";

const LANGUAGES: { value: Language; label: string }[] = [
  { value: "typescript", label: "TypeScript" },
  { value: "python", label: "Python" },
];

const difficultyColor = {
  easy: "text-green-500",
  medium: "text-yellow-500",
  hard: "text-red-500",
} as const;

const ProblemView = () => {
  const { problemId = "" } = useParams();
  const problem = findProblem(problemId);

  if (!problem) {
    return (
      <div className="p-8 text-center text-[var(--text-main)]">
        <p className="mb-4">That problem does not exist.</p>
        <Link to="/interview" className="underline">
          Back to all problems
        </Link>
      </div>
    );
  }

  return <Workspace key={problem.id} problem={problem} />;
};

const Workspace = ({ problem }: { problem: Problem }) => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { run, warmUp } = useGrader();
  const [language, setLanguage] = useState<Language>(loadLanguage);
  const [code, setCode] = useState(
    () => loadDraft(problem.id, language) ?? problem.starter[language]
  );
  const [startedAt] = useState(() => Date.now());
  const [now, setNow] = useState(() => Date.now());
  const [solvedSeconds, setSolvedSeconds] = useState<number | null>(null);
  const [result, setResult] = useState<GradedRun | null>(null);
  const [running, setRunning] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const runExamplesRef = useRef<(() => void) | null>(null);

  const elapsed = solvedSeconds ?? (now - startedAt) / 1000;
  const remaining = problem.minutes * 60 - elapsed;
  const names = useMemo(() => parameterNames(problem.starter[language]), [problem, language]);
  const pattern = patterns[problem.pattern as keyof typeof patterns];
  const examples = problem.tests.filter((test) => !test.hidden);
  const nextProblem = problems[(problems.indexOf(problem) + 1) % problems.length];

  useEffect(() => {
    if (solvedSeconds !== null) return;
    const tick = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(tick);
  }, [solvedSeconds]);

  useEffect(() => {
    if (language === "python") warmUp();
  }, [language, warmUp]);

  const changeLanguage = (next: Language) => {
    saveDraft(problem.id, language, code);
    saveLanguage(next);
    setLanguage(next);
    setCode(loadDraft(problem.id, next) ?? problem.starter[next]);
    setResult(null);
  };

  const updateCode = (value: string | undefined) => {
    setCode(value ?? "");
    saveDraft(problem.id, language, value ?? "");
  };

  const execute = useCallback(
    async (kind: GradedRun["kind"]) => {
      const tests =
        kind === "examples" ? problem.tests.filter((test) => !test.hidden) : problem.tests;
      setRunning(true);
      const outcome = await run(language, code, problem.functionName[language], tests);
      const graded = grade(kind, tests, problem.comparison ?? "exact", outcome);
      setResult(graded);
      setRunning(false);
      return graded;
    },
    [code, language, problem, run]
  );

  runExamplesRef.current = () => void execute("examples");

  const submit = async () => {
    const graded = await execute("submit");
    const seconds = Math.round((Date.now() - startedAt) / 1000);
    setSubmitted(true);
    recordAttempt({
      problemId: problem.id,
      language,
      finishedAt: Date.now(),
      seconds,
      passed: graded.allPassed,
      usedHint: showHint || showSolution,
    });
    if (graded.allPassed) {
      setSolvedSeconds(seconds);
      toast.success(`Solved in ${formatClock(seconds)}`);
    }
  };

  const reset = () => {
    clearDraft(problem.id, language);
    setCode(problem.starter[language]);
    setResult(null);
  };

  const onMount: OnMount = (editor, monaco) => {
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () =>
      runExamplesRef.current?.()
    );
  };

  const canSeeSolution = submitted || remaining < 0;

  return (
    <div className="grid gap-4 px-4 pb-8 text-left lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <article
        data-label={`PROBLEM ${String(problems.indexOf(problem) + 1).padStart(2, "0")} / ${problems.length}`}
        className="space-y-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card-bg)] p-5 text-[var(--text-main)]"
      >
        <Link
          to="/interview"
          className="inline-flex items-center gap-1 text-sm text-[var(--text-secondary)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> All problems
        </Link>

        <header className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold">{problem.title}</h1>
            <p className="mt-1 text-sm">
              <span className={cn("font-medium capitalize", difficultyColor[problem.difficulty])}>
                {problem.difficulty}
              </span>
              <span className="text-[var(--text-secondary)]"> · {problem.minutes} minutes</span>
            </p>
          </div>
          <div
            role="timer"
            aria-label="Time remaining"
            className={cn(
              "flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-lg tabular-nums",
              solvedSeconds !== null
                ? "border-green-500 text-green-500"
                : remaining < 0
                  ? "border-red-500 text-red-500"
                  : "border-[var(--border)]"
            )}
          >
            <Timer className="h-4 w-4" />
            {solvedSeconds !== null ? formatClock(solvedSeconds) : formatClock(remaining)}
          </div>
        </header>

        {problem.prompt.split("\n\n").map((paragraph) => (
          <p key={paragraph} className="leading-relaxed">
            {paragraph}
          </p>
        ))}

        <section>
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
            Examples
          </h2>
          <div className="space-y-2">
            {examples.map((test, index) => (
              <pre
                key={index}
                className="whitespace-pre-wrap rounded-md bg-[var(--bg-secondary)] p-3 font-mono text-xs"
              >
                {formatArgs(test.args, names)}
                {"\n"}returns {formatValue(test.expected)}
              </pre>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
            Constraints
          </h2>
          <ul className="list-disc space-y-1 pl-5 text-sm">
            {problem.constraints.map((constraint) => (
              <li key={constraint}>{constraint}</li>
            ))}
            {problem.comparison && problem.comparison !== "exact" && (
              <li>Any order is accepted.</li>
            )}
          </ul>
        </section>

        <section className="space-y-2">
          {showHint ? (
            <div className="rounded-md border border-[var(--border)] p-3 text-sm">
              <p className="mb-1 font-semibold">Pattern: {problem.pattern}</p>
              {pattern && <p className="text-[var(--text-secondary)]">{pattern.description}</p>}
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                {studyLinks(problem.pattern).map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[var(--accent)] underline-offset-2 hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <Button variant="outline" size="sm" onClick={() => setShowHint(true)}>
              <Lightbulb className="mr-2 h-4 w-4" /> Show hint
            </Button>
          )}
          {canSeeSolution &&
            (showSolution ? (
              <pre className="overflow-auto rounded-md bg-[var(--bg-secondary)] p-3 font-mono text-xs">
                {problem.solution[language]}
              </pre>
            ) : (
              <Button
                variant="outline"
                size="sm"
                className="ml-2"
                onClick={() => setShowSolution(true)}
              >
                Show a solution
              </Button>
            ))}
        </section>
      </article>

      <div className="flex min-w-0 flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="radiogroup"
            aria-label="Language"
            className="flex rounded-md border border-[var(--border)] p-0.5"
          >
            {LANGUAGES.map((option) => (
              <button
                key={option.value}
                role="radio"
                aria-checked={language === option.value}
                onClick={() => changeLanguage(option.value)}
                className={cn(
                  "rounded px-3 py-1 text-sm",
                  language === option.value
                    ? "bg-[var(--accent)] text-[var(--bg-main)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
          <div className="ml-auto flex gap-2">
            <Button variant="ghost" size="sm" onClick={reset}>
              <RotateCcw className="mr-2 h-4 w-4" /> Reset
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => void execute("examples")}
              disabled={running}
              aria-keyshortcuts="Control+Enter Meta+Enter"
            >
              <Play className="mr-2 h-4 w-4" /> Run examples
            </Button>
            <Button size="sm" onClick={() => void submit()} disabled={running}>
              <Send className="mr-2 h-4 w-4" /> Submit
            </Button>
          </div>
        </div>

        <div className="overflow-hidden rounded-[var(--radius)] border border-[var(--border)]">
          <Editor
            height="460px"
            language={language}
            value={code}
            onChange={updateCode}
            onMount={onMount}
            theme={theme === "light" || theme === "solarized" ? "light" : "vs-dark"}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              scrollBeyondLastLine: false,
              tabSize: language === "python" ? 4 : 2,
            }}
          />
        </div>

        {running && (
          <p className="text-sm text-[var(--text-secondary)]">
            {language === "python"
              ? "Running (Python takes a few seconds to load the first time)..."
              : "Running..."}
          </p>
        )}

        {result && !running && <ResultsPanel run={result} parameterNames={names} />}

        {solvedSeconds !== null && (
          <Button className="self-end" onClick={() => navigate(`/interview/${nextProblem.id}`)}>
            Next problem <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
};

export default ProblemView;

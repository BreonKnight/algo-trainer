import { BookOpen, CalendarClock, Download, Route, Upload } from "lucide-react";
import { useId, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { tutorialCategories } from "@/components/features/tutorials/catalog";
import { Progress } from "@/components/ui/progress";
import { exportProgress, importProgress, parseProgressFile } from "@/lib/progress-file";
import { type QuizResult, type StudyState, type StudyStep, dueItems } from "@/lib/study-plan";
import { studyCatalog } from "@/lib/study-state";

const STEP_NAME: Record<StudyStep["kind"], string> = {
  review: "Review",
  quiz: "Take the quiz",
  trainer: "Practice in the trainer",
  practice: "Solve",
  learn: "Learn",
};

const rowLink =
  "flex items-center justify-between gap-3 rounded-md border border-border px-3 py-2 text-sm text-foreground transition-colors hover:border-primary/60 hover:bg-primary/10";

export function Panel({
  title,
  description,
  icon: Icon,
  children,
}: {
  title: string;
  description: string;
  icon: typeof Route;
  children: React.ReactNode;
}) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="h-full">
      <div className="h-full rounded-lg border border-border bg-card p-5">
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
          <h2 id={id} className="text-base font-semibold text-foreground">
            {title}
          </h2>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        <div className="mt-4">{children}</div>
      </div>
    </section>
  );
}

export function UpNext({ steps }: { steps: StudyStep[] }) {
  return (
    <Panel
      title="Up next"
      description="Learn a topic, check it with the quiz, then solve a problem that uses it."
      icon={Route}
    >
      {steps.length ? (
        <ul className="space-y-2">
          {steps.map((step) => (
            <li key={`${step.kind}-${step.key}`}>
              <Link to={step.to} className={rowLink}>
                <span className="font-medium">{step.label}</span>
                <span className="text-xs text-muted-foreground">{STEP_NAME[step.kind]}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">
          Every tutorial, quiz and linked problem is finished.
        </p>
      )}
    </Panel>
  );
}

const lastTime = (result: QuizResult) =>
  result.total === 1
    ? result.correct
      ? "right last time"
      : "missed last time"
    : `${result.correct} of ${result.total} last time`;

export function DueForReview({ state, now }: { state: StudyState; now: number }) {
  const due = dueItems(state, studyCatalog, now);
  return (
    <Panel
      title="Due for review"
      description="Quizzes, checks and missed problems come back after 1 day, then 3, 7, 14 and 30 while you keep getting them right."
      icon={CalendarClock}
    >
      {due.length ? (
        <ul className="space-y-2">
          {due.map((item) => (
            <li key={item.key}>
              <Link to={item.to} className={rowLink}>
                <span className="font-medium">{item.label}</span>
                <span className="text-right text-xs text-muted-foreground">
                  {item.source} · {lastTime(item.result)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">
          Nothing is due. Quizzes, checks and missed problems show up here when it is time to review
          them.
        </p>
      )}
    </Panel>
  );
}

export function TutorialsByCategory({ state }: { state: StudyState }) {
  return (
    <Panel
      title="Tutorials"
      description="How far you are through each group of tutorials."
      icon={BookOpen}
    >
      <ul className="space-y-3">
        {tutorialCategories.map((category) => {
          const ids = category.tutorials.map((t) => t.id);
          const done = ids.filter((id) => state.done.has(id)).length;
          const quizzed = ids.filter((id) => state.quiz[id]).length;
          return (
            <li key={category.key} aria-label={category.name} className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <span className="font-medium text-foreground">{category.name}</span>
                <span className="text-xs text-muted-foreground">
                  {done} of {ids.length} done · {quizzed} quizzed
                </span>
              </div>
              <Progress value={Math.round((done / ids.length) * 100)} className="h-1.5" />
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}

const button =
  "inline-flex items-center gap-2 rounded-md border border-border px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function ProgressFileCard({ onImported }: { onImported: () => void }) {
  const inputId = useId();
  const input = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<Record<string, string> | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const download = () => {
    const file = exportProgress();
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(file, null, 2)], { type: "application/json" })
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = `algo-trainer-progress-${file.exportedAt.slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setMessage("Progress saved to a file.");
  };

  const choose = async (file: File | undefined) => {
    setError("");
    setMessage("");
    setPending(null);
    if (!file) return;
    try {
      setPending(parseProgressFile(await file.text()));
    } catch (e) {
      setError((e as Error).message);
    }
    if (input.current) input.current.value = "";
  };

  return (
    <Panel
      title="Your data"
      description="Progress is saved in this browser only. Export it to keep a copy or move it to another computer."
      icon={Download}
    >
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={button} onClick={download}>
          <Download className="h-4 w-4" aria-hidden="true" />
          Export progress
        </button>
        <label htmlFor={inputId} className={`${button} cursor-pointer`}>
          <Upload className="h-4 w-4" aria-hidden="true" />
          Import progress
        </label>
        <input
          id={inputId}
          ref={input}
          type="file"
          accept="application/json,.json"
          className="sr-only"
          onChange={(e) => choose(e.target.files?.[0])}
        />
      </div>
      {pending && (
        <div className="mt-4 rounded-md border border-destructive/60 p-3 text-sm text-foreground">
          <p>
            This replaces the progress saved in this browser with the file you chose. Export first
            if you want to keep what is here.
          </p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              className={`${button} border-destructive`}
              onClick={() => {
                importProgress(pending);
                setPending(null);
                setMessage("Progress loaded from the file.");
                onImported();
              }}
            >
              Replace my progress
            </button>
            <button type="button" className={button} onClick={() => setPending(null)}>
              Cancel
            </button>
          </div>
        </div>
      )}
      {error && (
        <p role="alert" className="mt-3 text-sm text-destructive">
          {error}
        </p>
      )}
      <p role="status" className="mt-3 text-sm text-muted-foreground">
        {message}
      </p>
    </Panel>
  );
}

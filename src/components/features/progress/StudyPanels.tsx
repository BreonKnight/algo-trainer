import { CalendarClock, Download, Route, Upload } from "lucide-react";
import { useId, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemedCard } from "@/components/ui/themed-card";
import { exportProgress, importProgress, parseProgressFile } from "@/lib/progress-file";
import { type StudyStep, dueReviews } from "@/lib/study-plan";
import type { StudyState } from "@/lib/study-plan";
import { studyCatalog } from "@/lib/study-state";

const STEP_NAME: Record<StudyStep["kind"], string> = {
  review: "Review",
  quiz: "Take the quiz",
  practice: "Solve",
  learn: "Learn",
};

const rowLink =
  "flex items-center justify-between gap-3 rounded-md border border-border px-3 py-2 text-sm text-foreground transition-colors hover:border-primary/60 hover:bg-primary/10";

function Panel({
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
    <section aria-labelledby={id}>
      <ThemedCard className="h-full">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
            <CardTitle id={id} className="text-lg">
              {title}
            </CardTitle>
          </div>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>{children}</CardContent>
      </ThemedCard>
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
            <li key={`${step.kind}-${step.tutorialId}`}>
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

export function DueForReview({ state, now }: { state: StudyState; now: number }) {
  const titles = new Map(studyCatalog.tutorials.map((t) => [t.id, t.title]));
  const due = dueReviews(state.quiz, now).filter(({ tutorialId }) => titles.has(tutorialId));
  return (
    <Panel
      title="Due for review"
      description="Quizzes come back after 1 day, then 3, 7, 14 and 30 while you keep getting them right."
      icon={CalendarClock}
    >
      {due.length ? (
        <ul className="space-y-2">
          {due.map(({ tutorialId, result }) => (
            <li key={tutorialId}>
              <Link to={`/tutorials/${tutorialId}#quiz`} className={rowLink}>
                <span className="font-medium">{titles.get(tutorialId)}</span>
                <span className="text-xs text-muted-foreground">
                  {result.correct} of {result.total} last time
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">
          Nothing is due. Take a tutorial quiz and it will show up here when it is time to review.
        </p>
      )}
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

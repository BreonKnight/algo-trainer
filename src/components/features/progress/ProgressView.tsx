import { BarChart3 } from "lucide-react";
import { memo, useState } from "react";
import { Link } from "react-router-dom";

import { formatClock } from "@/components/features/interview/format";
import { loadAttempts } from "@/components/features/interview/history/attempts";
import { problems } from "@/components/features/interview/problems";
import { progressStats } from "@/components/features/progress/stats";
import {
  DueForReview,
  Panel,
  ProgressFileCard,
  TutorialsByCategory,
  UpNext,
} from "@/components/features/progress/StudyPanels";
import { THEMES, type Theme } from "@/components/theme/theme-constants";
import { useTheme } from "@/components/theme/use-theme";
import { Background } from "@/components/ui/background";
import { Progress } from "@/components/ui/progress";
import { nextSteps } from "@/lib/study-plan";
import { loadActivityDays, loadStudyState, studyCatalog } from "@/lib/study-state";

function Stat({ label, value, note }: { label: string; value: number; note: string }) {
  return (
    <div role="group" aria-label={label} className="bg-card p-4">
      <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
      <dd className="mt-1 text-2xl font-semibold text-foreground">{value}</dd>
      <dd className="mt-0.5 text-xs text-muted-foreground">{note}</dd>
    </div>
  );
}

function Bar({ label, value, total }: { label: string; value: number; total: number }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-medium text-foreground">{label}</span>
        <span className="text-xs text-muted-foreground">
          {value} of {total}
        </span>
      </div>
      <Progress value={Math.round((value / total) * 100)} className="h-1.5" />
    </div>
  );
}

function loadProgress() {
  const now = Date.now();
  const study = loadStudyState();
  return {
    stats: progressStats(loadAttempts(), problems, now, [...loadActivityDays()]),
    now,
    study,
    steps: nextSteps(study, studyCatalog, now),
  };
}

const ProgressView = memo(function ProgressView() {
  const { setTheme } = useTheme();
  const [{ stats, now, study, steps }, setData] = useState(loadProgress);

  const reload = () => {
    const saved = localStorage.getItem("theme");
    if (saved && (THEMES as readonly string[]).includes(saved)) setTheme(saved as Theme);
    setData(loadProgress());
  };

  return (
    <Background>
      <div className="mx-auto w-full max-w-6xl px-4 pb-12 pt-2 sm:px-6">
        <header className="mb-6">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">Progress</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            What to do next, what is due for review, and how far you are.
          </p>
        </header>

        <dl className="mb-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-4">
          <Stat label="Solved" value={stats.solved} note={`of ${stats.total} interview problems`} />
          <Stat label="Tried" value={stats.tried} note="submitted at least once" />
          <Stat label="Needs review" value={stats.needsReview} note="failed, slow or used a hint" />
          <Stat
            label="Study streak"
            value={stats.streak}
            note={`${stats.streak === 1 ? "day" : "days"} in a row of study`}
          />
        </dl>

        <div className="grid gap-6 md:grid-cols-2">
          <UpNext steps={steps} />
          <DueForReview state={study} now={now} />
          <Panel
            title="Interview Practice"
            description="How far you are through the timed problems."
            icon={BarChart3}
          >
            <div className="space-y-4">
              <Bar label="Solved" value={stats.solved} total={stats.total} />
              <Bar label="Tried" value={stats.tried} total={stats.total} />
            </div>
            <h3 className="mt-5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Recent attempts
            </h3>
            {stats.recent.length ? (
              <ul className="mt-2 space-y-2">
                {stats.recent.map((attempt) => (
                  <li
                    key={attempt.finishedAt}
                    className="flex items-center justify-between gap-3 text-sm"
                  >
                    <span className="font-medium text-foreground">{attempt.title}</span>
                    <span className={attempt.passed ? "text-success" : "text-muted-foreground"}>
                      {attempt.passed ? "Solved" : "Not yet"} in {formatClock(attempt.seconds)}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">
                Submit a problem in{" "}
                <Link
                  to="/interview"
                  className="text-foreground underline decoration-primary/50 underline-offset-2 hover:decoration-primary"
                >
                  Interview Practice
                </Link>{" "}
                to see it here.
              </p>
            )}
          </Panel>
          <TutorialsByCategory state={study} />
        </div>

        <div className="mt-6">
          <ProgressFileCard onImported={reload} />
        </div>
      </div>
    </Background>
  );
});

export default ProgressView;

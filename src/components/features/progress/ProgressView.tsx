import { motion } from "framer-motion";
import { BarChart3, TrendingUp } from "lucide-react";
import { memo, useState } from "react";
import { Link } from "react-router-dom";

import { formatClock } from "@/components/features/interview/format";
import { loadAttempts } from "@/components/features/interview/history/attempts";
import { problems } from "@/components/features/interview/problems";
import { progressStats } from "@/components/features/progress/stats";
import { DueForReview, ProgressFileCard, UpNext } from "@/components/features/progress/StudyPanels";
import { THEMES } from "@/components/theme/theme-constants";
import { useTheme } from "@/components/theme/use-theme";
import { AnimatedHeader } from "@/components/ui/AnimatedHeader";
import { Background } from "@/components/ui/background";
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ThemedCard } from "@/components/ui/themed-card";
import { nextSteps } from "@/lib/study-plan";
import { loadStudyState, studyCatalog } from "@/lib/study-state";
import { cn } from "@/lib/utils";

const statCard = (theme: string) =>
  cn(theme !== "snes" ? "hover:scale-105 border-accent/10 hover:border-accent/20" : "");

function loadProgress() {
  const now = Date.now();
  const study = loadStudyState();
  return {
    stats: progressStats(loadAttempts(), problems, now),
    now,
    study,
    steps: nextSteps(study, studyCatalog, now),
  };
}

const ProgressView = memo(function ProgressView() {
  const { theme, setTheme } = useTheme();
  const [{ stats, now, study, steps }, setData] = useState(loadProgress);

  const reload = () => {
    const saved = localStorage.getItem("theme");
    if (saved && (THEMES as readonly string[]).includes(saved)) setTheme(saved as typeof theme);
    setData(loadProgress());
  };

  const solvedPercent = Math.round((stats.solved / stats.total) * 100);
  const triedPercent = Math.round((stats.tried / stats.total) * 100);

  return (
    <Background>
      <div className="container mx-auto p-4">
        <div className="max-w-6xl mx-auto space-y-8">
          <header>
            <AnimatedHeader
              title="Progress Dashboard"
              subtitle="What you have solved and what to come back to"
              titleClassName="bg-gradient-to-r from-accent to-accent2 mb-2 md:mb-2"
              subtitleClassName="text-base md:text-lg font-semibold text-accent tracking-wide"
            />
          </header>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <UpNext steps={steps} />
            <DueForReview state={study} now={now} />
          </div>

          {/* Progress Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            <ThemedCard className={statCard(theme)}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Solved</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.solved}</div>
                <div className="text-sm text-muted-foreground mt-1">Out of {stats.total}</div>
              </CardContent>
            </ThemedCard>
            <ThemedCard className={statCard(theme)}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Tried</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.tried}</div>
                <div className="text-sm text-muted-foreground mt-1">
                  Problems submitted at least once
                </div>
              </CardContent>
            </ThemedCard>
            <ThemedCard className={statCard(theme)}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Needs review
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.needsReview}</div>
                <div className="text-sm text-muted-foreground mt-1">
                  Failed, slow or solved with a hint
                </div>
              </CardContent>
            </ThemedCard>
            <ThemedCard className={statCard(theme)}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Practice streak
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.streak}</div>
                <div className="text-sm text-muted-foreground mt-1">
                  {stats.streak === 1 ? "day in a row" : "days in a row"}
                </div>
              </CardContent>
            </ThemedCard>
          </motion.div>

          {/* Interview Practice Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
          >
            <ThemedCard className={cn(theme !== "snes" ? "border-accent/10" : "")}>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-accent" />
                  <CardTitle>Interview Practice</CardTitle>
                </div>
                <CardDescription>How far you are through the timed problems</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Solved</span>
                    <span className="text-sm text-muted-foreground">
                      {stats.solved} of {stats.total}
                    </span>
                  </div>
                  <Progress value={solvedPercent} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Tried</span>
                    <span className="text-sm text-muted-foreground">
                      {stats.tried} of {stats.total}
                    </span>
                  </div>
                  <Progress value={triedPercent} className="h-2" />
                </div>
                <Link to="/interview" className="inline-block text-sm text-accent underline">
                  {stats.needsReview === 1
                    ? "1 problem needs review"
                    : `${stats.needsReview} problems need review`}
                </Link>
              </CardContent>
            </ThemedCard>

            <ThemedCard className={cn(theme !== "snes" ? "border-accent/10" : "")}>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-accent" />
                  <CardTitle>Recent Attempts</CardTitle>
                </div>
                <CardDescription>Your latest interview practice submits</CardDescription>
              </CardHeader>
              <CardContent>
                {stats.recent.length ? (
                  <ul className="space-y-3">
                    {stats.recent.map((attempt) => (
                      <li
                        key={attempt.finishedAt}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="font-medium">{attempt.title}</span>
                        <span
                          className={attempt.passed ? "text-green-500" : "text-muted-foreground"}
                        >
                          {attempt.passed ? "Solved" : "Not yet"} in {formatClock(attempt.seconds)}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Submit a problem in{" "}
                    <Link to="/interview" className="text-accent underline">
                      Interview Practice
                    </Link>{" "}
                    to see it here.
                  </p>
                )}
              </CardContent>
            </ThemedCard>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <ProgressFileCard onImported={reload} />
          </div>
        </div>
      </div>
    </Background>
  );
});

export default ProgressView;

import { useCallback, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { PatternControls } from "@/components/features/algorithm-trainer/components/controls/PatternControls";
import { AlgorithmSelector } from "@/components/features/algorithm-trainer/components/core/AlgorithmSelector";
import { AnswerCard } from "@/components/features/algorithm-trainer/components/visualization/AnswerCard";
import { CodeEditor } from "@/components/features/algorithm-trainer/components/visualization/CodeEditor";
import { PatternCard } from "@/components/features/algorithm-trainer/components/visualization/PatternCard";
import { ReplCard } from "@/components/features/algorithm-trainer/components/visualization/ReplCard";
import { monsterHunterPatternsByCategory } from "@/components/features/algorithm-trainer/data/monster-hunter/monsterHunterPatternsCombined";
import { usePatternManager } from "@/components/features/algorithm-trainer/hooks/usePatternManager";
import { PatternKey } from "@/components/features/algorithm-trainer/types/types";
import { Background } from "@/components/ui/background";
import { MonsterHunterToggle } from "@/components/ui/MonsterHunterToggle";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TooltipProvider } from "@/components/ui/tooltip";
import { problemsForPattern } from "@/lib/study-links";
import { recordTrainerRun } from "@/lib/study-state";

const patternCount = Object.values(monsterHunterPatternsByCategory).flat().length;

const categoryOf = (pattern: PatternKey) =>
  Object.entries(monsterHunterPatternsByCategory).find(([, patterns]) =>
    (patterns as PatternKey[]).includes(pattern)
  )?.[0] ?? "Other";

export default function AlgorithmTrainer() {
  const [tab, setTab] = useState("explanation");
  const [showAnswer, setShowAnswer] = useState(false);
  const [code, setCode] = useState("");
  const [runRequest, setRunRequest] = useState(0);
  const requestRun = useCallback(() => setRunRequest((count) => count + 1), []);

  const [searchParams, setSearchParams] = useSearchParams();
  const {
    selectedPattern,
    handlePatternChange,
    nextPattern,
    previousPattern,
    randomPattern,
    currentPatternIndex,
  } = usePatternManager(searchParams.get("pattern"));
  const practice = problemsForPattern(selectedPattern);

  useEffect(() => {
    const requested = searchParams.get("pattern");
    if (requested && requested !== selectedPattern) {
      setSearchParams({ pattern: selectedPattern }, { replace: true });
    }
  }, [searchParams, selectedPattern, setSearchParams]);

  const toggleAnswer = useCallback(() => {
    setShowAnswer((shown) => !shown);
    setTab("answer");
  }, []);

  return (
    <Background>
      <TooltipProvider>
        <div className="w-full pb-10">
          <header
            aria-label="Pattern"
            data-label={`PATTERN ${currentPatternIndex + 1} / ${patternCount}`}
            className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-xl border border-border bg-card px-5 py-4"
          >
            <div className="mr-auto min-w-0">
              <p className="text-xs font-medium text-muted-foreground">
                {categoryOf(selectedPattern)} · #{currentPatternIndex + 1}
              </p>
              <h1 className="truncate text-2xl font-semibold text-foreground">{selectedPattern}</h1>
            </div>
            <div className="w-full sm:w-72">
              <AlgorithmSelector
                currentPattern={selectedPattern}
                onPatternChange={handlePatternChange}
              />
            </div>
            <MonsterHunterToggle showNotice={false} />
            <PatternControls
              onPreviousPattern={previousPattern}
              onNextPattern={nextPattern}
              onRandomPattern={randomPattern}
            />
            {practice.length > 0 && (
              <nav
                aria-label="Practice problems"
                className="flex w-full flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-3 text-sm"
              >
                <span className="text-muted-foreground">Practice it:</span>
                {practice.map((problem) => (
                  <Link
                    key={problem.id}
                    to={`/interview/${problem.id}`}
                    className="text-primary underline-offset-2 hover:underline"
                  >
                    {problem.title}
                  </Link>
                ))}
              </nav>
            )}
          </header>

          <div className="grid gap-4 lg:grid-cols-2">
            <section
              aria-label="Study"
              data-label="STUDY"
              className="flex h-[480px] flex-col rounded-xl border border-border bg-card p-4 lg:h-[640px]"
            >
              <Tabs value={tab} onValueChange={setTab} className="flex min-h-0 flex-1 flex-col">
                <TabsList className="mb-4 self-start">
                  <TabsTrigger value="explanation">Explanation</TabsTrigger>
                  <TabsTrigger value="answer">Answer</TabsTrigger>
                </TabsList>
                <TabsContent value="explanation" className="mt-0 min-h-0 flex-1 overflow-y-auto">
                  <PatternCard currentPattern={selectedPattern} />
                </TabsContent>
                <TabsContent value="answer" className="mt-0 min-h-0 flex-1">
                  <AnswerCard
                    currentPattern={selectedPattern}
                    showAnswer={showAnswer}
                    setShowAnswer={setShowAnswer}
                  />
                </TabsContent>
              </Tabs>
            </section>

            <div className="flex flex-col gap-4 lg:h-[640px]">
              <div className="h-[400px] lg:h-auto lg:min-h-0 lg:flex-[3]">
                <CodeEditor
                  userCode={code}
                  setUserCode={setCode}
                  onRunCode={requestRun}
                  onShowAnswer={toggleAnswer}
                />
              </div>
              <div className="h-[240px] lg:h-auto lg:min-h-0 lg:flex-[2]">
                <ReplCard
                  userCode={code}
                  runRequest={runRequest}
                  onRunComplete={() => recordTrainerRun(selectedPattern)}
                />
              </div>
            </div>
          </div>
        </div>
      </TooltipProvider>
    </Background>
  );
}

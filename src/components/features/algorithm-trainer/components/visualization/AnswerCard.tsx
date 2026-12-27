import Editor, { Monaco } from "@monaco-editor/react";
import { Check, Copy } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import type { MonsterHunterAnswer } from "@/components/features/algorithm-trainer/data/monster-hunter/answers";
import { useMonsterHunterMode } from "@/components/features/algorithm-trainer/hooks/useMonsterHunterMode";
import { patterns as algorithmPatterns } from "@/components/features/algorithm-trainer/patterns/index";
import { AlgorithmPattern, PatternKey } from "@/components/features/algorithm-trainer/types/types";
import { useTheme } from "@/components/theme/use-theme";
import { Button } from "@/components/ui/button";
import { monacoThemes } from "@/lib/theme";
import { cn } from "@/lib/utils";

interface AnswerCardProps {
  currentPattern: PatternKey;
  showAnswer: boolean;
  setShowAnswer: (show: boolean) => void;
}

const field = (value: unknown, key: "implementation" | "example") => {
  if (typeof value === "string") return key === "implementation" ? value : undefined;
  if (value && typeof value === "object" && key in value) {
    return (value as Record<string, string | undefined>)[key];
  }
  return undefined;
};

const defineThemes = (monaco: Monaco) => {
  for (const [name, definition] of Object.entries(monacoThemes)) {
    monaco.editor.defineTheme(name, definition);
  }
};

export function AnswerCard({ currentPattern, showAnswer, setShowAnswer }: AnswerCardProps) {
  const { theme } = useTheme();
  const [view, setView] = useState<"code" | "example">("code");
  const [copied, setCopied] = useState(false);

  const { enabled: monsterHunter } = useMonsterHunterMode();
  const [themedAnswers, setThemedAnswers] = useState<Partial<
    Record<PatternKey, MonsterHunterAnswer>
  > | null>(null);

  useEffect(() => {
    if (!monsterHunter || themedAnswers) return;
    let active = true;
    import("@/components/features/algorithm-trainer/data/monster-hunter/answers").then((module) => {
      if (active) setThemedAnswers(module.monsterHunterAnswers);
    });
    return () => {
      active = false;
    };
  }, [monsterHunter, themedAnswers]);

  const source = useMemo(
    () =>
      (monsterHunter && themedAnswers?.[currentPattern]) ||
      (algorithmPatterns as Record<PatternKey, AlgorithmPattern | undefined>)[currentPattern],
    [currentPattern, monsterHunter, themedAnswers]
  );
  const code = field(source, "implementation") ?? `# No implementation for ${currentPattern} yet.`;
  const example = field(source, "example");

  if (!showAnswer) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
        <p className="text-sm text-muted-foreground">Give it a try in the editor first.</p>
        <Button onClick={() => setShowAnswer(true)}>Show answer</Button>
      </div>
    );
  }

  const shown = view === "code" ? code : (example ?? `# No example for ${currentPattern} yet.`);

  const copy = () => {
    navigator.clipboard?.writeText(shown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center gap-2">
        <div className="flex rounded-md border border-border p-0.5" role="group" aria-label="View">
          {(["code", "example"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={view === option}
              onClick={() => setView(option)}
              className={cn(
                "rounded px-3 py-1 text-xs font-medium capitalize",
                view === option
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {option}
            </button>
          ))}
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="ml-auto gap-1.5"
          onClick={copy}
          aria-label="Copy answer"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </Button>
        <Button variant="ghost" size="sm" onClick={() => setShowAnswer(false)}>
          Hide
        </Button>
      </div>
      <div className="min-h-0 flex-1 overflow-hidden rounded-lg border border-border">
        <Editor
          height="100%"
          language="python"
          theme={theme}
          beforeMount={defineThemes}
          value={shown}
          options={{
            readOnly: true,
            fontSize: 13,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            wordWrap: "on",
            padding: { top: 8, bottom: 8 },
            renderLineHighlight: "none",
            overviewRulerBorder: false,
            automaticLayout: true,
          }}
        />
      </div>
    </div>
  );
}

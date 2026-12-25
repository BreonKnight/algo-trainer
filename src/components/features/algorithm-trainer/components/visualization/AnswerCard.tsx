import Editor, { Monaco } from "@monaco-editor/react";
import { Check, Copy } from "lucide-react";
import { useMemo, useState } from "react";

import { monsterHunterPatterns } from "@/components/features/algorithm-trainer/data/monster-hunter/monsterHunterPatterns";
import { monsterHunterTestData } from "@/components/features/algorithm-trainer/data/monster-hunter/monsterHunterTestData";
import { useMonsterHunterMode } from "@/components/features/algorithm-trainer/hooks/useMonsterHunterMode";
import { patterns as algorithmPatterns } from "@/components/features/algorithm-trainer/patterns/index";
import { AlgorithmPattern, PatternKey } from "@/components/features/algorithm-trainer/types/types";
import { useTheme } from "@/components/theme/use-theme";
import { Button } from "@/components/ui/button";
import {
  draculaTheme,
  fortniteTheme,
  kingdomHeartsTheme,
  lightTheme,
  mhTheme,
  nordTheme,
  ps2Theme,
  re2Theme,
  snesTheme,
  solarizedTheme,
} from "@/lib/theme";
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
  const themes = {
    dracula: draculaTheme,
    solarized: solarizedTheme,
    light: lightTheme,
    snes: snesTheme,
    nord: nordTheme,
    ps2: ps2Theme,
    re2: re2Theme,
    mh: mhTheme,
    "kingdom-hearts": kingdomHeartsTheme,
    fortnite: fortniteTheme,
  };
  for (const [name, definition] of Object.entries(themes)) {
    monaco.editor.defineTheme(name, definition);
  }
};

export function AnswerCard({ currentPattern, showAnswer, setShowAnswer }: AnswerCardProps) {
  const { enabled: monsterHunter } = useMonsterHunterMode();
  const { theme } = useTheme();
  const [view, setView] = useState<"code" | "example">("code");
  const [copied, setCopied] = useState(false);

  const code = useMemo(() => {
    const source = monsterHunter
      ? monsterHunterPatterns.get(currentPattern)
      : (algorithmPatterns as Record<PatternKey, AlgorithmPattern | undefined>)[currentPattern];
    return field(source, "implementation") ?? `# No implementation for ${currentPattern} yet.`;
  }, [currentPattern, monsterHunter]);

  const example = useMemo(() => {
    if (monsterHunter) return monsterHunterTestData.get(currentPattern);
    const source = (algorithmPatterns as Record<PatternKey, AlgorithmPattern | undefined>)[
      currentPattern
    ];
    return field(source, "example");
  }, [currentPattern, monsterHunter]);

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

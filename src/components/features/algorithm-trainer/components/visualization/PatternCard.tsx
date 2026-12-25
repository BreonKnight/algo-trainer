import { MonsterHunterGuide } from "@/components/features/algorithm-trainer/components/core/MonsterHunterGuide";
import { useMonsterHunterMode } from "@/components/features/algorithm-trainer/hooks/useMonsterHunterMode";
import { patterns } from "@/components/features/algorithm-trainer/patterns";
import { PatternKey } from "@/components/features/algorithm-trainer/types/types";
import { pseudocodePatterns } from "@/lib/pseudocode";
import { patternMapping } from "@/lib/pseudocode/utils/pattern-mapping";
import styles from "@/styles/pseudocode.module.css";

type PseudocodePatterns = Record<string, (() => JSX.Element) | undefined>;

const findPseudocode = (pattern: PatternKey) => {
  const all = pseudocodePatterns as PseudocodePatterns;
  const mapped = patternMapping[pattern as keyof typeof patternMapping];
  return all[pattern] ?? (mapped ? all[mapped] : undefined);
};

interface PatternCardProps {
  currentPattern: PatternKey;
}

export function PatternCard({ currentPattern }: PatternCardProps) {
  const { enabled: monsterHunter } = useMonsterHunterMode();

  if (monsterHunter) return <MonsterHunterGuide currentPattern={currentPattern} />;

  const Pseudocode = findPseudocode(currentPattern);
  const info = patterns[currentPattern as keyof typeof patterns];

  return (
    <div className="space-y-4 text-left">
      {info?.description && (
        <div className="space-y-1 text-sm">
          <p className="leading-relaxed text-foreground">{info.description}</p>
          <p className="text-muted-foreground">
            Time {info.timeComplexity} · Space {info.spaceComplexity}
          </p>
        </div>
      )}
      {Pseudocode ? (
        <div className={`${styles.pseudocodeContent} text-sm`}>
          <Pseudocode />
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">
          No pseudocode for {currentPattern} yet. The Answer tab has a full implementation.
        </p>
      )}
    </div>
  );
}

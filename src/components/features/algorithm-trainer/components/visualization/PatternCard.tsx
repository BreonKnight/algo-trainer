import { MonsterHunterGuide } from "@/components/features/algorithm-trainer/components/core/MonsterHunterGuide";
import { useMonsterHunterMode } from "@/components/features/algorithm-trainer/hooks/useMonsterHunterMode";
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
  if (!Pseudocode) {
    return (
      <p className="text-sm text-muted-foreground">
        No pseudocode for {currentPattern} yet. The Answer tab has a full implementation.
      </p>
    );
  }

  return (
    <div className={`${styles.pseudocodeContent} text-left text-sm`}>
      <Pseudocode />
    </div>
  );
}

import { MonsterHunterGuide } from "@/components/features/algorithm-trainer/components/core/MonsterHunterGuide";
import { monsterHunterExplanations } from "@/components/features/algorithm-trainer/data/monster-hunter/monsterHunterExplanations";
import { useMonsterHunterMode } from "@/components/features/algorithm-trainer/hooks/useMonsterHunterMode";
import { patterns } from "@/components/features/algorithm-trainer/patterns";
import { AlgorithmPattern } from "@/components/features/algorithm-trainer/types/pattern-types";
import { PatternKey } from "@/components/features/algorithm-trainer/types/types";
import { PseudocodeDisplay } from "@/lib/pseudocode/PseudocodeDisplay";

interface PatternCardProps {
  currentPattern: PatternKey;
}

export function PatternCard({ currentPattern }: PatternCardProps) {
  const { enabled: monsterHunter } = useMonsterHunterMode();

  if (monsterHunter && monsterHunterExplanations[currentPattern])
    return <MonsterHunterGuide currentPattern={currentPattern} />;

  const info = patterns[currentPattern as keyof typeof patterns] as AlgorithmPattern | undefined;
  if (!info) return null;

  return (
    <div className="space-y-5 text-left text-sm">
      <div className="space-y-1">
        <p className="leading-relaxed text-foreground">{info.description}</p>
        <p className="text-muted-foreground">
          Time {info.timeComplexity} · Space {info.spaceComplexity}
        </p>
      </div>

      <section>
        <h4 className="mb-2 font-semibold text-accent2">Pseudocode</h4>
        <PseudocodeDisplay code={info.pseudocode.trim()} />
      </section>

      {info.keySteps && info.keySteps.length > 0 && (
        <section>
          <h4 className="mb-1 font-semibold text-accent2">Key steps</h4>
          <ol className="list-decimal space-y-1 pl-5 leading-relaxed text-foreground">
            {info.keySteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      )}

      <section>
        <h4 className="mb-2 font-semibold text-accent2">Worked example</h4>
        <PseudocodeDisplay code={info.example.trim()} />
      </section>
    </div>
  );
}

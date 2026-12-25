import { monsterHunterExplanations } from "@/components/features/algorithm-trainer/data/monster-hunter/monsterHunterExplanations";
import { PatternKey } from "@/components/features/algorithm-trainer/types/types";

interface MonsterHunterGuideProps {
  currentPattern: PatternKey;
}

export function MonsterHunterGuide({ currentPattern }: MonsterHunterGuideProps) {
  const explanation = monsterHunterExplanations[
    currentPattern as keyof typeof monsterHunterExplanations
  ] || {
    title: "Monster Hunter Guide",
    description: "No monster hunting guide available for this algorithm yet.",
    example: "Check back later for a monster-themed explanation!",
    tips: ["More monster hunting tips coming soon!"],
  };

  return (
    <div className="space-y-5 text-left text-sm leading-relaxed text-foreground">
      <div>
        <h3 className="text-lg font-semibold text-accent">{explanation.title}</h3>
        <p className="mt-1">{explanation.description}</p>
      </div>

      <div>
        <h4 className="font-semibold text-accent2">Hunting example</h4>
        <p className="mt-1">{explanation.example}</p>
      </div>

      <div>
        <h4 className="font-semibold text-accent2">Hunter&apos;s tips</h4>
        <ul className="mt-1 list-disc space-y-1 pl-5">
          {explanation.tips.map((tip: string, index: number) => (
            <li key={index}>{tip}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

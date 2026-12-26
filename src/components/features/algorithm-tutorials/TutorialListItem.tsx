import { Check } from "lucide-react";
import { memo } from "react";
import { Link } from "react-router-dom";

import { isTutorialDone } from "@/components/features/tutorials/catalog";

export interface TutorialSummary {
  id: string;
  title: string;
  difficulty: string;
  duration: number;
}

const level = (difficulty: string) => difficulty.charAt(0).toUpperCase() + difficulty.slice(1);

export const TutorialListItem = memo(({ tutorial }: { tutorial: TutorialSummary }) => (
  <Link
    to={`/tutorials/${tutorial.id}`}
    className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-3 py-2.5 transition-colors hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
  >
    <h4 className="text-sm font-medium text-foreground">{tutorial.title}</h4>
    <span className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
      {isTutorialDone(tutorial.id) && (
        <span className="inline-flex items-center gap-0.5 text-primary">
          <Check className="h-3 w-3" aria-hidden="true" />
          Done
        </span>
      )}
      <span>
        {level(tutorial.difficulty)} · {tutorial.duration} min
      </span>
    </span>
  </Link>
));

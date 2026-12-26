import { ArrowRight } from "lucide-react";
import { memo } from "react";
import { Link } from "react-router-dom";

export interface TutorialSummary {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  duration: number;
}

const level = (difficulty: string) => difficulty.charAt(0).toUpperCase() + difficulty.slice(1);

export const TutorialListItem = memo(({ tutorial }: { tutorial: TutorialSummary }) => (
  <Link
    to={`/tutorials/${tutorial.id}`}
    className="group flex h-full flex-col rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
  >
    <h3 className="font-medium text-foreground">{tutorial.title}</h3>
    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
      {tutorial.description}
    </p>
    <div className="mt-auto flex items-center justify-between pt-3 text-xs text-muted-foreground">
      <span>
        {level(tutorial.difficulty)} · {tutorial.duration} min
      </span>
      <ArrowRight
        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
        aria-hidden="true"
      />
    </div>
  </Link>
));

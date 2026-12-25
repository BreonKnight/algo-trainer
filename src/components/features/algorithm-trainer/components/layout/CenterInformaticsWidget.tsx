import { ChevronLeft, ChevronRight, Info, Lightbulb } from "lucide-react";
import { useEffect, useState } from "react";

import { FACTS, TIPS } from "@/components/features/algorithm-trainer/components/layout/tips";
import { Button } from "@/components/ui/button";

const ITEMS = TIPS.flatMap((tip, i) =>
  i < FACTS.length
    ? [
        { kind: "Tip", text: tip },
        { kind: "Fact", text: FACTS[i] },
      ]
    : [{ kind: "Tip", text: tip }]
);

export function CenterInformaticsWidget() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const item = ITEMS[index];

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % ITEMS.length), 10_000);
    return () => clearInterval(timer);
  }, [paused]);

  const step = (delta: number) => setIndex((i) => (i + delta + ITEMS.length) % ITEMS.length);

  return (
    <div
      className="flex items-center gap-2 min-w-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {item.kind === "Tip" ? (
        <Lightbulb className="h-4 w-4 shrink-0 text-accent" aria-hidden />
      ) : (
        <Info className="h-4 w-4 shrink-0 text-accent2" aria-hidden />
      )}
      <p className="m-0 min-w-0 flex-1 text-left text-sm text-foreground" aria-live="polite">
        <span className="font-semibold text-muted-foreground">{item.kind}: </span>
        <span data-testid="tip-text">{item.text}</span>
      </p>
      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7 shrink-0"
        aria-label="Previous tip"
        onClick={() => step(-1)}
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7 shrink-0"
        aria-label="Next tip"
        onClick={() => step(1)}
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}

import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { RightControls } from "@/components/features/algorithm-trainer/components/controls/RightControls";
import { CenterInformaticsWidget } from "@/components/features/algorithm-trainer/components/layout/CenterInformaticsWidget";
import { AudioPlayer } from "@/components/features/audio/AudioPlayer";
import { Timer } from "@/components/features/timer/Timer";
import { cn } from "@/lib/utils";

interface TopBarProps {
  className?: string;
  compact?: boolean;
  showTimer?: boolean;
}

const ITEMS = [
  { id: "informatics", className: "min-w-[16rem] flex-1 basis-full lg:basis-0" },
  { id: "timer", className: "" },
  { id: "audio", className: "" },
  { id: "controls", className: "ml-auto" },
];

export function TopBar({ className, compact = false, showTimer = true }: TopBarProps) {
  const [open, setOpen] = useState(false);
  const items = ITEMS.filter((item) => showTimer || item.id !== "timer");
  const foldedOnPhones = !compact && !open;

  return (
    <div
      role="toolbar"
      aria-label="Study tools"
      className={cn(
        "rounded-xl border border-border bg-card",
        compact
          ? "fixed bottom-4 left-4 z-40 p-2 shadow-lg"
          : "relative z-10 mb-4 flex flex-wrap items-center gap-x-5 gap-y-3 px-4 py-2.5",
        className
      )}
    >
      {!compact && (
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          className="flex w-full items-center justify-between text-sm font-medium text-foreground lg:hidden"
        >
          Study tools
          <ChevronDown
            className={cn("h-4 w-4 transition-transform", open && "rotate-180")}
            aria-hidden="true"
          />
        </button>
      )}
      {items.map((item) => (
        <div
          key={item.id}
          data-testid={`topbar-item-${item.id}`}
          className={cn(
            item.className,
            compact && item.id !== "audio" && "hidden",
            foldedOnPhones && "max-lg:hidden"
          )}
        >
          {item.id === "informatics" && <CenterInformaticsWidget />}
          {item.id === "timer" && <Timer />}
          {item.id === "audio" && <AudioPlayer compact />}
          {item.id === "controls" && <RightControls />}
        </div>
      ))}
    </div>
  );
}

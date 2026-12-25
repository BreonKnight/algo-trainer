import { RightControls } from "@/components/features/algorithm-trainer/components/controls/RightControls";
import { CenterInformaticsWidget } from "@/components/features/algorithm-trainer/components/layout/CenterInformaticsWidget";
import { AudioPlayer } from "@/components/features/audio/AudioPlayer";
import { Timer } from "@/components/features/timer/Timer";
import { cn } from "@/lib/utils";

interface TopBarProps {
  className?: string;
  compact?: boolean;
}

const ITEMS = [
  { id: "informatics", className: "min-w-[16rem] flex-1 basis-full lg:basis-0" },
  { id: "timer", className: "" },
  { id: "audio", className: "" },
  { id: "controls", className: "ml-auto" },
];

export function TopBar({ className, compact = false }: TopBarProps) {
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
      {ITEMS.map((item) => (
        <div
          key={item.id}
          data-testid={`topbar-item-${item.id}`}
          className={cn(item.className, compact && item.id !== "audio" && "hidden")}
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

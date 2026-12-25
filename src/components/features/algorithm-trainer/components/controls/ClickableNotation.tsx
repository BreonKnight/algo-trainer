import * as DialogPrimitive from "@radix-ui/react-dialog";
import { useState } from "react";

import { useTheme } from "@/components/theme/use-theme";
import { cn } from "@/lib/utils";

import { notationData } from "./notation-data";
import { NotationModal } from "./NotationModal";

interface ClickableNotationProps {
  notationKey: keyof typeof notationData;
  className?: string;
  showName?: boolean;
  snesColorIndex?: number;
}

export function ClickableNotation({
  notationKey,
  className,
  showName = false,
  snesColorIndex,
}: ClickableNotationProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const notation = notationData[notationKey];
  const { theme } = useTheme();

  const famicomColors = [
    "bg-[#4040e0] text-white border-[#2d2d2d]", // Blue
    "bg-[#00a800] text-white border-[#2d2d2d]", // Green
    "bg-[#e40058] text-white border-[#2d2d2d]", // Red
    "bg-[#ffd700] text-black border-[#2d2d2d]", // Yellow
  ];
  const accentBorders = ["border-accent", "border-accent2", "border-accent3", "border-accent4"];

  const idx = typeof snesColorIndex === "number" ? snesColorIndex : 0;
  const colorClass =
    theme === "snes"
      ? famicomColors[idx % famicomColors.length]
      : cn("bg-secondary text-foreground", accentBorders[idx % accentBorders.length]);

  return (
    <DialogPrimitive.Root open={isModalOpen} onOpenChange={setIsModalOpen}>
      <div className="relative pointer-events-auto" style={{ zIndex: 100 }}>
        <DialogPrimitive.Trigger asChild>
          <button
            className={cn(
              "inline-flex items-center gap-1 px-2 py-1 rounded-full font-semibold shadow-sm border transition-colors focus:outline-none",
              colorClass,
              className
            )}
          >
            <span className="text-lg font-mono">{notation.symbol}</span>
            {showName && <span className="text-sm">{notation.name}</span>}
          </button>
        </DialogPrimitive.Trigger>
        <DialogPrimitive.Portal>
          <NotationModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            notation={notation}
          />
        </DialogPrimitive.Portal>
      </div>
    </DialogPrimitive.Root>
  );
}

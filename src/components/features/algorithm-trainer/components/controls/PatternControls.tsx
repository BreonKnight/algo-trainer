import { ChevronRight, ChevronLeft, Shuffle } from "lucide-react";
import { useEffect } from "react";

import { useTheme } from "@/components/theme/use-theme";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    target.getAttribute("contenteditable") === "true" ||
    target.getAttribute("contenteditable") === "" ||
    ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName) ||
    target.closest(".monaco-editor") !== null);

interface PatternControlsProps {
  onPreviousPattern: () => void;
  onNextPattern: () => void;
  onRandomPattern: () => void;
  className?: string;
  currentIndex?: number;
  totalPatterns?: number;
}

export function PatternControls({
  onPreviousPattern,
  onNextPattern,
  onRandomPattern,
  className,
  currentIndex,
  totalPatterns,
}: PatternControlsProps) {
  const { theme } = useTheme();

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      const arrowsFree =
        !isTyping(e.target) && !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey;
      if (e.key === "ArrowLeft" && arrowsFree) {
        onPreviousPattern();
      } else if (e.key === "ArrowRight" && arrowsFree) {
        onNextPattern();
      } else if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "r") {
        e.preventDefault(); // Prevent browser refresh
        onRandomPattern();
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [onPreviousPattern, onNextPattern, onRandomPattern]);

  return (
    <div
      className={cn(
        "mx-auto mt-6 w-fit",
        "flex flex-col items-center gap-3",
        "px-6 py-3 rounded-full bg-card shadow-sm border",
        className
      )}
    >
      <div className="flex items-center gap-4">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                onClick={onPreviousPattern}
                aria-label="Previous problem"
                className={cn(
                  "h-12 w-12 transition-all duration-200 hover:scale-110",
                  theme === "snes"
                    ? "bg-[#fffbe6] text-[#1a237e] border-2 border-[#3498db] hover:bg-[#fffbe6]/90"
                    : "hover:bg-secondary/80"
                )}
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="top">
              <p className="text-sm font-medium">Previous problem (←)</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                onClick={onRandomPattern}
                aria-label="Random problem"
                className={cn(
                  "h-12 w-12 transition-all duration-200 hover:scale-110",
                  theme === "snes"
                    ? "bg-[#fffbe6] text-[#1a237e] border-2 border-[#3498db] hover:bg-[#fffbe6]/90"
                    : "hover:bg-secondary/80"
                )}
              >
                <Shuffle className="h-6 w-6" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="top">
              <p className="text-sm font-medium">Random problem (⌘⇧R / Ctrl+Shift+R)</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                onClick={onNextPattern}
                aria-label="Next problem"
                className={cn(
                  "h-12 w-12 transition-all duration-200 hover:scale-110",
                  theme === "snes"
                    ? "bg-[#fffbe6] text-[#1a237e] border-2 border-[#3498db] hover:bg-[#fffbe6]/90"
                    : "hover:bg-secondary/80"
                )}
              >
                <ChevronRight className="h-6 w-6" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="top">
              <p className="text-sm font-medium">Next problem (→)</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      {currentIndex !== undefined && totalPatterns !== undefined && (
        <div
          className={cn(
            "text-sm font-medium px-3 py-1 rounded-full",
            theme === "snes"
              ? "bg-[#fffbe6] text-[#1a237e] border border-[#3498db]"
              : "bg-secondary/50 text-secondary-foreground"
          )}
        >
          Pattern {currentIndex + 1} of {totalPatterns}
        </div>
      )}
    </div>
  );
}

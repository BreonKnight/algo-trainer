import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PRESETS = [15, 30, 45, 60];

const format = (totalSeconds: number) => {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
};

export function Timer() {
  const [minutes, setMinutes] = useState(30);
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning]);

  const choose = (length: number) => {
    setIsRunning(false);
    setMinutes(length);
    setTimeLeft(length * 60);
  };

  const toggle = () => {
    if (isRunning) {
      setIsRunning(false);
      return;
    }
    if (timeLeft === 0) setTimeLeft(minutes * 60);
    setIsRunning(true);
  };

  return (
    <div className="flex items-center gap-2">
      <span
        role="timer"
        className={cn(
          "font-mono text-base font-semibold tabular-nums",
          isRunning ? "text-accent2" : "text-foreground"
        )}
      >
        {format(timeLeft)}
      </span>
      <Button
        variant="outline"
        size="icon"
        className="h-8 w-8"
        onClick={toggle}
        aria-label={isRunning ? "Pause timer" : "Start timer"}
        title={isRunning ? "Pause timer" : "Start timer"}
      >
        {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8"
        onClick={() => choose(minutes)}
        aria-label="Reset timer"
        title="Reset timer"
      >
        <RotateCcw className="h-4 w-4" />
      </Button>
      <div className="flex gap-1" role="group" aria-label="Timer length">
        {PRESETS.map((length) => {
          const label = length === 60 ? "1 hour" : `${length} minute`;
          return (
            <Button
              key={length}
              variant={length === minutes ? "default" : "ghost"}
              size="sm"
              className="h-7 px-2 text-xs"
              onClick={() => choose(length)}
              aria-label={`Set ${label} timer`}
              aria-pressed={length === minutes}
            >
              {length === 60 ? "1h" : `${length}m`}
            </Button>
          );
        })}
      </div>
    </div>
  );
}

import { Play, Pause, SkipBack, SkipForward, RotateCcw } from "lucide-react";
import { useState, useEffect, useRef, useMemo, useCallback, memo } from "react";

import { syncCanvasSize } from "@/components/features/algorithm-trainer/components/visualization/canvasSize";
import {
  barLayout,
  chartPalette,
} from "@/components/features/algorithm-trainer/components/visualization/chartLayout";
import { sortingSteps } from "@/components/features/algorithm-trainer/components/visualization/sortingSteps";
import { PatternKey } from "@/components/features/algorithm-trainer/types/types";
import { useTheme } from "@/components/theme/use-theme";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";

interface AlgorithmVisualizerProps {
  algorithm: PatternKey;
  data: number[];
  visualizationType: "sorting" | "graph" | "tree" | "array";
  isRacing?: boolean;
  onComplete?: (metrics: PerformanceMetrics) => void;
  onMetricsUpdate?: (metrics: PerformanceMetrics) => void;
}

export interface PerformanceMetrics {
  comparisons: number;
  swaps: number;
  steps: number;
}

interface VisualizationStep {
  array: number[];
  highlightedIndices: number[];
  sortedIndices?: number[];
  comparingIndices?: number[];
  metrics: PerformanceMetrics;
  description: string;
}

function renderStep(
  ctx: CanvasRenderingContext2D,
  step: VisualizationStep,
  visualizationType: "sorting" | "graph" | "tree" | "array"
) {
  const { width, height } = ctx.canvas;
  const style = getComputedStyle(ctx.canvas);
  const palette = chartPalette((name) => style.getPropertyValue(name));
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = palette.background;
  ctx.fillRect(0, 0, width, height);

  if (visualizationType !== "sorting" && visualizationType !== "array") return;

  barLayout(step.array, width, height).forEach((bar, index) => {
    ctx.fillStyle = step.sortedIndices?.includes(index)
      ? palette.sorted
      : step.comparingIndices?.includes(index)
        ? palette.comparing
        : step.highlightedIndices.includes(index)
          ? palette.active
          : palette.bar;
    ctx.fillRect(bar.x, bar.y, bar.width, bar.height);
    ctx.fillStyle = palette.label;
    ctx.font = "12px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(String(step.array[index]), bar.labelX, bar.labelY);
  });
}

const BASE_STEP_MS = 400;
const RACE_SPEED = 4;

const MetricsDisplay = memo(({ metrics }: { metrics: PerformanceMetrics }) => (
  <div className="flex flex-wrap justify-between gap-x-4 text-sm text-muted-foreground mt-2">
    <span>Comparisons: {metrics.comparisons}</span>
    <span>Moves: {metrics.swaps}</span>
    <span>Steps: {metrics.steps}</span>
  </div>
));

const controlButton =
  "text-foreground border-border hover:bg-secondary transition-colors duration-200";

export function AlgorithmVisualizer({
  algorithm,
  data,
  visualizationType,
  isRacing = false,
  onComplete,
  onMetricsUpdate,
}: AlgorithmVisualizerProps) {
  const steps = useMemo(() => sortingSteps(algorithm, data), [algorithm, data]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const reportedRef = useRef(false);
  const callbacksRef = useRef({ onComplete, onMetricsUpdate });
  callbacksRef.current = { onComplete, onMetricsUpdate };
  const { theme } = useTheme();

  const lastStep = steps.length - 1;
  const step = steps[Math.min(currentStep, lastStep)];

  useEffect(() => {
    setCurrentStep(0);
    setIsPlaying(false);
    reportedRef.current = false;
  }, [steps]);

  useEffect(() => {
    if (!isRacing) {
      setIsPlaying(false);
      return;
    }
    setCurrentStep(0);
    setSpeed(RACE_SPEED);
    reportedRef.current = false;
    setIsPlaying(true);
  }, [isRacing]);

  useEffect(() => {
    if (!isPlaying) return;
    if (currentStep >= lastStep) {
      setIsPlaying(false);
      return;
    }
    const timer = setTimeout(
      () => setCurrentStep((prev) => Math.min(prev + 1, lastStep)),
      BASE_STEP_MS / speed
    );
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, lastStep, speed]);

  useEffect(() => {
    callbacksRef.current.onMetricsUpdate?.(step.metrics);
    if (currentStep === lastStep && isRacing && !reportedRef.current) {
      reportedRef.current = true;
      callbacksRef.current.onComplete?.(step.metrics);
    }
  }, [step, currentStep, lastStep, isRacing]);

  const renderCanvas = useCallback(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx) renderStep(ctx, step, visualizationType);
  }, [step, visualizationType]);

  const renderCanvasRef = useRef(renderCanvas);

  useEffect(() => {
    renderCanvasRef.current = renderCanvas;
    renderCanvas();
  }, [renderCanvas, theme]);

  useEffect(() => {
    if (!containerRef.current) return;

    const resizeObserver = new ResizeObserver(([entry]) => {
      if (!canvasRef.current || !entry) return;
      const { width, height } = entry.contentRect;
      if (syncCanvasSize(canvasRef.current, width, height)) renderCanvasRef.current();
    });

    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setCurrentStep(0);
  }, []);

  const handlePlayPause = useCallback(() => {
    if (!isPlaying && currentStep >= lastStep) setCurrentStep(0);
    setIsPlaying((prev) => !prev);
  }, [isPlaying, currentStep, lastStep]);

  return (
    <Card className="p-4 rounded-lg border bg-card border-border">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <h3 className="text-lg font-semibold text-foreground">{algorithm} Visualization</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={handleReset}
            disabled={currentStep === 0}
            className={controlButton}
          >
            <RotateCcw className="h-4 w-4 mr-1" />
            Reset
          </Button>
        </div>

        <div className="relative h-[500px]" ref={containerRef}>
          <canvas
            ref={canvasRef}
            aria-label={`${algorithm} bars: ${step.description}`}
            role="img"
            className="absolute inset-0 block w-full h-full border border-border rounded-lg"
          />
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex justify-center gap-2">
            <Button
              variant="outline"
              size="icon"
              aria-label="Previous step"
              onClick={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
              disabled={currentStep === 0}
              className={controlButton}
            >
              <SkipBack className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label={isPlaying ? "Pause" : "Play"}
              onClick={handlePlayPause}
              className={controlButton}
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label="Next step"
              onClick={() => setCurrentStep((prev) => Math.min(lastStep, prev + 1))}
              disabled={currentStep === lastStep}
              className={controlButton}
            >
              <SkipForward className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex items-center gap-2 text-sm text-foreground">
            <span>Speed:</span>
            <Slider
              value={[speed]}
              min={0.25}
              max={4}
              step={0.25}
              onValueChange={(value: number[]) => setSpeed(value[0])}
              className="w-32"
              aria-label="Speed"
            />
            <span>{speed}x</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-foreground">
            <span>Step:</span>
            <Slider
              value={[currentStep]}
              min={0}
              max={Math.max(0, lastStep)}
              step={1}
              onValueChange={(value: number[]) => setCurrentStep(value[0])}
              className="flex-1"
              aria-label="Step"
            />
            <span>
              {currentStep + 1} / {steps.length}
            </span>
          </div>

          <div className="text-sm text-center p-2 rounded-md bg-secondary text-foreground">
            {step.description}
          </div>
        </div>

        <MetricsDisplay metrics={step.metrics} />
      </div>
    </Card>
  );
}

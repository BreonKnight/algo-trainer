// @vitest-environment jsdom
import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import { AlgorithmVisualizer } from "@/components/features/algorithm-trainer/components/visualization/AlgorithmVisualizer";

describe("AlgorithmVisualizer", () => {
  afterEach(() => vi.useRealTimers());

  it("plays a race to the end and stops on the sorted array", () => {
    vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame", "performance"] });
    vi.advanceTimersByTime(1000);
    const onComplete = vi.fn();

    render(
      <ThemeProvider>
        <AlgorithmVisualizer
          algorithm={"Quick Sort" as never}
          data={[4, 1, 3, 2]}
          visualizationType="sorting"
          isRacing
          onComplete={onComplete}
        />
      </ThemeProvider>
    );

    for (let i = 0; i < 80; i++) {
      act(() => {
        vi.advanceTimersByTime(100);
      });
    }

    expect(screen.getByText("Array sorted")).toBeTruthy();
    expect(onComplete).toHaveBeenCalled();
  });
});

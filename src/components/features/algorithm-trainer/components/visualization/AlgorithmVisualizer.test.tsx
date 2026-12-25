// @vitest-environment jsdom
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import { AlgorithmVisualizer } from "@/components/features/algorithm-trainer/components/visualization/AlgorithmVisualizer";
import { sortingSteps } from "@/components/features/algorithm-trainer/components/visualization/sortingSteps";

const data = [4, 1, 3, 2, 6, 5];
const totalSteps = sortingSteps("Quick Sort", data).length;

const advance = (ms: number) => {
  for (let elapsed = 0; elapsed < ms; elapsed += 50) {
    act(() => {
      vi.advanceTimersByTime(50);
    });
  }
};

const stepShown = () => Number(screen.getByText(/^\d+ \/ \d+$/).textContent?.split(" / ")[0]);

const renderVisualizer = (props: Partial<Parameters<typeof AlgorithmVisualizer>[0]> = {}) =>
  render(
    <ThemeProvider>
      <AlgorithmVisualizer
        algorithm={"Quick Sort" as never}
        data={data}
        visualizationType="sorting"
        {...props}
      />
    </ThemeProvider>
  );

describe("AlgorithmVisualizer", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("plays a race to the end, stops on the sorted array and reports the result once", () => {
    const onComplete = vi.fn();
    renderVisualizer({ isRacing: true, onComplete });

    advance(60_000);

    expect(screen.getByText("Array sorted")).toBeTruthy();
    expect(stepShown()).toBe(totalSteps);
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(onComplete.mock.calls[0][0]).toMatchObject({ steps: totalSteps - 1 });
  });

  it("races at four steps for every one step at normal speed", () => {
    renderVisualizer({ isRacing: true });

    advance(1000);

    expect(stepShown()).toBe(11);
  });

  it("resumes from where it was paused instead of jumping ahead", () => {
    renderVisualizer();

    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    advance(1200);
    const pausedAt = stepShown();
    fireEvent.click(screen.getByRole("button", { name: "Pause" }));
    advance(10_000);
    expect(stepShown()).toBe(pausedAt);

    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    advance(400);
    expect(stepShown()).toBe(pausedAt + 1);
  });

  it("steps by hand and resets", () => {
    renderVisualizer();

    fireEvent.click(screen.getByRole("button", { name: "Next step" }));
    fireEvent.click(screen.getByRole("button", { name: "Next step" }));
    fireEvent.click(screen.getByRole("button", { name: "Previous step" }));
    expect(stepShown()).toBe(2);

    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(stepShown()).toBe(1);
  });

  it("uses theme colors instead of fixed light theme grays", () => {
    const { container } = renderVisualizer();

    expect(container.innerHTML).not.toMatch(/slate-|nord-/);
  });
});

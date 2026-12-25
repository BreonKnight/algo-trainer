// @vitest-environment jsdom
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import AlgorithmComparison from "@/components/features/algorithm-trainer/components/core/AlgorithmComparison";

describe("AlgorithmComparison", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe = vi.fn();
        unobserve = vi.fn();
        disconnect = vi.fn();
      }
    );
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("lets you race again once both sorts finish, and counts steps rather than animation time", () => {
    render(
      <ThemeProvider>
        <AlgorithmComparison />
      </ThemeProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: /Start Race/ }));
    for (let elapsed = 0; elapsed < 30_000; elapsed += 50) {
      act(() => {
        vi.advanceTimersByTime(50);
      });
    }

    const start = screen.getByRole("button", { name: /Start Race/ });
    expect(start.hasAttribute("disabled")).toBe(false);
    expect(screen.getAllByText("Steps").length).toBe(2);
    expect(screen.queryByText(/\d+\.\dms/)).toBeNull();
  });
});

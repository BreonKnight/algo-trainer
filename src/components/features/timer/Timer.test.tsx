// @vitest-environment jsdom
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import { Timer } from "@/components/features/timer/Timer";

const renderTimer = () =>
  render(
    <ThemeProvider>
      <Timer />
    </ThemeProvider>
  );

const tick = (seconds: number) =>
  act(() => {
    vi.advanceTimersByTime(seconds * 1000);
  });

describe("Timer", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("starts from the chosen length, so Start works right away", () => {
    renderTimer();

    expect(screen.getByRole("timer").textContent).toBe("30:00");
    fireEvent.click(screen.getByRole("button", { name: "Start timer" }));
    tick(3);
    expect(screen.getByRole("timer").textContent).toBe("29:57");
  });

  it("switches length, pauses, resumes and resets", () => {
    renderTimer();

    fireEvent.click(screen.getByRole("button", { name: "Set 15 minute timer" }));
    expect(screen.getByRole("timer").textContent).toBe("15:00");
    fireEvent.click(screen.getByRole("button", { name: "Start timer" }));
    tick(10);
    fireEvent.click(screen.getByRole("button", { name: "Pause timer" }));
    tick(30);
    expect(screen.getByRole("timer").textContent).toBe("14:50");
    fireEvent.click(screen.getByRole("button", { name: "Start timer" }));
    tick(5);
    expect(screen.getByRole("timer").textContent).toBe("14:45");
    fireEvent.click(screen.getByRole("button", { name: "Reset timer" }));
    expect(screen.getByRole("timer").textContent).toBe("15:00");
  });

  it("stops at zero", () => {
    renderTimer();

    fireEvent.click(screen.getByRole("button", { name: "Set 15 minute timer" }));
    fireEvent.click(screen.getByRole("button", { name: "Start timer" }));
    tick(15 * 60 + 5);
    expect(screen.getByRole("timer").textContent).toBe("00:00");
    expect(screen.getByRole("button", { name: "Start timer" })).toBeTruthy();
  });
});

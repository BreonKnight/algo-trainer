import { describe, expect, it } from "vitest";

import {
  barLayout,
  chartPalette,
} from "@/components/features/algorithm-trainer/components/visualization/chartLayout";

describe("barLayout", () => {
  it("keeps every bar and value label inside the canvas", () => {
    const bars = barLayout([3, 10, 7], 300, 200);

    for (const bar of bars) {
      expect(bar.x).toBeGreaterThanOrEqual(0);
      expect(bar.x + bar.width).toBeLessThanOrEqual(300);
      expect(bar.y).toBeGreaterThanOrEqual(0);
      expect(bar.y + bar.height).toBeLessThanOrEqual(200);
      expect(bar.labelY).toBeLessThanOrEqual(200);
      expect(bar.labelY).toBeGreaterThan(bar.y + bar.height);
    }
  });

  it("makes the tallest value fill the chart area above the labels", () => {
    const [, tallest] = barLayout([5, 10], 200, 220);

    expect(tallest.y).toBe(0);
    expect(tallest.height).toBe(200);
  });

  it("draws nothing tall for an all zero array instead of dividing by zero", () => {
    for (const bar of barLayout([0, 0], 100, 100)) expect(bar.height).toBe(0);
  });
});

describe("chartPalette", () => {
  it("takes its colors from the theme variables", () => {
    const values: Record<string, string> = {
      "--bg-main": " #282a36",
      "--text-main": "#f8f8f2",
      "--text-secondary": "#6272a4",
      "--accent2": "#8be9fd",
    };
    const palette = chartPalette((name) => values[name] ?? "");

    expect(palette).toMatchObject({
      background: "#282a36",
      bar: "#6272a4",
      active: "#8be9fd",
      label: "#f8f8f2",
    });
  });

  it("falls back to readable colors when a theme leaves a variable unset", () => {
    const palette = chartPalette(() => "");

    expect(palette.background).toBe("#f8fafc");
    expect(palette.label).toBe("#1e293b");
  });
});

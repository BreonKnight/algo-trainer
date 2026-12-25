import { describe, expect, it } from "vitest";

import { syncCanvasSize } from "@/components/features/algorithm-trainer/components/visualization/canvasSize";

describe("syncCanvasSize", () => {
  it("resizes the canvas when its container changed size", () => {
    const canvas = { width: 300, height: 150 };

    expect(syncCanvasSize(canvas, 640, 500)).toBe(true);
    expect(canvas).toEqual({ width: 640, height: 500 });
  });

  it("leaves the canvas alone when the size is unchanged, so resizing cannot loop", () => {
    const canvas = { width: 640, height: 500 };

    expect(syncCanvasSize(canvas, 640, 500)).toBe(false);
  });

  it("rounds fractional container sizes", () => {
    const canvas = { width: 0, height: 0 };

    syncCanvasSize(canvas, 640.4, 499.6);
    expect(canvas).toEqual({ width: 640, height: 500 });
  });
});

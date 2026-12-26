import { describe, expect, it } from "vitest";

import { usesFloatingPlayer } from "@/lib/page-chrome";

describe("page chrome", () => {
  it("keeps the full tip and music bar on the problem list", () => {
    expect(usesFloatingPlayer("/")).toBe(false);
    expect(usesFloatingPlayer("/interview")).toBe(false);
    expect(usesFloatingPlayer("/interview/")).toBe(false);
    expect(usesFloatingPlayer("/progress")).toBe(false);
  });

  it("shrinks it to a floating player while you solve a problem", () => {
    expect(usesFloatingPlayer("/interview/pair-sum")).toBe(true);
  });
});

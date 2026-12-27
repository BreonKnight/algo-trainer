// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { PatternCard } from "@/components/features/algorithm-trainer/components/visualization/PatternCard";
import { patterns } from "@/components/features/algorithm-trainer/patterns";

describe("PatternCard", () => {
  beforeEach(() => localStorage.clear());

  it("shows the page's own pseudocode, key steps and worked example", () => {
    const page = patterns["Union Find"] as {
      pseudocode: string;
      keySteps: string[];
      example: string;
    };
    const { container } = render(<PatternCard currentPattern="Union Find" />);
    const text = container.textContent ?? "";
    const squash = (s: string) => s.replace(/\s+/g, "");
    expect(squash(text)).toContain(squash(page.pseudocode.split("\n").find((l) => l.trim()) ?? ""));
    for (const step of page.keySteps) expect(text).toContain(step);
    expect(screen.getByRole("heading", { name: "Worked example" })).toBeTruthy();
    expect(squash(text)).toContain(squash(page.example.split("\n").find((l) => l.trim()) ?? ""));
  });
});

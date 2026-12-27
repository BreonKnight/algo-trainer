// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { PatternCard } from "@/components/features/algorithm-trainer/components/visualization/PatternCard";
import { monsterHunterExplanations } from "@/components/features/algorithm-trainer/data/monster-hunter/monsterHunterExplanations";
import { useMonsterHunterStore } from "@/components/features/algorithm-trainer/hooks/useMonsterHunterMode";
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

  describe("in Monster Hunter mode", () => {
    beforeEach(() => useMonsterHunterStore.setState({ enabled: true }));
    afterEach(() => useMonsterHunterStore.setState({ enabled: false }));

    it("shows the page's guide", () => {
      render(<PatternCard currentPattern="Union Find" />);
      const guide = monsterHunterExplanations["Union Find"];
      expect(screen.getByRole("heading", { name: guide?.title })).toBeTruthy();
    });

    it("falls back to the normal page, not a placeholder, when a guide is missing", () => {
      const saved = monsterHunterExplanations["Union Find"];
      delete monsterHunterExplanations["Union Find"];
      try {
        const { container } = render(<PatternCard currentPattern="Union Find" />);
        const text = container.textContent ?? "";
        expect(text).not.toMatch(/coming soon|check back later|no monster hunting guide/i);
        expect(text).toContain((patterns["Union Find"] as { description: string }).description);
      } finally {
        monsterHunterExplanations["Union Find"] = saved;
      }
    });
  });
});

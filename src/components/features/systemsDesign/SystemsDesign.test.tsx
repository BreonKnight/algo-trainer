// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import { useMonsterHunterStore } from "@/components/features/algorithm-trainer/hooks/useMonsterHunterMode";
import { chapters, mhChapters } from "@/components/features/systemsDesign/chapters";
import SystemsDesign from "@/components/features/systemsDesign/SystemsDesign";

describe("SystemsDesign", () => {
  beforeEach(() => useMonsterHunterStore.setState({ enabled: false }));

  it("lists every chapter in normal page flow so cards never overlap", () => {
    render(
      <ThemeProvider>
        <SystemsDesign />
      </ThemeProvider>
    );

    for (const chapter of chapters) {
      const title = screen.getByText(chapter.title);
      expect(title.closest("[style*='position: absolute']")).toBeNull();
    }
  });

  it("follows the shared Monster Hunter setting", () => {
    useMonsterHunterStore.setState({ enabled: true });
    render(
      <ThemeProvider>
        <SystemsDesign />
      </ThemeProvider>
    );

    expect(screen.getByText(mhChapters[0].title)).toBeTruthy();
    expect(screen.queryByText(chapters[0].title)).toBeNull();
  });

  it("keeps the attribution and the Monster Hunter switch in the page header", () => {
    render(
      <ThemeProvider>
        <SystemsDesign />
      </ThemeProvider>
    );

    const header = screen.getByRole("banner");
    expect(header.contains(screen.getByRole("heading", { level: 1 }))).toBe(true);
    expect(header.textContent).toMatch(/adapted from Martin Kleppmann/);
    expect(header.querySelector("[role='switch']")).toBeTruthy();
  });
});

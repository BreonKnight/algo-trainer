// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import { TopBar } from "@/components/features/algorithm-trainer/components/layout/TopBar";

const tree = (compact: boolean) => (
  <MemoryRouter>
    <ThemeProvider>
      <TopBar compact={compact} />
    </ThemeProvider>
  </MemoryRouter>
);

const widget = (id: string) => screen.getByTestId(`topbar-item-${id}`);

describe("TopBar", () => {
  it("shows the tip, timer, music and settings in one slim toolbar", () => {
    render(tree(false));

    const toolbar = screen.getByRole("toolbar", { name: "Study tools" });
    for (const id of ["informatics", "timer", "audio", "controls"]) {
      expect(toolbar.contains(widget(id))).toBe(true);
      expect(widget(id).className).not.toMatch(/\bhidden\b/);
    }
    expect(screen.getByRole("button", { name: "Start timer" })).toBeTruthy();
    expect(screen.getByRole("button", { name: /play background music/i })).toBeTruthy();
    expect(screen.queryByText("Informatics Bar")).toBeNull();
    expect(screen.queryByText("Notation")).toBeNull();
    expect(screen.queryByText("Session Progress")).toBeNull();
    expect(screen.queryByText("Background Music")?.closest(".hidden")).toBeTruthy();
    expect(toolbar.className).toMatch(/\brelative\b/);
    expect(toolbar.className).toMatch(/\bz-10\b/);
  });

  it("draws its controls in one quiet style, with no gradient buttons or nested glowing frames", () => {
    render(tree(false));

    const toolbar = screen.getByRole("toolbar", { name: "Study tools" });
    const loud = [...toolbar.querySelectorAll<HTMLElement>("*")].filter(
      (el) =>
        /\bbg-gradient-to-/.test(String(el.className)) ||
        /mask/i.test(el.getAttribute("style") ?? "") ||
        /gradient/.test(el.getAttribute("style") ?? "")
    );
    expect(loud.map((el) => el.textContent?.slice(0, 20) || el.tagName)).toEqual([]);
  });

  it("keeps only a floating music player on interview pages", () => {
    render(tree(true));

    expect(widget("audio").className).not.toMatch(/\bhidden\b/);
    for (const id of ["informatics", "timer", "controls"]) {
      expect(widget(id).className).toMatch(/\bhidden\b/);
    }
    expect(screen.getByRole("toolbar", { name: "Study tools" }).className).toMatch(/\bfixed\b/);
  });

  it("keeps the same music player frame when switching to the floating player", () => {
    const { rerender } = render(tree(false));
    const playerFrame = screen.getByTitle("YouTube music player");

    rerender(tree(true));

    expect(screen.getByTitle("YouTube music player")).toBe(playerFrame);
  });
});

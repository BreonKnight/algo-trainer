// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import { TopBar } from "@/components/features/algorithm-trainer/components/layout/TopBar";

const tree = (compact: boolean, showTimer = true) => (
  <MemoryRouter>
    <ThemeProvider>
      <TopBar compact={compact} showTimer={showTimer} />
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
      expect(widget(id).className).not.toMatch(/(^|\s)hidden(\s|$)/);
    }
    expect(screen.getByRole("button", { name: "Start timer" })).toBeTruthy();
    expect(screen.getByRole("button", { name: /play background music/i })).toBeTruthy();
    expect(screen.queryByText("Informatics Bar")).toBeNull();
    expect(screen.queryByText("Notation")).toBeNull();
    expect(screen.queryByText("Session Progress")).toBeNull();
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

    expect(widget("audio").className).not.toMatch(/(^|\s)hidden(\s|$)/);
    for (const id of ["informatics", "timer", "controls"]) {
      expect(widget(id).className).toMatch(/(^|\s)hidden(\s|$)/);
    }
    expect(screen.getByRole("toolbar", { name: "Study tools" }).className).toMatch(/\bfixed\b/);
  });

  it("keeps the same music player frame when switching to the floating player", () => {
    localStorage.setItem("music.tracks", JSON.stringify([{ id: "aaaaaaaaaaa", title: "A song" }]));
    const { rerender } = render(tree(false));
    fireEvent.click(screen.getAllByRole("button", { name: "Play background music" })[0]);
    const playerFrame = screen.getByTitle("YouTube music player");

    rerender(tree(true));

    expect(screen.getByTitle("YouTube music player")).toBe(playerFrame);
  });

  it("leaves the timer out where it is not asked for", () => {
    render(tree(false, false));
    expect(screen.queryByTestId("topbar-item-timer")).toBeNull();
    expect(screen.queryByRole("button", { name: "Start timer" })).toBeNull();
  });

  it("folds the tools behind one button on phones", () => {
    render(tree(false));
    const toggle = screen.getByRole("button", { name: "Study tools" });
    expect(toggle.className).toMatch(/\blg:hidden\b/);
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    for (const id of ["informatics", "timer", "audio", "controls"]) {
      expect(widget(id).className).toMatch(/\bmax-lg:hidden\b/);
    }

    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    for (const id of ["informatics", "timer", "audio", "controls"]) {
      expect(widget(id).className).not.toMatch(/max-lg:hidden/);
    }
  });
});

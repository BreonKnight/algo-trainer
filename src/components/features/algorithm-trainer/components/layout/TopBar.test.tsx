// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import { TopBar } from "@/components/features/algorithm-trainer/components/layout/TopBar";

const renderTopBar = (compact: boolean) =>
  render(
    <MemoryRouter>
      <ThemeProvider>
        <TopBar compact={compact} />
      </ThemeProvider>
    </MemoryRouter>
  );

const widget = (id: string) => screen.getByTestId(`topbar-item-${id}`);

describe("TopBar", () => {
  it("shows every widget normally", () => {
    renderTopBar(false);

    for (const id of ["informatics", "timer", "audio", "controls"]) {
      expect(widget(id).className).not.toMatch(/\bhidden\b/);
    }
  });

  it("keeps only the music player visible when compact", () => {
    renderTopBar(true);

    expect(widget("audio").className).not.toMatch(/\bhidden\b/);
    for (const id of ["informatics", "timer", "controls"]) {
      expect(widget(id).className).toMatch(/\bhidden\b/);
    }
    expect(screen.queryByText("Informatics Bar")?.closest(".hidden")).toBeTruthy();
    expect(screen.getByTestId("topbar-accent-line").className).toMatch(/\bhidden\b/);
  });

  it("shows the floating player as one slim row with a single border", () => {
    const { rerender } = renderTopBar(false);
    const playerFrame = screen.getByTitle("YouTube music player");

    rerender(
      <MemoryRouter>
        <ThemeProvider>
          <TopBar compact />
        </ThemeProvider>
      </MemoryRouter>
    );

    expect(screen.getByTitle("YouTube music player")).toBe(playerFrame);
    expect(screen.getByText("Background Music").closest(".hidden")).toBeTruthy();
    expect(screen.getByRole("button", { name: /play background music/i })).toBeTruthy();
    const card = widget("audio").querySelector("[data-testid='media-card']");
    expect(card?.className).toMatch(/\bborder-0\b/);
  });
});

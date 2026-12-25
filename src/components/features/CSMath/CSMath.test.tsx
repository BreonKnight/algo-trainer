// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import { useMonsterHunterStore } from "@/components/features/algorithm-trainer/hooks/useMonsterHunterMode";
import { allConcepts } from "@/components/features/CSMath/concepts";
import CSMath from "@/components/features/CSMath/CSMath";

const renderPage = () =>
  render(
    <ThemeProvider>
      <CSMath />
    </ThemeProvider>
  );

describe("CSMath", () => {
  beforeEach(() => useMonsterHunterStore.setState({ enabled: false }));

  it("shows plain explanations by default", () => {
    renderPage();

    expect(screen.getByRole("heading", { name: allConcepts[0].plain.title })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Example" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Browse topics" })).toBeTruthy();
    expect(screen.getByRole("switch", { name: "Monster Hunter mode" })).toBeTruthy();
  });

  it("shows the Monster Hunter versions when the setting is on", () => {
    useMonsterHunterStore.setState({ enabled: true });
    renderPage();

    expect(screen.getByRole("heading", { name: allConcepts[0].title })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Monster Hunter Example" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Open Quest Board" })).toBeTruthy();
  });
});

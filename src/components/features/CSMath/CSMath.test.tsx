// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import { useMonsterHunterStore } from "@/components/features/algorithm-trainer/hooks/useMonsterHunterMode";
import { allConcepts } from "@/components/features/CSMath/concepts";
import CSMath from "@/components/features/CSMath/CSMath";

let currentSearch = "";
function LocationProbe() {
  currentSearch = useLocation().search;
  return null;
}

const renderAt = (path = "/cs-math") =>
  render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[path]}>
        <CSMath />
        <LocationProbe />
      </MemoryRouter>
    </ThemeProvider>
  );

const topicTitle = () => screen.getByRole("heading", { level: 2 }).textContent;
const bySlug = (slug: string) => allConcepts.find((c) => c.slug === slug)!;

beforeEach(() => {
  localStorage.clear();
  useMonsterHunterStore.setState({ enabled: false });
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
});

describe("CSMath", () => {
  it("rates the check, schedules a review and marks the topic studied", () => {
    renderAt();
    fireEvent.click(screen.getByRole("button", { name: "Show answer" }));
    fireEvent.click(screen.getByRole("button", { name: "Got it" }));
    const saved = JSON.parse(localStorage.getItem("quiz.checks") ?? "{}");
    expect(saved[`cs-math:${allConcepts[0].slug}`]).toMatchObject({ correct: 1, total: 1 });
    const nav = screen.getByRole("navigation", { name: "Topics" });
    const studied = within(nav).getByRole("button", { name: /, studied$/ });
    expect(studied.getAttribute("aria-current")).toBe("page");
  });

  it("opens on the first topic with every section visible", () => {
    renderAt();
    const first = allConcepts[0];
    expect(topicTitle()).toBe(first.title);
    expect(screen.getByText(first.idea)).toBeTruthy();
    for (const name of ["Example", "Notation", "In interviews", "Check yourself"]) {
      expect(screen.getByRole("heading", { name })).toBeTruthy();
    }
    expect(screen.getByText(`Topic 1 of ${allConcepts.length}`)).toBeTruthy();
  });

  it("lists every topic, grouped by category", () => {
    renderAt();
    const nav = screen.getByRole("navigation", { name: "Topics" });
    for (const c of allConcepts)
      expect(within(nav).getByRole("button", { name: c.title })).toBeTruthy();
    expect(within(nav).getByRole("button", { name: "Symbol reference" })).toBeTruthy();
  });

  it("opens the topic named in the address and switches from the list", () => {
    renderAt("/cs-math?topic=master-theorem");
    expect(topicTitle()).toBe(bySlug("master-theorem").title);

    const nav = screen.getByRole("navigation", { name: "Topics" });
    fireEvent.click(within(nav).getByRole("button", { name: bySlug("logarithms").title }));
    expect(topicTitle()).toBe(bySlug("logarithms").title);
    expect(currentSearch).toBe("?topic=logarithms");
  });

  it("hides the answer until it is revealed", () => {
    renderAt("/cs-math?topic=logarithms");
    const { answer } = bySlug("logarithms").check;
    expect(screen.queryByText(answer)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Show answer" }));
    expect(screen.getByText(answer)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Hide answer" }));
    expect(screen.queryByText(answer)).toBeNull();
  });

  it("closes a revealed answer when the topic changes", () => {
    renderAt("/cs-math?topic=logarithms");
    fireEvent.click(screen.getByRole("button", { name: "Show answer" }));
    fireEvent.click(screen.getByRole("button", { name: /^Next:/ }));
    expect(screen.getByRole("button", { name: "Show answer" })).toBeTruthy();
  });

  it("links to the trainer patterns and problems that use the topic", () => {
    const c = allConcepts.find((x) => x.patterns.length && x.problems.length)!;
    renderAt(`/cs-math?topic=${c.slug}`);
    const pattern = screen.getByRole("link", { name: `${c.patterns[0]} in the trainer` });
    expect(pattern.getAttribute("href")).toBe(
      `/algorithm-trainer?pattern=${encodeURIComponent(c.patterns[0])}`
    );
    const links = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
    expect(links).toContain(`/interview/${c.problems[0]}`);
  });

  it("shows the Monster Hunter title and example when the setting is on", () => {
    useMonsterHunterStore.setState({ enabled: true });
    renderAt();
    expect(topicTitle()).toBe(allConcepts[0].monsterHunter.title);
    expect(screen.getByRole("heading", { name: "Monster Hunter example" })).toBeTruthy();
    expect(screen.getByText(allConcepts[0].monsterHunter.example)).toBeTruthy();
  });

  it("shows a searchable symbol reference", () => {
    renderAt("/cs-math?topic=symbols");
    expect(topicTitle()).toBe("Symbol reference");
    expect(screen.getByText("Element of")).toBeTruthy();
    fireEvent.change(screen.getByRole("searchbox", { name: "Search symbols" }), {
      target: { value: "floor" },
    });
    expect(screen.getByText("Floor")).toBeTruthy();
    expect(screen.queryByText("Element of")).toBeNull();
  });

  it("styles itself from theme tokens, not per theme branches", () => {
    const source = readFileSync(resolve("src/components/features/CSMath/CSMath.tsx"), "utf8");
    expect(source).not.toMatch(/theme ===/);
    expect(source).not.toMatch(/nord\d/);
  });
});

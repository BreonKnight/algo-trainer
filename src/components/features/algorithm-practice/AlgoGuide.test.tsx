// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import AlgoGuide from "@/components/features/algorithm-practice/AlgoGuide";
import { guideEntries } from "@/components/features/algorithm-practice/guide";

let currentSearch = "";
function LocationProbe() {
  currentSearch = useLocation().search;
  return null;
}

const renderAt = (path = "/algo-guide") =>
  render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[path]}>
        <AlgoGuide />
        <LocationProbe />
      </MemoryRouter>
    </ThemeProvider>
  );

const pageTitle = () => screen.getByRole("heading", { level: 2 }).textContent;
const entry = (slug: string) => guideEntries.find((e) => e.slug === slug)!;

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
});

describe("AlgoGuide", () => {
  it("rates the check, schedules a review and marks the topic studied", () => {
    renderAt();
    fireEvent.click(screen.getByRole("button", { name: "Show answer" }));
    fireEvent.click(screen.getByRole("button", { name: "Got it" }));
    const saved = JSON.parse(localStorage.getItem("quiz.checks") ?? "{}");
    expect(saved[`algo-guide:${guideEntries[0].slug}`]).toMatchObject({ correct: 1, total: 1 });
    const nav = screen.getByRole("navigation", { name: "Topics" });
    const studied = within(nav).getByRole("button", { name: /, studied$/ });
    expect(studied.getAttribute("aria-current")).toBe("page");
  });

  it("opens on the first algorithm with every section visible", () => {
    renderAt();
    const first = guideEntries[0];
    expect(pageTitle()).toBe(first.name);
    for (const name of [
      "When to reach for it",
      "How it works",
      "Code",
      "Complexity",
      "Practice",
      "Check yourself",
    ]) {
      expect(screen.getByRole("heading", { name })).toBeTruthy();
    }
    expect(screen.getByText(first.time)).toBeTruthy();
  });

  it("lists every algorithm and the practice tips", () => {
    renderAt();
    const nav = screen.getByRole("navigation", { name: "Topics" });
    for (const e of guideEntries)
      expect(within(nav).getByRole("button", { name: e.name })).toBeTruthy();
    expect(within(nav).getByRole("button", { name: "How to practice" })).toBeTruthy();
  });

  it("opens the algorithm in the address and switches from the list", () => {
    renderAt("/algo-guide?topic=union-find");
    expect(pageTitle()).toBe(entry("union-find").name);
    const nav = screen.getByRole("navigation", { name: "Topics" });
    fireEvent.click(within(nav).getByRole("button", { name: entry("trie").name }));
    expect(pageTitle()).toBe(entry("trie").name);
    expect(currentSearch).toBe("?topic=trie");
  });

  it("links to the trainer, the practice problems and LeetCode", () => {
    const e = entry("dijkstra");
    renderAt("/algo-guide?topic=dijkstra");
    expect(
      screen.getByRole("link", { name: `${e.patterns[0]} in the trainer` }).getAttribute("href")
    ).toBe(`/algorithm-trainer?pattern=${encodeURIComponent(e.patterns[0])}`);
    const hrefs = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
    expect(hrefs).toContain(`/interview/${e.problems[0]}`);
    const leet = screen.getByRole("link", { name: new RegExp(e.leetCode[0].title) });
    expect(leet.getAttribute("href")).toBe(`https://leetcode.com/problems/${e.leetCode[0].slug}/`);
    expect(leet.getAttribute("target")).toBe("_blank");
    expect(leet.getAttribute("rel")).toContain("noopener");
  });

  it("hides each answer until it is revealed", () => {
    renderAt("/algo-guide?topic=binary-search");
    const { answer } = entry("binary-search").check;
    expect(screen.queryByText(answer)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Show answer" }));
    expect(screen.getByText(answer)).toBeTruthy();
  });

  it("keeps the practice tips on their own page", () => {
    renderAt("/algo-guide?topic=how-to-practice");
    expect(pageTitle()).toBe("How to practice");
    expect(screen.getByRole("heading", { name: "Write it yourself" })).toBeTruthy();
  });

  it("styles itself from theme tokens, not per theme branches", () => {
    const source = readFileSync(
      resolve("src/components/features/algorithm-practice/AlgoGuide.tsx"),
      "utf8"
    );
    expect(source).not.toMatch(/theme ===/);
    expect(source).not.toMatch(/framer-motion/);
  });
});

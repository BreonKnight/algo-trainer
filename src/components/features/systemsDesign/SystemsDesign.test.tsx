// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import { useMonsterHunterStore } from "@/components/features/algorithm-trainer/hooks/useMonsterHunterMode";
import { chapters } from "@/components/features/systemsDesign/chapters";
import SystemsDesign from "@/components/features/systemsDesign/SystemsDesign";

let currentSearch = "";
function LocationProbe() {
  currentSearch = useLocation().search;
  return null;
}

const renderAt = (path = "/systems-design") =>
  render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[path]}>
        <SystemsDesign />
        <LocationProbe />
      </MemoryRouter>
    </ThemeProvider>
  );

const chapterTitle = () => screen.getByRole("heading", { level: 2 }).textContent;
const chapter = (n: number) => chapters.find((c) => c.number === n)!;

beforeEach(() => {
  localStorage.clear();
  useMonsterHunterStore.setState({ enabled: false });
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
});

describe("SystemsDesign", () => {
  it("rates the check, schedules a review and marks the topic studied", () => {
    renderAt();
    fireEvent.click(screen.getByRole("button", { name: "Show answer" }));
    fireEvent.click(screen.getByRole("button", { name: "Got it" }));
    const saved = JSON.parse(localStorage.getItem("quiz.checks") ?? "{}");
    expect(saved[`systems-design:${chapters[0].slug}`]).toMatchObject({ correct: 1, total: 1 });
    const nav = screen.getByRole("navigation", { name: "Topics" });
    const studied = within(nav).getByRole("button", { name: /, studied$/ });
    expect(studied.getAttribute("aria-current")).toBe("page");
  });

  it("opens on chapter 1 with every section visible", () => {
    renderAt();
    expect(chapterTitle()).toBe(chapter(1).title);
    for (const name of [
      "Key ideas",
      "Takeaways",
      "Terms to know",
      "In interviews",
      "Pitfalls",
      "Check yourself",
    ]) {
      expect(screen.getByRole("heading", { name })).toBeTruthy();
    }
  });

  it("lists the chapters in book order under the book's three parts", () => {
    renderAt();
    const nav = screen.getByRole("navigation", { name: "Topics" });
    for (const part of ["Foundations of Data Systems", "Distributed Data", "Derived Data"]) {
      expect(within(nav).getByText(part)).toBeTruthy();
    }
    const titles = within(nav)
      .getAllByRole("button")
      .map((b) => b.textContent);
    expect(titles).toEqual([...chapters].sort((a, b) => a.number - b.number).map((c) => c.title));
  });

  it("opens the chapter in the address and switches from the list", () => {
    renderAt("/systems-design?topic=replication");
    expect(chapterTitle()).toBe(chapter(5).title);
    const nav = screen.getByRole("navigation", { name: "Topics" });
    fireEvent.click(within(nav).getByRole("button", { name: chapter(7).title }));
    expect(chapterTitle()).toBe(chapter(7).title);
    expect(currentSearch).toBe(`?topic=${chapter(7).slug}`);
  });

  it("hides the answer until it is revealed", () => {
    renderAt("/systems-design?topic=replication");
    const { answer } = chapter(5).check;
    expect(screen.queryByText(answer)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Show answer" }));
    expect(screen.getByText(answer)).toBeTruthy();
  });

  it("keeps the real notes in Monster Hunter mode and adds the analogy", () => {
    useMonsterHunterStore.setState({ enabled: true });
    renderAt();
    const c = chapter(1);
    expect(chapterTitle()).toBe(c.monsterHunter.title);
    expect(screen.getByText(c.monsterHunter.summary)).toBeTruthy();
    expect(screen.getByText(c.takeaways[0])).toBeTruthy();
  });

  it("keeps the attribution and the Monster Hunter switch in the page header", () => {
    renderAt();
    const header = screen.getByRole("heading", { level: 1 }).closest("header")!;
    expect(header.textContent).toMatch(/adapted from Martin Kleppmann/);
    expect(header.querySelector("[role='switch']")).toBeTruthy();
  });

  it("styles itself from theme tokens, not per theme branches", () => {
    const source = readFileSync(
      resolve("src/components/features/systemsDesign/SystemsDesign.tsx"),
      "utf8"
    );
    expect(source).not.toMatch(/theme ===/);
    expect(source).not.toMatch(/framer-motion/);
  });
});

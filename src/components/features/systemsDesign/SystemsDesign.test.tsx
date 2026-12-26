// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import { useMonsterHunterStore } from "@/components/features/algorithm-trainer/hooks/useMonsterHunterMode";
import SystemsDesign from "@/components/features/systemsDesign/SystemsDesign";
import { TOPIC_GROUPS, topics } from "@/components/features/systemsDesign/topics";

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

const topicTitle = () => screen.getByRole("heading", { level: 2 }).textContent;
const topic = (slug: string) => topics.find((t) => t.slug === slug)!;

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
    expect(saved[`systems-design:${topics[0].slug}`]).toMatchObject({ correct: 1, total: 1 });
    const nav = screen.getByRole("navigation", { name: "Topics" });
    const studied = within(nav).getByRole("button", { name: /, studied$/ });
    expect(studied.getAttribute("aria-current")).toBe("page");
  });

  it("opens on the first topic with every section visible", () => {
    renderAt();
    expect(topicTitle()).toBe(topics[0].title);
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

  it("lists the topics under their groups, in study order", () => {
    renderAt();
    const nav = screen.getByRole("navigation", { name: "Topics" });
    for (const group of TOPIC_GROUPS) expect(within(nav).getByText(group)).toBeTruthy();
    const titles = within(nav)
      .getAllByRole("button")
      .map((b) => b.textContent);
    expect(titles).toEqual(topics.map((t) => t.title));
  });

  it("opens the topic in the address and switches from the list", () => {
    renderAt("/systems-design?topic=replication");
    expect(topicTitle()).toBe(topic("replication").title);
    const nav = screen.getByRole("navigation", { name: "Topics" });
    fireEvent.click(within(nav).getByRole("button", { name: topic("caching").title }));
    expect(topicTitle()).toBe(topic("caching").title);
    expect(currentSearch).toBe("?topic=caching");
  });

  it("hides the answer until it is revealed", () => {
    renderAt("/systems-design?topic=replication");
    const { answer } = topic("replication").check;
    expect(screen.queryByText(answer)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Show answer" }));
    expect(screen.getByText(answer)).toBeTruthy();
  });

  it("keeps the real notes in Monster Hunter mode and adds the analogy", () => {
    useMonsterHunterStore.setState({ enabled: true });
    renderAt();
    const t = topics[0];
    expect(topicTitle()).toBe(t.monsterHunter.title);
    expect(screen.getByText(t.monsterHunter.summary)).toBeTruthy();
    expect(screen.getByText(t.takeaways[0])).toBeTruthy();
  });

  it("presents its own notes, with books as further reading and the Monster Hunter switch in the header", () => {
    renderAt();
    const header = screen.getByRole("heading", { level: 1 }).closest("header")!;
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Systems Design");
    expect(header.textContent).not.toMatch(/adapted|Kleppmann/i);
    expect(header.querySelector("[role='switch']")).toBeTruthy();
    expect(screen.getByText(/Further reading/)).toBeTruthy();
    expect(screen.queryByText(/adapted from|chapter notes/i)).toBeNull();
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

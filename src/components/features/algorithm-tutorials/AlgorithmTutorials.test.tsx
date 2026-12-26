// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import {
  TutorialList,
  TutorialRoute,
} from "@/components/features/algorithm-tutorials/AlgorithmTutorials";

const renderAt = (path: string, basename?: string) =>
  render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[`${basename ?? ""}${path}`]} basename={basename}>
        <Routes>
          <Route path="/tutorials" element={<TutorialList />} />
          <Route path="/tutorials/:algorithm" element={<TutorialRoute />} />
        </Routes>
      </MemoryRouter>
    </ThemeProvider>
  );

describe("tutorials pages", () => {
  beforeEach(() => {
    window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  });

  afterEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it("lists each curated topic once", () => {
    renderAt("/tutorials");

    expect(screen.getAllByRole("link", { name: /Fenwick Tree/ })).toHaveLength(1);
    expect(screen.queryByText(/Binary Indexed Tree$/)).toBeNull();
    expect(screen.getAllByRole("link", { name: /Union Find/ })).toHaveLength(1);
  });

  it("uses the same side list as the tutorial pages, starting on the overview", () => {
    renderAt("/tutorials");
    const nav = screen.getByRole("navigation", { name: "Topics" });
    const current = within(nav).getByRole("button", { name: "All tutorials" });
    expect(current.getAttribute("aria-current")).toBe("page");
    expect(within(nav).getAllByRole("button")).toHaveLength(29);
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("All tutorials");
    fireEvent.click(screen.getByRole("button", { name: "Next: Bubble Sort" }));
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Bubble Sort");
  });

  it("groups topics in the order they are usually learned", () => {
    renderAt("/tutorials");
    const article = screen.getByRole("article");
    const headings = within(article)
      .getAllByRole("heading", { level: 3 })
      .map((h) => h.textContent);
    expect(headings).toEqual([
      "Sorting",
      "Searching",
      "Graphs",
      "Dynamic Programming",
      "Strings",
      "Data Structures",
    ]);
  });

  it("shows the level and length on each topic", () => {
    renderAt("/tutorials");
    const card = screen.getByRole("link", { name: /Binary Search/ });
    expect(card.getAttribute("href")).toBe("/tutorials/binary-search");
    expect(within(card).getByText("Beginner · 10 min")).toBeTruthy();
    expect(within(card).getByRole("heading", { level: 4 }).textContent).toBe("Binary Search");
    expect(within(card).queryByText(/finds a target in a sorted list/)).toBeNull();
  });

  it("styles the list from theme tokens, not per theme colors", () => {
    for (const file of ["AlgorithmTutorials.tsx", "TutorialListItem.tsx"]) {
      const source = readFileSync(
        resolve("src/components/features/algorithm-tutorials", file),
        "utf8"
      );
      expect(source).not.toMatch(/theme ===/);
      expect(source).not.toMatch(/framer-motion/);
      expect(source).not.toMatch(/#[0-9a-fA-F]{3,6}\b/);
    }
  });

  it("opens a tutorial whose prerequisites are not done, and links to them", () => {
    renderAt("/tutorials/kruskal-s-algorithm");

    expect(screen.queryByText("Tutorial Locked")).toBeNull();
    expect(screen.getAllByText("Kruskal's Algorithm").length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: "Union Find" }).getAttribute("href")).toBe(
      "/tutorials/union-find"
    );
  });

  it("shows the description without an empty video frame when a topic has no video", () => {
    const { container } = renderAt("/tutorials/union-find");

    expect(container.querySelector('iframe[title$=" video"]')).toBeNull();
    expect(screen.getByText(/disjoint set union/)).toBeTruthy();
  });

  it("embeds the video when there is one", () => {
    const { container } = renderAt("/tutorials/binary-search");

    expect(container.querySelector('iframe[title$=" video"]')?.getAttribute("src")).toMatch(
      /youtube\.com\/embed/
    );
  });

  it("shows the code and switches language", () => {
    const { container } = renderAt("/tutorials/binary-search");
    const code = () => container.querySelector("pre")?.textContent ?? "";
    expect(code()).toMatch(/def binary_search/);
    const js = screen.getByRole("button", { name: "JavaScript" });
    fireEvent.click(js);
    expect(js.getAttribute("aria-pressed")).toBe("true");
    expect(code()).toMatch(/function binarySearch/);
  });

  it("shows everything on one page with further reading", () => {
    renderAt("/tutorials/binary-search");
    expect(screen.queryByRole("tab")).toBeNull();
    for (const name of ["Code", "Practice", "Quiz"]) {
      expect(screen.getByRole("heading", { name })).toBeTruthy();
    }
    expect(screen.getByText(/Introduction to Algorithms/)).toBeTruthy();
  });

  it("moves between tutorials from the topic list", () => {
    renderAt("/tutorials/binary-search");
    const nav = screen.getByRole("navigation", { name: "Topics" });
    expect(within(nav).getAllByRole("button")).toHaveLength(29);
    fireEvent.click(within(nav).getByRole("button", { name: "Trie" }));
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Trie");
    fireEvent.click(within(nav).getByRole("button", { name: "All tutorials" }));
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("All tutorials");
  });

  it("links to the matching trainer pattern", () => {
    renderAt("/tutorials/bubble-sort");
    expect(
      screen.getByRole("link", { name: "Bubble Sort in the trainer" }).getAttribute("href")
    ).toBe("/algorithm-trainer?pattern=Bubble%20Sort");
  });

  it("scores the quiz once every question is answered", () => {
    renderAt("/tutorials/binary-search");
    const check = screen.getByRole("button", { name: "Check answers" }) as HTMLButtonElement;
    const questions = screen.getAllByRole("group", { name: /^\d\./ });
    expect(questions).toHaveLength(3);
    fireEvent.click(within(questions[0]).getByRole("radio", { name: "O(log n)" }));
    fireEvent.click(within(questions[1]).getByRole("radio", { name: "O(n)" }));
    expect(check.disabled).toBe(true);
    fireEvent.click(within(questions[2]).getByRole("radio", { name: "It is sorted" }));
    expect(check.disabled).toBe(false);
    fireEvent.click(check);
    expect(screen.getByText("2 of 3 correct")).toBeTruthy();
    expect(screen.getByText(/Each comparison halves the remaining range/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(screen.queryByText("2 of 3 correct")).toBeNull();
    expect(screen.getAllByRole("radio").some((r) => (r as HTMLInputElement).checked)).toBe(false);
  });

  it("saves the quiz score, says when it comes back and points to the next step", () => {
    vi.spyOn(Date, "now").mockReturnValue(Date.UTC(2026, 11, 26, 12));
    renderAt("/tutorials/binary-search");
    const questions = screen.getAllByRole("group", { name: /^\d\./ });
    fireEvent.click(within(questions[0]).getByRole("radio", { name: "O(log n)" }));
    fireEvent.click(within(questions[1]).getByRole("radio", { name: "O(n)" }));
    fireEvent.click(within(questions[2]).getByRole("radio", { name: "It is sorted" }));
    fireEvent.click(screen.getByRole("button", { name: "Check answers" }));

    const saved = JSON.parse(localStorage.getItem("quiz.results") ?? "{}");
    expect(saved["binary-search"]).toMatchObject({ correct: 2, total: 3, step: 0 });
    expect(screen.getByText("This quiz comes back for review tomorrow.")).toBeTruthy();
    const next = screen.getByRole("link", { name: /^Up next:/ });
    expect(next.getAttribute("href")).toBe("/algorithm-trainer?pattern=Binary%20Search");
  });

  it("scrolls to the quiz when the address asks for it", () => {
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;
    renderAt("/tutorials/trie#quiz");
    expect(document.getElementById("quiz")?.tagName).toBe("SECTION");
    expect(scroll).toHaveBeenCalled();
  });

  it("marks a tutorial done and shows it on the list", () => {
    renderAt("/tutorials/trie");
    const done = screen.getByRole("button", { name: "Mark as done" });
    expect(done.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(done);
    expect(localStorage.getItem("tutorial-trie")).toBe("completed");
    expect(done.getAttribute("aria-pressed")).toBe("true");
    cleanup();
    renderAt("/tutorials");
    expect(within(screen.getByRole("link", { name: /^Trie/ })).getByText("Done")).toBeTruthy();
  });

  it("styles the tutorial page from theme tokens", () => {
    const source = readFileSync(
      resolve("src/components/features/tutorials/AlgorithmTutorial.tsx"),
      "utf8"
    );
    expect(source).not.toMatch(/theme ===|useTheme|headingGradients/);
    expect(source).not.toMatch(/#[0-9a-fA-F]{3,6}\b/);
    expect(source).not.toMatch(/bg-clip-text|Vibe Check/);
  });

  it("keeps the site's base path in the link back from an unknown tutorial", () => {
    renderAt("/tutorials/not-a-topic", "/algo-trainer");

    expect(screen.getByRole("link", { name: "Browse Tutorials" }).getAttribute("href")).toBe(
      "/algo-trainer/tutorials"
    );
  });

  it("does not log to the console", () => {
    const log = vi.spyOn(console, "log");
    renderAt("/tutorials/binary-search");
    expect(log).not.toHaveBeenCalled();
  });

  it("links to the interview problems that practice the tutorial", async () => {
    renderAt("/tutorials/binary-search");
    const practice = await screen.findByRole("navigation", { name: "Practice problems" });
    const links = Array.from(practice.querySelectorAll("a")).map((a) => a.getAttribute("href"));
    expect(links).toEqual(["/interview/search-rotated", "/interview/eating-speed"]);
  });

  it("shows no practice list when no problem uses the tutorial", async () => {
    renderAt("/tutorials/bubble-sort");
    await screen.findByRole("heading", { level: 2, name: "Bubble Sort" });
    expect(screen.queryByRole("navigation", { name: "Practice problems" })).toBeNull();
  });
});

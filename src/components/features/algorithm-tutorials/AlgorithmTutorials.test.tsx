// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";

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

  it("groups topics in the order they are usually learned", () => {
    renderAt("/tutorials");
    const headings = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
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
    expect(within(card).getByRole("heading", { level: 3 }).textContent).toBe("Binary Search");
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

  it("shows the code for the chosen language", () => {
    renderAt("/tutorials/binary-search");

    fireEvent.mouseDown(screen.getByRole("tab", { name: /Implementation/ }));
    fireEvent.click(screen.getByRole("tab", { name: /Implementation/ }));
    const code = screen.getByText(/def binary_search/);
    const pre = code.closest("pre")!;
    expect(pre.className).toContain("text-left");
    expect(pre.className).not.toContain("language-");
  });

  it("lists only real resources", () => {
    renderAt("/tutorials/binary-search");

    fireEvent.mouseDown(screen.getByRole("tab", { name: /Resources/ }));
    fireEvent.click(screen.getByRole("tab", { name: /Resources/ }));
    expect(screen.queryByText(/Optimization Strategies|Techniques$/)).toBeNull();
    expect(screen.getByText(/Introduction to Algorithms/)).toBeTruthy();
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
    await screen.findByText(/Bubble Sort Tutorial/);
    expect(screen.queryByRole("navigation", { name: "Practice problems" })).toBeNull();
  });
});

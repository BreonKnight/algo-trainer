// @vitest-environment jsdom
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import ProgressView from "@/components/features/progress/ProgressView";

const DAY = 24 * 60 * 60 * 1000;
const NOW = Date.UTC(2026, 11, 26, 12);

const renderProgress = () =>
  render(
    <ThemeProvider>
      <MemoryRouter>
        <ProgressView />
      </MemoryRouter>
    </ThemeProvider>
  );

beforeEach(() => {
  localStorage.clear();
  vi.spyOn(Date, "now").mockReturnValue(NOW);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Progress page", () => {
  it("suggests the first tutorial to someone new", () => {
    renderProgress();
    const next = screen.getByRole("region", { name: "Up next" });
    const link = within(next).getByRole("link", { name: /Bubble Sort/ });
    expect(link.getAttribute("href")).toBe("/tutorials/bubble-sort");
    expect(within(next).getByText("Learn")).toBeTruthy();
  });

  it("lists quizzes due for review with their last score", () => {
    localStorage.setItem("tutorial-trie", "completed");
    localStorage.setItem(
      "quiz.results",
      JSON.stringify({ trie: { correct: 1, total: 3, takenAt: NOW - 2 * DAY, step: 0 } })
    );
    renderProgress();
    const due = screen.getByRole("region", { name: "Due for review" });
    const link = within(due).getByRole("link", { name: /Trie/ });
    expect(link.getAttribute("href")).toBe("/tutorials/trie#quiz");
    expect(within(due).getByText("1 of 3 last time")).toBeTruthy();
  });

  it("says when nothing is due", () => {
    renderProgress();
    const due = screen.getByRole("region", { name: "Due for review" });
    expect(within(due).getByText(/Nothing is due/)).toBeTruthy();
  });

  it("downloads progress as a file", async () => {
    localStorage.setItem("tutorial-trie", "completed");
    let blob: Blob | undefined;
    URL.createObjectURL = vi.fn((b: Blob) => {
      blob = b;
      return "blob:progress";
    }) as typeof URL.createObjectURL;
    URL.revokeObjectURL = vi.fn();
    const click = vi
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => undefined);
    renderProgress();
    fireEvent.click(screen.getByRole("button", { name: "Export progress" }));
    expect(click).toHaveBeenCalled();
    const file = JSON.parse(await blob!.text());
    expect(file.data["tutorial-trie"]).toBe("completed");
  });

  it("asks before replacing progress from a file, then loads it", async () => {
    localStorage.setItem("tutorial-trie", "completed");
    renderProgress();
    const text = JSON.stringify({
      app: "algo-trainer",
      version: 1,
      exportedAt: new Date(NOW).toISOString(),
      data: { "tutorial-heap": "completed" },
    });
    const input = screen.getByLabelText("Import progress") as HTMLInputElement;
    fireEvent.change(input, { target: { files: [new File([text], "progress.json")] } });
    const replace = await screen.findByRole("button", { name: "Replace my progress" });
    expect(localStorage.getItem("tutorial-trie")).toBe("completed");
    fireEvent.click(replace);
    await waitFor(() => expect(localStorage.getItem("tutorial-heap")).toBe("completed"));
    expect(localStorage.getItem("tutorial-trie")).toBeNull();
    expect(screen.getByRole("status").textContent).toMatch(/Progress loaded/);
  });

  it("explains a file it cannot read and changes nothing", async () => {
    localStorage.setItem("tutorial-trie", "completed");
    renderProgress();
    const input = screen.getByLabelText("Import progress") as HTMLInputElement;
    fireEvent.change(input, { target: { files: [new File(["nope"], "progress.json")] } });
    expect((await screen.findByRole("alert")).textContent).toBe(
      "This file is not a progress export."
    );
    expect(screen.queryByRole("button", { name: "Replace my progress" })).toBeNull();
    expect(localStorage.getItem("tutorial-trie")).toBe("completed");
  });
});

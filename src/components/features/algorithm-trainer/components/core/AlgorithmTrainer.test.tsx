// @vitest-environment jsdom
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import AlgorithmTrainer from "@/components/features/algorithm-trainer/components/core/AlgorithmTrainer";
import { useMonsterHunterStore } from "@/components/features/algorithm-trainer/hooks/useMonsterHunterMode";
import { patterns } from "@/components/features/algorithm-trainer/patterns";

vi.mock("@monaco-editor/react", () => ({
  default: ({ value, onChange }: { value?: string; onChange?: (v: string) => void }) => (
    <textarea
      data-testid="monaco"
      value={value ?? ""}
      onChange={(e) => onChange?.(e.target.value)}
    />
  ),
}));

vi.mock("@/components/features/algorithm-trainer/components/visualization/ReplCard", () => ({
  ReplCard: ({ onRunComplete }: { onRunComplete?: () => void }) => (
    <section aria-label="Output">
      <button type="button" onClick={onRunComplete}>
        Finish run
      </button>
    </section>
  ),
}));

const renderPage = (path = "/algorithm-trainer") =>
  render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[path]}>
        <AlgorithmTrainer />
      </MemoryRouter>
    </ThemeProvider>
  );

describe("AlgorithmTrainer", () => {
  beforeEach(() => {
    localStorage.setItem("selectedPattern", "Hash Table");
    useMonsterHunterStore.setState({ enabled: false });
  });

  it("puts the pattern name, picker and navigation in one header", () => {
    renderPage();

    const header = screen.getByRole("banner", { name: "Pattern" });
    const title = within(header).getByRole("heading", { level: 1 });
    expect(title.textContent).toBe("Hash Table");
    expect(title.className).not.toMatch(/\buppercase\b/);
    expect(within(header).getByText(/Data Structures · #\d+/)).toBeTruthy();
    for (const name of ["Previous problem", "Random problem", "Next problem"]) {
      expect(within(header).getByRole("button", { name })).toBeTruthy();
    }
    expect(within(header).getByRole("switch")).toBeTruthy();
    const study = screen.getByRole("region", { name: "Study" });
    expect(within(study).queryByText("Hash Table")).toBeNull();
  });

  it("records a clean run for the current pattern", () => {
    localStorage.removeItem("quiz.trainer");
    renderPage();
    fireEvent.click(screen.getByRole("button", { name: "Finish run" }));
    const runs = JSON.parse(localStorage.getItem("quiz.trainer") ?? "{}");
    expect(Object.keys(runs)).toEqual(["Hash Table"]);
  });

  it("drops the layout menu, drag handles and collapse buttons", () => {
    renderPage();

    expect(screen.queryByRole("button", { name: /layout/i })).toBeNull();
    expect(document.querySelector(".cursor-grab")).toBeNull();
    expect(document.querySelector(".lucide-chevron-up")).toBeNull();
  });

  it("keeps the answer behind its own tab until asked for", () => {
    renderPage();

    expect(screen.getByRole("tab", { name: "Explanation", selected: true })).toBeTruthy();
    fireEvent.mouseDown(screen.getByRole("tab", { name: "Answer" }));
    const reveal = screen.getByRole("button", { name: "Show answer" });
    expect(screen.queryByRole("button", { name: "Copy answer" })).toBeNull();

    fireEvent.click(reveal);
    expect(screen.getByRole("button", { name: "Copy answer" })).toBeTruthy();
    expect(screen.getAllByTestId("monaco").length).toBe(2);
  });

  it("labels the editor tools and draws them in visible colors", () => {
    renderPage();

    const editor = screen.getByRole("region", { name: "Your code" });
    for (const name of ["Copy code", "Smaller font", "Larger font", "Run code"]) {
      expect(within(editor).getByRole("button", { name })).toBeTruthy();
    }
    expect(editor.querySelector(".text-background")).toBeNull();
    expect(screen.getByRole("region", { name: "Output" })).toBeTruthy();
  });

  it("lines up with the study tools bar instead of a narrower column", () => {
    const { container } = renderPage();

    expect(container.querySelector(".max-w-7xl")).toBeNull();
  });

  it("opens the pattern named in the address", () => {
    renderPage("/algorithm-trainer?pattern=Sliding%20Window");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Sliding Window");
  });

  it("opens the current page for an old link to a retired pattern", () => {
    renderPage("/algorithm-trainer?pattern=Trie%20Operations");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Trie");
  });

  it("reopens the current page when the saved pattern was retired", () => {
    localStorage.setItem("selectedPattern", "DFS Graph");
    renderPage();
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("DFS");
  });

  it("links to the interview problems that use the pattern", () => {
    renderPage("/algorithm-trainer?pattern=Sliding%20Window");
    const practice = screen.getByRole("navigation", { name: "Practice problems" });
    const hrefs = within(practice)
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"));
    expect(hrefs).toEqual([
      "/interview/longest-unique-substring",
      "/interview/character-replacement",
    ]);
  });

  it("shows no practice list for a pattern without problems", () => {
    renderPage("/algorithm-trainer?pattern=Bubble%20Sort");
    expect(screen.queryByRole("navigation", { name: "Practice problems" })).toBeNull();
  });

  it("explains the pattern in plain words above the pseudocode", () => {
    renderPage("/algorithm-trainer?pattern=Sliding%20Window");
    const study = screen.getByRole("region", { name: "Study" });
    expect(within(study).getByText(patterns["Sliding Window"]!.description)).toBeTruthy();
  });

  it("labels its panels with what they hold", () => {
    renderPage("/algorithm-trainer?pattern=Hash%20Table");
    expect(screen.getByRole("banner", { name: "Pattern" }).getAttribute("data-label")).toMatch(
      /^PATTERN \d+ \/ \d+$/
    );
    expect(screen.getByRole("region", { name: "Study" }).getAttribute("data-label")).toBe("STUDY");
    expect(screen.getByRole("region", { name: "Your code" }).getAttribute("data-label")).toBe(
      "EDITOR / PY"
    );
  });
});

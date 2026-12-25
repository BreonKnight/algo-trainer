// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import ProblemView from "@/components/features/interview/ProblemView";

vi.mock("@monaco-editor/react", () => ({
  default: () => <textarea data-testid="monaco" />,
}));

vi.mock("@/components/features/interview/grader/useGrader", () => ({
  useGrader: () => ({ run: vi.fn(), warmUp: vi.fn() }),
}));

const renderProblem = (id: string) =>
  render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[`/interview/${id}`]}>
        <Routes>
          <Route path="/interview/:problemId" element={<ProblemView />} />
        </Routes>
      </MemoryRouter>
    </ThemeProvider>
  );

describe("ProblemView hint", () => {
  it("links the hinted pattern to the trainer, tutorial and Python topic", () => {
    renderProblem("longest-unique-substring");
    expect(screen.queryByRole("link", { name: /in the trainer/ })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /Show hint/ }));

    const hrefs = screen
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"))
      .filter((href) => href !== "/interview");
    expect(screen.getByRole("link", { name: /in the trainer/ }).getAttribute("target")).toBe(
      "_blank"
    );
    expect(hrefs).toEqual([
      "/algorithm-trainer?pattern=Sliding%20Window",
      "/python-techniques?topic=dictionaries",
    ]);
  });
});

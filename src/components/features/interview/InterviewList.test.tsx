// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import InterviewList from "@/components/features/interview/InterviewList";

const renderList = () =>
  render(
    <ThemeProvider>
      <MemoryRouter>
        <InterviewList />
      </MemoryRouter>
    </ThemeProvider>
  );

describe("InterviewList", () => {
  it("sits on the shared page background with the study page heading style", () => {
    const { container } = renderList();
    expect(container.querySelector(".page-backdrop")).toBeTruthy();
    const title = screen.getByRole("heading", { level: 1 });
    expect(title.textContent).toBe("Interview Practice");
    expect(title.className).toContain("tracking-tight");
    expect(screen.getByRole("list").className).toContain("bg-card");
  });

  it("styles itself from theme tokens rather than raw variables", () => {
    const source = readFileSync(
      resolve("src/components/features/interview/InterviewList.tsx"),
      "utf8"
    );
    expect(source).not.toMatch(/var\(--/);
  });
});

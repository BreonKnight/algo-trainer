// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import AboutPage from "@/app/AboutPage";
import { ThemeProvider } from "@/components/common/ThemeProvider";
import { problems } from "@/components/features/interview/problems";
import tutorials from "@/data/tutorials.json";

const ROUTES = [
  "/",
  "/progress",
  "/tutorials",
  "/python-techniques",
  "/practice",
  "/systems-design",
  "/algorithm-trainer",
  "/algo-guide",
  "/algorithm-comparison",
  "/cs-math",
];

const renderPage = () =>
  render(
    <ThemeProvider>
      <MemoryRouter>
        <AboutPage />
      </MemoryRouter>
    </ThemeProvider>
  );

describe("AboutPage", () => {
  it("says what the app is in plain words, with counts taken from the data", () => {
    renderPage();

    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("About Algo Trainer");
    const text = document.body.textContent ?? "";
    expect(text).toContain(`${problems.length} timed problems`);
    const tutorialCount = Object.values(tutorials).flat().length;
    expect(text).toContain(`${tutorialCount} tutorials`);
  });

  it("only links to pages that exist, plus the source code", () => {
    renderPage();

    const hrefs = screen.getAllByRole("link").map((a) => a.getAttribute("href") ?? "");
    const internal = hrefs.filter((href) => href.startsWith("/"));
    expect(internal.length).toBeGreaterThan(5);
    for (const href of internal) expect(ROUTES).toContain(href);
    expect(hrefs).toContain("https://github.com/BreonKnight/algo-trainer");
  });

  it("is short and drops the invented claims and marketing copy", () => {
    renderPage();

    const text = document.body.textContent ?? "";
    expect(text.split(/\s+/).length).toBeLessThan(450);
    expect(text).not.toMatch(
      /Konz|Wilkins|best language|Master|Dive into|journey|unlock|seamless|Don't be Afraid/i
    );
    expect(text).not.toMatch(/[–—]/);
  });
});

// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import { Navigation } from "@/components/ui/navigation";

describe("Navigation", () => {
  it("links to the sorting race", () => {
    render(
      <ThemeProvider>
        <MemoryRouter>
          <Navigation />
        </MemoryRouter>
      </ThemeProvider>
    );

    const links = screen.getAllByRole("link", { name: /Sort Race/ });
    expect(links[0].getAttribute("href")).toBe("/algorithm-comparison");
  });

  it("keeps every desktop label on one line and drops icons until there is room", () => {
    render(
      <ThemeProvider>
        <MemoryRouter>
          <Navigation />
        </MemoryRouter>
      </ThemeProvider>
    );

    const link = screen.getAllByRole("link", { name: /Systems Design/ })[0];
    expect(link.className).toMatch(/\bwhitespace-nowrap\b/);
    expect(link.querySelector("svg")?.getAttribute("class")).toMatch(/\bhidden\b.*\b2xl:block\b/);
  });
});

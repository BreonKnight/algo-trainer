// @vitest-environment jsdom
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import { Navigation } from "@/components/ui/navigation";

const renderNav = (path = "/") =>
  render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[path]}>
        <Navigation />
      </MemoryRouter>
    </ThemeProvider>
  );

const desktop = () => screen.getByRole("navigation", { name: "Main" });
const openMenu = (name: RegExp) =>
  fireEvent.keyDown(within(desktop()).getByRole("button", { name }), { key: "Enter" });
const labels = (links: HTMLElement[]) => links.map((link) => link.textContent?.trim());

describe("Navigation", () => {
  it("shows the practice pages directly and groups the rest", () => {
    renderNav();
    expect(labels(within(desktop()).getAllByRole("link"))).toEqual([
      "AlgoTrainer",
      "Interview Practice",
      "Algorithm Trainer",
      "Progress",
      "About",
    ]);
    expect(within(desktop()).getByRole("button", { name: /Learn/ })).toBeTruthy();
    expect(within(desktop()).getByRole("button", { name: /Extras/ })).toBeTruthy();
  });

  it("opens the Learn menu with the study pages", () => {
    renderNav();
    openMenu(/Learn/);
    expect(labels(screen.getAllByRole("menuitem"))).toEqual([
      "Tutorials",
      "Algo Guide",
      "Python",
      "CS Math",
      "Systems Design",
    ]);
  });

  it("puts the sorting race and the scratchpad under Extras", () => {
    renderNav();
    openMenu(/Extras/);
    const items = screen.getAllByRole("menuitem");
    expect(labels(items)).toEqual(["Sort Race", "Python Scratchpad"]);
    expect(items[0].getAttribute("href")).toBe("/algorithm-comparison");
  });

  it.each([
    [/Learn/, "Tutorials"],
    [/Extras/, "Sort Race"],
  ])("closes the %s menu after you pick a page", async (menu, page) => {
    renderNav();
    openMenu(menu);
    fireEvent.click(screen.getByRole("menuitem", { name: page }));
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });

  it("marks a menu as current when you are on one of its pages", () => {
    renderNav("/tutorials/binary-search");
    const learn = within(desktop()).getByRole("button", { name: /Learn/ });
    expect(learn.getAttribute("data-current")).toBe("true");
    const extras = within(desktop()).getByRole("button", { name: /Extras/ });
    expect(extras.getAttribute("data-current")).toBe("false");
  });

  it("lists every page under group headings in the phone menu", () => {
    renderNav();
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    const phone = screen.getByRole("navigation", { name: "Phone" });
    expect(
      within(phone)
        .getAllByRole("heading")
        .map((h) => h.textContent)
    ).toEqual(["Practice", "Learn", "Extras"]);
    expect(within(phone).getAllByRole("link")).toHaveLength(11);
  });

  it("keeps every desktop label on one line", () => {
    renderNav();
    const link = within(desktop()).getByRole("link", { name: /Algorithm Trainer/ });
    expect(link.className).toMatch(/\bwhitespace-nowrap\b/);
  });
});

// @vitest-environment jsdom
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { CheckYourself, StudyLayout } from "@/components/ui/study-page";
import { useTopicParam } from "@/components/ui/study-page-utils";

const groups = [
  {
    label: "First",
    items: [
      { slug: "a", title: "Alpha" },
      { slug: "b", title: "Beta" },
    ],
  },
  { label: "Second", items: [{ slug: "c", title: "Gamma" }] },
];
const extras = [{ slug: "ref", title: "Reference" }];
const slugs = ["a", "b", "c", "ref"];

let currentSearch = "";
function Page() {
  currentSearch = useLocation().search;
  const [slug, open] = useTopicParam(slugs);
  return (
    <StudyLayout
      title="Guide"
      description="A guide."
      groups={groups}
      extras={extras}
      current={slug}
      completed={["b"]}
      onOpen={open}
      label={`PAGE ${slug}`}
    >
      <h2>{slug}</h2>
    </StudyLayout>
  );
}

const renderAt = (path = "/guide") =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Page />
    </MemoryRouter>
  );

beforeEach(() => {
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
});

describe("StudyLayout", () => {
  it("opens the first page when the address names no known page", () => {
    renderAt("/guide?topic=missing");
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("a");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Guide");
  });

  it("lists every page under its group and marks the current one", () => {
    renderAt("/guide?topic=c");
    const nav = screen.getByRole("navigation", { name: "Topics" });
    expect(within(nav).getByText("First")).toBeTruthy();
    expect(within(nav).getByText("Second")).toBeTruthy();
    expect(within(nav).getByRole("button", { name: "Gamma" }).getAttribute("aria-current")).toBe(
      "page"
    );
    expect(within(nav).getByRole("button", { name: "Reference" })).toBeTruthy();
  });

  it("sets each group label apart from the pages listed under it", () => {
    renderAt("/guide");
    const nav = screen.getByRole("navigation", { name: "Topics" });
    const first = within(nav).getByRole("list", { name: "First" });
    expect(
      within(first)
        .getAllByRole("button")
        .map((b) => b.textContent)
    ).toEqual(["Alpha", "Beta, studied"]);
    const label = within(nav).getByText("First");
    expect(label.tagName).not.toBe("BUTTON");
    expect(label.className).toContain("text-foreground");
    expect(label.className).not.toContain("text-muted-foreground");
    expect(first.className).toContain("border-l");
  });

  it("moves through pages in list order and keeps the address in step", () => {
    renderAt("/guide?topic=b");
    expect(screen.getByRole("button", { name: "Previous: Alpha" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Next: Gamma" }));
    expect(currentSearch).toBe("?topic=c");
    fireEvent.click(screen.getByRole("button", { name: "Next: Reference" }));
    expect(currentSearch).toBe("?topic=ref");
    expect((screen.getByRole("button", { name: "Next" }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("offers a page picker for small screens", () => {
    renderAt();
    fireEvent.change(screen.getByLabelText("Topic"), { target: { value: "ref" } });
    expect(currentSearch).toBe("?topic=ref");
  });

  it("marks the pages you have studied in the side list", () => {
    renderAt("/guide");
    const nav = screen.getByRole("navigation", { name: "Topics" });
    expect(within(nav).getByRole("button", { name: "Beta, studied" })).toBeTruthy();
    expect(within(nav).getByRole("button", { name: "Alpha" })).toBeTruthy();
  });

  it("scrolls to a section named in the address", () => {
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;
    render(
      <MemoryRouter initialEntries={["/guide?topic=a#target"]}>
        <StudyLayout
          title="Guide"
          description="A guide."
          groups={groups}
          current="a"
          onOpen={() => undefined}
          label="PAGE a"
        >
          <section id="target">Target</section>
        </StudyLayout>
      </MemoryRouter>
    );
    expect(scroll).toHaveBeenCalled();
  });

  it("puts the panel label on the article", () => {
    renderAt("/guide?topic=b");
    expect(screen.getByRole("article").getAttribute("data-label")).toBe("PAGE b");
  });
});

describe("CheckYourself", () => {
  it("hides the answer until asked", () => {
    render(<CheckYourself question="Two plus two?" answer="Four." />);
    expect(screen.queryByText("Four.")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Show answer" }));
    expect(screen.getByText("Four.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Hide answer" }).getAttribute("aria-expanded")).toBe(
      "true"
    );
  });
});

describe("CheckYourself with a review", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(Date, "now").mockReturnValue(Date.UTC(2026, 11, 26, 12));
  });

  it("asks how it went after the answer is shown and schedules a review", () => {
    render(<CheckYourself question="Two plus two?" answer="Four." page="cs-math" slug="sets" />);
    expect(document.getElementById("check")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Got it" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Show answer" }));
    fireEvent.click(screen.getByRole("button", { name: "Not yet" }));
    const saved = JSON.parse(localStorage.getItem("quiz.checks") ?? "{}");
    expect(saved["cs-math:sets"]).toMatchObject({ correct: 0, total: 1 });
    expect(screen.getByRole("status").textContent).toBe("This comes back for review tomorrow.");
  });

  it("spaces it out further when you got it", () => {
    render(<CheckYourself question="Two plus two?" answer="Four." page="cs-math" slug="sets" />);
    fireEvent.click(screen.getByRole("button", { name: "Show answer" }));
    fireEvent.click(screen.getByRole("button", { name: "Got it" }));
    expect(screen.getByRole("status").textContent).toBe("This comes back for review in 3 days.");
  });
});

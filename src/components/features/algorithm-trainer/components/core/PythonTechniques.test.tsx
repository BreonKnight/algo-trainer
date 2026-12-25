// @vitest-environment jsdom
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import PythonTechniques from "@/components/features/algorithm-trainer/components/core/PythonTechniques";
import { splitIntoParts } from "@/data/pythonTechniques";

let currentSearch = "";
function LocationProbe() {
  currentSearch = useLocation().search;
  return null;
}

function renderAt(path = "/python-techniques") {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[path]}>
        <PythonTechniques />
        <LocationProbe />
      </MemoryRouter>
    </ThemeProvider>
  );
}

const topicTitle = () => screen.getByRole("heading", { level: 2 }).textContent;

beforeEach(() => {
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
});

describe("PythonTechniques", () => {
  it("shows only the first topic at first", () => {
    renderAt();
    expect(topicTitle()).toBe("Control Flow and Error Handling");
    expect(screen.queryByText(/Unique monster parts/)).toBeNull();
  });

  it("switches topic from the topic list and puts it in the address", () => {
    renderAt();
    const nav = screen.getByRole("navigation", { name: "Topics" });
    fireEvent.click(within(nav).getByRole("button", { name: "Sets" }));
    expect(topicTitle()).toBe("Sets");
    expect(currentSearch).toBe("?topic=sets");
  });

  it("opens the topic named in the address", () => {
    renderAt("/python-techniques?topic=heap-queue-heapq");
    expect(topicTitle()).toBe("Heap Queue (heapq)");
  });

  it("falls back to the first topic for an unknown name", () => {
    renderAt("/python-techniques?topic=nope");
    expect(topicTitle()).toBe("Control Flow and Error Handling");
  });

  it("moves between topics with previous and next", () => {
    renderAt();
    expect((screen.getByRole("button", { name: /Previous/ }) as HTMLButtonElement).disabled).toBe(
      true
    );
    fireEvent.click(screen.getByRole("button", { name: /Next: Enumerate, Range and Zip/ }));
    expect(topicTitle()).toBe("Enumerate, Range and Zip");
    fireEvent.click(screen.getByRole("button", { name: /Previous: Control Flow/ }));
    expect(topicTitle()).toBe("Control Flow and Error Handling");
  });

  it("shows one numbered part of a long topic at a time", () => {
    renderAt();
    const parts = screen.getByRole("tablist", { name: "Parts" });
    expect(within(parts).getAllByRole("tab")).toHaveLength(6);
    expect(screen.queryByText(/^# 6\. Context managers/)).toBeNull();
    fireEvent.click(within(parts).getByRole("tab", { name: /Context managers/ }));
    expect(screen.getByText(/^# 6\. Context managers/)).toBeTruthy();
    expect(
      within(parts)
        .getByRole("tab", { name: /Context managers/ })
        .getAttribute("aria-selected")
    ).toBe("true");
  });

  it("starts a new topic at its first part", () => {
    renderAt();
    const parts = () => screen.getByRole("tablist", { name: "Parts" });
    fireEvent.click(within(parts()).getAllByRole("tab")[3]);
    fireEvent.click(screen.getByRole("button", { name: /Next:/ }));
    expect(within(parts()).getAllByRole("tab")[0].getAttribute("aria-selected")).toBe("true");
  });
  it("labels the topic with its number", () => {
    renderAt("/python-techniques?topic=sets");
    expect(screen.getByRole("article").getAttribute("data-label")).toBe("TOPIC 09 / 15");
  });
});

describe("splitIntoParts", () => {
  it("splits on numbered comment headers and keeps every line", () => {
    const code = "# 1. First\na = 1\n\n# 2. Second thing\nb = 2";
    const parts = splitIntoParts(code);
    expect(parts.map((p) => p.label)).toEqual(["First", "Second thing"]);
    expect(parts.map((p) => p.code).join("\n")).toBe(code);
  });

  it("keeps labels short", () => {
    const parts = splitIntoParts(
      "# 1. Range - When you need indices\nx\n# 2. When to use each:\ny"
    );
    expect(parts.map((p) => p.label)).toEqual(["Range", "When to use each"]);
  });

  it("returns the whole code as one part when there are no headers", () => {
    expect(splitIntoParts("x = 1\ny = 2")).toEqual([{ label: "", code: "x = 1\ny = 2" }]);
  });
});

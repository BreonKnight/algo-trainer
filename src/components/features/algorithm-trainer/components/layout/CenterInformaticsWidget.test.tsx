// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CenterInformaticsWidget } from "@/components/features/algorithm-trainer/components/layout/CenterInformaticsWidget";
import { FACTS, TIPS } from "@/components/features/algorithm-trainer/components/layout/tips";

describe("CenterInformaticsWidget", () => {
  it("has no repeated tips or facts", () => {
    expect(new Set(TIPS).size).toBe(TIPS.length);
    expect(new Set(FACTS).size).toBe(FACTS.length);
  });

  it("drops the claims that were wrong or misspelled", () => {
    const all = [...TIPS, ...FACTS].join(" ");
    expect(all).not.toMatch(/Hypatia|Pythagoras|invested|Africas|mathamtician|Two Sums/);
    expect(all).not.toMatch(/parent is greater than the children/);
  });

  it("shows one line at a time and steps forward and back", () => {
    render(<CenterInformaticsWidget />);
    const first = screen.getByTestId("tip-text").textContent;
    expect(screen.getByTestId("tip-text").parentElement?.className).toMatch(/\btext-left\b/);

    fireEvent.click(screen.getByRole("button", { name: "Next tip" }));
    const second = screen.getByTestId("tip-text").textContent;
    expect(second).not.toBe(first);

    fireEvent.click(screen.getByRole("button", { name: "Previous tip" }));
    expect(screen.getByTestId("tip-text").textContent).toBe(first);
  });
});

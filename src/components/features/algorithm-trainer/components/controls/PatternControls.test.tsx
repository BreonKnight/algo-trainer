// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import { PatternControls } from "@/components/features/algorithm-trainer/components/controls/PatternControls";

const setup = () => {
  const handlers = {
    onPreviousPattern: vi.fn(),
    onNextPattern: vi.fn(),
    onRandomPattern: vi.fn(),
  };
  const view = render(
    <ThemeProvider>
      <input aria-label="search" />
      <div contentEditable data-testid="editable" />
      <div className="monaco-editor">
        <textarea aria-label="code" />
      </div>
      <PatternControls {...handlers} />
    </ThemeProvider>
  );
  return { ...handlers, view };
};

describe("PatternControls", () => {
  it("moves between problems with the arrow keys when nothing is being typed in", () => {
    const { onPreviousPattern, onNextPattern } = setup();

    fireEvent.keyDown(document.body, { key: "ArrowRight" });
    fireEvent.keyDown(document.body, { key: "ArrowLeft" });

    expect(onNextPattern).toHaveBeenCalledTimes(1);
    expect(onPreviousPattern).toHaveBeenCalledTimes(1);
  });

  it("leaves the arrow keys alone while typing in a field or the editor", () => {
    const { onPreviousPattern, onNextPattern } = setup();

    fireEvent.keyDown(screen.getByLabelText("search"), { key: "ArrowRight" });
    fireEvent.keyDown(screen.getByLabelText("code"), { key: "ArrowLeft" });
    fireEvent.keyDown(screen.getByTestId("editable"), { key: "ArrowRight" });

    expect(onNextPattern).not.toHaveBeenCalled();
    expect(onPreviousPattern).not.toHaveBeenCalled();
  });

  it("ignores arrow keys pressed with a modifier", () => {
    const { onNextPattern } = setup();

    fireEvent.keyDown(document.body, { key: "ArrowRight", altKey: true });
    fireEvent.keyDown(document.body, { key: "ArrowRight", metaKey: true });

    expect(onNextPattern).not.toHaveBeenCalled();
  });

  it("names its buttons and does not float over the page", () => {
    const { onRandomPattern, view } = setup();

    fireEvent.click(screen.getByRole("button", { name: "Random problem" }));
    expect(onRandomPattern).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Previous problem" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Next problem" })).toBeTruthy();
    expect(view.container.querySelector(".fixed")).toBeNull();
  });
});

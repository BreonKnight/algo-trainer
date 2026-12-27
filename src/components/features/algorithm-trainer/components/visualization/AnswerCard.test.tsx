// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import { AnswerCard } from "@/components/features/algorithm-trainer/components/visualization/AnswerCard";
import { useMonsterHunterStore } from "@/components/features/algorithm-trainer/hooks/useMonsterHunterMode";
import { patterns } from "@/components/features/algorithm-trainer/patterns";

vi.mock("@monaco-editor/react", () => ({
  default: ({ value }: { value?: string }) => (
    <textarea data-testid="monaco" readOnly value={value ?? ""} />
  ),
}));

const page = patterns["Bridges"] as { implementation: string; example: string };

const shown = (monsterHunter: boolean, view: "code" | "example") => {
  useMonsterHunterStore.setState({ enabled: monsterHunter });
  const { unmount } = render(
    <ThemeProvider>
      <AnswerCard currentPattern="Bridges" showAnswer setShowAnswer={vi.fn()} />
    </ThemeProvider>
  );
  if (view === "example") fireEvent.click(screen.getByRole("button", { name: "example" }));
  const value = (screen.getByTestId("monaco") as HTMLTextAreaElement).value;
  unmount();
  return value;
};

describe("AnswerCard", () => {
  afterEach(() => useMonsterHunterStore.setState({ enabled: false }));

  it("shows the page's checked code and example", () => {
    expect(shown(false, "code")).toBe(page.implementation);
    expect(shown(false, "example")).toBe(page.example);
  });

  it("shows the same checked code and example in Monster Hunter mode", () => {
    expect(shown(true, "code")).toBe(page.implementation);
    expect(shown(true, "example")).toBe(page.example);
  });
});

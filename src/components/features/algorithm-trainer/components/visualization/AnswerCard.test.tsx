// @vitest-environment jsdom
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import { AnswerCard } from "@/components/features/algorithm-trainer/components/visualization/AnswerCard";
import { monsterHunterAnswers } from "@/components/features/algorithm-trainer/data/monster-hunter/answers";
import { useMonsterHunterStore } from "@/components/features/algorithm-trainer/hooks/useMonsterHunterMode";
import { patterns } from "@/components/features/algorithm-trainer/patterns";

vi.mock("@monaco-editor/react", () => ({
  default: ({ value }: { value?: string }) => (
    <textarea data-testid="monaco" readOnly value={value ?? ""} />
  ),
}));

const page = patterns["Bridges"] as { implementation: string; example: string };

const shown = async (monsterHunter: boolean, view: "code" | "example", expected: string) => {
  useMonsterHunterStore.setState({ enabled: monsterHunter });
  const { unmount } = render(
    <ThemeProvider>
      <AnswerCard currentPattern="Bridges" showAnswer setShowAnswer={vi.fn()} />
    </ThemeProvider>
  );
  if (view === "example") fireEvent.click(screen.getByRole("button", { name: "example" }));
  await waitFor(() =>
    expect((screen.getByTestId("monaco") as HTMLTextAreaElement).value).toBe(expected)
  );
  unmount();
};

describe("AnswerCard", () => {
  afterEach(() => useMonsterHunterStore.setState({ enabled: false }));

  it("shows the page's checked code and example", async () => {
    await shown(false, "code", page.implementation ?? "");
    await shown(false, "example", page.example ?? "");
  });

  it("shows the themed answer and example in Monster Hunter mode", async () => {
    const themed = monsterHunterAnswers["Bridges"];
    expect(themed).toBeDefined();
    await shown(true, "code", themed?.implementation ?? "");
    await shown(true, "example", themed?.example ?? "");
  });

  it("falls back to the page's own answer when a themed one is missing", async () => {
    const saved = monsterHunterAnswers["Bridges"];
    delete monsterHunterAnswers["Bridges"];
    try {
      await shown(true, "code", page.implementation ?? "");
      await shown(true, "example", page.example ?? "");
    } finally {
      if (saved) monsterHunterAnswers["Bridges"] = saved;
    }
  });
});

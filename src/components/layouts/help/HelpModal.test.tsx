// @vitest-environment jsdom
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { HelpModal } from "@/components/layouts/help/HelpModal";

const open = () => {
  render(<HelpModal />);
  fireEvent.click(screen.getByRole("button", { name: /how to use/i }));
  return screen.getByRole("dialog");
};

const listUnder = (dialog: HTMLElement, heading: string) =>
  within(within(dialog).getByText(heading).parentElement!)
    .getAllByRole("listitem")
    .map((li) => li.textContent);

describe("HelpModal", () => {
  it("groups the pages the same way as the menu", () => {
    const dialog = open();
    expect(listUnder(dialog, "Practice")).toEqual([
      "Interview Practice",
      "Algorithm Trainer",
      "Progress",
    ]);
    expect(listUnder(dialog, "Learn")).toEqual([
      "Tutorials",
      "Algo Guide",
      "Python Techniques",
      "CS Math",
      "Systems Design",
    ]);
    expect(listUnder(dialog, "Extras")).toEqual(["Sort Race", "Python Scratchpad"]);
  });

  it("does not promise achievements that no longer exist", () => {
    expect(open().textContent).not.toMatch(/achievement|pattern completion/i);
  });
});

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

const DROPDOWNS = [
  "src/components/ui/select.tsx",
  "src/components/ui/dropdown-menu.tsx",
  "src/components/theme/ThemeSelectorDropdown.tsx",
  "src/components/features/algorithm-trainer/components/core/AlgorithmSelector.tsx",
];

const read = (file: string) => readFileSync(resolve(file), "utf8");

describe("dropdown items", () => {
  it.each(DROPDOWNS)("%s keeps the theme text color on hovered and focused items", (file) => {
    const rows = (read(file).match(/["`][^"`]*(hover|focus):bg-[^"`]*["`]/g) ?? []).join("\n");
    expect(rows).not.toBe("");
    expect(rows).not.toMatch(
      /(hover|focus|data-\[[^\]]+\]|aria-selected):text-(?!foreground\b|main\b)/
    );
    expect(rows).not.toContain("text-accent-foreground");
    expect(rows).not.toMatch(/focus:bg-accent(?![\w/])/);
  });

  it("styles the chosen algorithm from aria-selected, which the item actually sets", () => {
    const source = read(DROPDOWNS[3]);
    expect(source).toContain("aria-selected={algorithm === currentPattern}");
    expect(source).not.toContain("data-[state=selected]");
    expect(source).toContain("aria-selected:font-semibold");
  });
});

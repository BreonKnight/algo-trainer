// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { render } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import { THEMES, savedTheme, themeLabel } from "@/components/theme/theme-constants";

const BRANDED = /snes|ps2|re2|\bmh\b|kingdom|fortnite|playstation|nintendo|capcom/i;

describe("theme names", () => {
  it("uses names nobody else owns", () => {
    for (const theme of THEMES) {
      expect(theme).not.toMatch(BRANDED);
      expect(themeLabel(theme)).not.toMatch(BRANDED);
    }
    expect(THEMES).toEqual(
      expect.arrayContaining([
        "16-bit",
        "memory-card",
        "survival-horror",
        "wilds",
        "starlight",
        "storm",
      ])
    );
  });

  it("shows readable labels", () => {
    expect(themeLabel("16-bit")).toBe("16 Bit");
    expect(themeLabel("survival-horror")).toBe("Survival Horror");
    expect(themeLabel("gen-x-soft-club")).toBe("Gen X Soft Club");
  });

  it("carries old saved themes over to their new names", () => {
    expect(savedTheme("snes")).toBe("16-bit");
    expect(savedTheme("ps2")).toBe("memory-card");
    expect(savedTheme("re2")).toBe("survival-horror");
    expect(savedTheme("mh")).toBe("wilds");
    expect(savedTheme("kingdom-hearts")).toBe("starlight");
    expect(savedTheme("fortnite")).toBe("storm");
    expect(savedTheme("nord")).toBe("nord");
    expect(savedTheme("made-up")).toBeNull();
    expect(savedTheme(null)).toBeNull();
  });

  it("has no styles left under the old names", () => {
    const sources = ["src/index.css", "src/styles/theme-polish.css", "tailwind.config.js"]
      .map((file) => readFileSync(resolve(file), "utf8"))
      .join("\n");
    expect(sources).not.toMatch(/theme-(snes|ps2|re2|mh|kingdom-hearts|fortnite)\b|snes-/);
  });
});

describe("ThemeProvider", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = "";
  });

  it("moves an old saved theme to its new name", () => {
    localStorage.setItem("theme", "re2");
    render(<ThemeProvider>{null}</ThemeProvider>);
    expect(localStorage.getItem("theme")).toBe("survival-horror");
    expect(document.documentElement.classList.contains("theme-survival-horror")).toBe(true);
  });

  it("falls back when the saved theme no longer exists", () => {
    localStorage.setItem("theme", "made-up");
    render(<ThemeProvider>{null}</ThemeProvider>);
    expect(localStorage.getItem("theme")).toBe("dracula");
  });
});

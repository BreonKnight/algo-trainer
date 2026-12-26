// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import { ClickableNotation } from "@/components/features/algorithm-trainer/components/controls/ClickableNotation";

const renderIn = (theme: string) => {
  localStorage.setItem("theme", theme);
  render(
    <ThemeProvider>
      <ClickableNotation notationKey="elementOf" paletteIndex={1} />
    </ThemeProvider>
  );
  return screen.getByRole("button");
};

describe("ClickableNotation", () => {
  afterEach(() => localStorage.clear());

  it.each(["dracula", "light", "nord", "survival-horror", "wilds", "solarized"])(
    "draws the %s symbol in the theme's text color, not on a solid accent",
    (theme) => {
      const button = renderIn(theme);

      expect(button.className).toContain("text-foreground");
      expect(button.className).toContain("bg-secondary");
      expect(button.className).not.toMatch(/\btext-white\b/);
    }
  );

  it("keeps the solid console colors for the 16 Bit theme, which set their own text color", () => {
    expect(renderIn("16-bit").className).toContain("bg-[#00a800] text-white");
  });
});

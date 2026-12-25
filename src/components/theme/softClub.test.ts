import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import postcss, { type Rule } from "postcss";
import { describe, expect, it } from "vitest";

const css = postcss.parse(readFileSync(resolve("src/index.css"), "utf8"));
const THEME = ".theme-gen-x-soft-club";

const decls = (selectorPart: string, { reducedMotion = false } = {}) => {
  const found: Record<string, string> = {};
  css.walkRules((rule: Rule) => {
    const inReduced =
      rule.parent?.type === "atrule" &&
      /prefers-reduced-motion:\s*reduce/.test((rule.parent as postcss.AtRule).params);
    if (inReduced !== reducedMotion) return;
    if (!rule.selector.includes(THEME) || !rule.selector.includes(selectorPart)) return;
    rule.walkDecls((d) => {
      found[d.prop] = d.value;
    });
  });
  return found;
};

describe("Gen X Soft Club styling", () => {
  it("gives primary buttons a glossy highlight and a light sweep on hover", () => {
    const button = decls('[data-variant="default"]');
    expect(button["background-image"]).toMatch(/linear-gradient/);
    expect(button["box-shadow"]).toMatch(/inset/);
    expect(decls('[data-variant="default"]::after')["background"]).toMatch(/linear-gradient/);
    expect(decls('[data-variant="default"]:hover::after')["transform"]).toBeDefined();
  });

  it("draws cards with a silver edge", () => {
    expect(decls(".bg-card")["box-shadow"]).toMatch(/0 0 0 1px/);
  });

  it("prints small technical labels from data-label", () => {
    const label = decls("[data-label]::before");
    expect(label["content"]).toBe("attr(data-label)");
    expect(label["font-family"]).toMatch(/mono/i);
    expect(label["text-transform"]).toBe("uppercase");
    expect(decls(".label-echo")["clip"]).toBeDefined();
  });

  it("lets the grid and the drifting orbs show, and stills them for reduced motion", () => {
    expect(decls(".backdrop-grid")["background-image"]).toMatch(/linear-gradient/);
    expect(decls(".backdrop-orb")["animation"]).toMatch(/soft-club-drift/);
    expect(decls(".backdrop-orb", { reducedMotion: true })["animation"]).toBe("none");
    expect(decls('[data-variant="default"]::after', { reducedMotion: true })["display"]).toBe(
      "none"
    );
  });

  it("sets titles and the wordmark in a wide display face that ships with the app", () => {
    expect(decls("h1")["font-family"]).toMatch(/Michroma/);
    expect(readFileSync(resolve("src/main.tsx"), "utf8")).toMatch(/@fontsource\/michroma/);
  });

  it("turns spinners into a spinning disc and thins the scrollbars", () => {
    expect(decls(".animate-spin.rounded-full")["background"]).toMatch(/conic-gradient/);
    expect(decls("")["scrollbar-color"]).toBeDefined();
  });

  it("puts toasts and dialogs on frosted glass", () => {
    expect(decls("[data-sonner-toast]")["backdrop-filter"]).toMatch(/blur/);
    expect(decls('[role="dialog"]')["backdrop-filter"]).toMatch(/blur/);
  });
});

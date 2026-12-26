import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import postcss, { type AtRule, type Rule } from "postcss";
import { describe, expect, it } from "vitest";

import { POLISHED_THEMES } from "@/components/theme/theme-constants";

const polishCss = readFileSync(resolve("src/styles/theme-polish.css"), "utf8");
const polish = postcss.parse(polishCss);
const indexCss = readFileSync(resolve("src/index.css"), "utf8");

const TOKENS = [
  "--display-font",
  "--display-weight",
  "--display-tracking",
  "--wordmark-font",
  "--wordmark-weight",
  "--wordmark-tracking",
  "--label-font",
  "--label-text",
  "--label-bg",
  "--label-border",
  "--label-radius",
  "--button-face",
  "--button-face-hover",
  "--button-text-strong",
  "--button-finish",
  "--button-depth",
  "--button-sweep",
  "--outline-finish",
  "--outline-depth",
  "--card-surface",
  "--card-edge",
  "--glass-blur",
  "--grid-line",
  "--grid-size",
  "--orb-1",
  "--orb-2",
  "--orb-3",
  "--orb-opacity",
  "--orb-blur",
  "--spinner-face",
  "--spinner-radius",
  "--scrollbar-thumb",
  "--toast-surface",
  "--dialog-surface",
];

const tokensFor = (theme: string) => {
  const vars: Record<string, string> = {};
  polish.walkRules((rule: Rule) => {
    if (rule.selector.trim() !== `.theme-${theme}`) return;
    rule.walkDecls(/^--/, (d) => {
      vars[d.prop] = d.value;
    });
  });
  return vars;
};

const sharedDecls = (part: string, { reducedMotion = false } = {}) => {
  const found: Record<string, string> = {};
  polish.walkRules((rule: Rule) => {
    const inReduced =
      rule.parent?.type === "atrule" &&
      /prefers-reduced-motion:\s*reduce/.test((rule.parent as AtRule).params);
    if (inReduced !== reducedMotion || !rule.selector.startsWith(":is(")) return;
    const target = rule.selector.replace(/^:is\([^)]*\)\s*/, "").replace(/\s+/g, " ");
    if (target !== part) return;
    for (const theme of POLISHED_THEMES) expect(rule.selector).toContain(`.theme-${theme}`);
    rule.walkDecls((d) => {
      found[d.prop] = d.value;
    });
  });
  return found;
};

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

describe("theme polish", () => {
  it.each(POLISHED_THEMES)("%s fills in every value the shared rules read", (theme) => {
    const vars = tokensFor(theme);
    expect(TOKENS.filter((t) => !(t in vars))).toEqual([]);
  });

  it.each(POLISHED_THEMES)("%s keeps labels and primary buttons readable", (theme) => {
    const vars = tokensFor(theme);
    expect(contrast(vars["--label-text"], vars["--label-bg"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(vars["--button-text-strong"], vars["--button-face"])).toBeGreaterThanOrEqual(
      4.5
    );
    expect(
      contrast(vars["--button-text-strong"], vars["--button-face-hover"])
    ).toBeGreaterThanOrEqual(4.5);
  });

  it("styles buttons, cards, labels, backdrop, spinner and glass for every polished theme", () => {
    expect(sharedDecls('[data-variant="default"]')["background-color"]).toBe("var(--button-face)");
    expect(sharedDecls('[data-variant="default"]:hover::after')["transform"]).toBeDefined();
    expect(sharedDecls(".bg-card")["box-shadow"]).toBe("var(--card-edge)");
    expect(sharedDecls("[data-label]::before")["content"]).toBe("attr(data-label)");
    expect(sharedDecls(".label-echo")["clip"]).toBeDefined();
    expect(sharedDecls(".backdrop-grid")["background-image"]).toMatch(/var\(--grid-line\)/);
    expect(sharedDecls(".backdrop-orb")["animation"]).toMatch(/theme-drift/);
    expect(sharedDecls(".animate-spin.rounded-full")["background"]).toBe("var(--spinner-face)");
    expect(sharedDecls("[data-sonner-toast]")["backdrop-filter"]).toMatch(/--glass-blur/);
    expect(sharedDecls('[role="dialog"]')["background-color"]).toBe("var(--dialog-surface)");
    expect(sharedDecls("h1")["font-family"]).toBe("var(--display-font)");
  });

  it("stills the backdrop and the button sweep for reduced motion", () => {
    expect(sharedDecls(".backdrop-orb", { reducedMotion: true })["animation"]).toBe("none");
    expect(sharedDecls('[data-variant="default"]::after', { reducedMotion: true })["display"]).toBe(
      "none"
    );
  });

  it("gives each theme its own character", () => {
    expect(tokensFor("gen-x-soft-club")["--display-font"]).toMatch(/Michroma/);
    expect(tokensFor("light")["--display-font"]).toMatch(/Inter/);
    expect(tokensFor("light")["--orb-opacity"]).toBe("0");
    expect(tokensFor("light")["--button-sweep"]).toBe("none");
    expect(tokensFor("dracula")["--card-edge"]).toMatch(/0 0 \d+px/);
    expect(tokensFor("nord")["--spinner-radius"]).not.toBe("50%");
  });

  it("keeps Light's plain buttons clear so tabs and menus do not look pressed", () => {
    const clear: string[] = [];
    polish.walkRules((rule: Rule) => {
      rule.walkDecls("background-color", (d) => {
        if (d.value === "transparent") clear.push(rule.selector);
      });
    });
    expect(clear).toContain(":where(.theme-light) button");
  });

  it("keeps Nord's red and blue readable on its indigo panels", () => {
    const nord = tokensFor("nord");
    for (const accent of ["--accent", "--accent2"]) {
      expect(contrast(nord[accent], nord["--card-surface"]), accent).toBeGreaterThanOrEqual(4.5);
    }
    const repl = readFileSync(
      resolve("src/components/features/algorithm-trainer/components/visualization/ReplCard.tsx"),
      "utf8"
    );
    expect(repl.slice(repl.indexOf("nord: {"), repl.indexOf('"16-bit": {'))).toContain("#1e1852");
  });

  it("colors Nord's buttons by what they are, not where they sit", () => {
    expect(indexCss).not.toMatch(/\.theme-nord \.flex\.items-center:nth-child/);
  });

  it("ships its fonts and stylesheet with the app", () => {
    const main = readFileSync(resolve("src/main.tsx"), "utf8");
    expect(main).toMatch(/@fontsource\/michroma/);
    expect(main).toMatch(/@fontsource-variable\/inter/);
    expect(main).toMatch(/styles\/theme-polish\.css/);
  });
});

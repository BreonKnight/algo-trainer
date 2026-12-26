import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import postcss from "postcss";
import { describe, expect, it } from "vitest";

import { THEMES } from "@/components/theme/theme-constants";
import { prismThemes } from "@/lib/pseudocode/prismThemes";
import { monacoThemes } from "@/lib/theme";

const css = postcss.parse(readFileSync(resolve("src/index.css"), "utf8"));

const varsFor = (theme: string) => {
  const vars: Record<string, string> = {};
  css.walkRules(`.theme-${theme}`, (rule) => {
    rule.walkDecls(/^--/, (decl) => {
      vars[decl.prop] = decl.value;
    });
  });
  return vars;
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

describe("themes", () => {
  it("keeps default values from overriding a theme's own border and focus ring", () => {
    const mixed: string[] = [];
    css.walkRules((rule) => {
      if (rule.selectors.includes(":root") && rule.selectors.some((x) => x.startsWith(".theme-")))
        mixed.push(rule.selector);
    });
    expect(mixed).toEqual([]);
  });

  it("leaves link colors to utility classes so hovered menu items keep their text color", () => {
    const loud: string[] = [];
    css.walkRules((rule) => {
      if (rule.selectors.some((x) => /^a(:hover)?$/.test(x.trim())))
        rule.walkDecls("color", () => {
          loud.push(rule.selector);
        });
    });
    expect(loud).toEqual([]);
  });

  it("tells the browser whether each theme is light or dark so form controls match it", () => {
    const scheme: Record<string, string> = {};
    const bg: Record<string, string> = {};
    css.walkRules((rule) => {
      for (const selector of rule.selectors) {
        const id = selector.match(/^\.theme-([\w-]+)$/)?.[1];
        if (!id) continue;
        rule.each((node) => {
          if (node.type !== "decl") return;
          if (node.prop === "color-scheme") scheme[id] = node.value;
          if (node.prop === "--bg-main") bg[id] = node.value.split(" ")[0];
        });
      }
    });
    for (const id of THEMES) {
      expect(bg[id], id).toMatch(/^#[0-9a-f]{6}$/i);
      expect(scheme[id], id).toBe(luminance(bg[id]) > 0.5 ? "light" : "dark");
    }
  });

  it("gives every theme a logo gradient so the nav logo never vanishes", () => {
    const nav = readFileSync(resolve("src/components/ui/navigation.tsx"), "utf8");
    for (const theme of THEMES) {
      expect(nav, theme).toContain(`.gradient-text-${theme} {`);
    }
  });

  it("gives every theme an editor theme and a pseudocode theme", () => {
    for (const theme of THEMES) {
      expect(monacoThemes[theme], theme).toBeTruthy();
      expect(prismThemes[theme], theme).toBeTruthy();
    }
  });

  describe("Gen X Soft Club", () => {
    const vars = varsFor("gen-x-soft-club");

    it("is offered in the theme list", () => {
      expect(THEMES).toContain("gen-x-soft-club");
    });

    it("sets every color the app reads", () => {
      for (const name of [
        "--bg-main",
        "--bg-secondary",
        "--text-main",
        "--text-secondary",
        "--accent",
        "--accent2",
        "--accent3",
        "--accent4",
        "--border",
        "--focus-ring",
        "--gradient-from",
        "--gradient-to",
        "--card-bg",
        "--code-bg-gen-x-soft-club",
        "--media-gradient",
      ]) {
        expect(vars[name], name).toBeTruthy();
      }
    });

    it("keeps text readable on the page, on cards and on primary buttons", () => {
      expect(contrast(vars["--text-main"], vars["--bg-main"])).toBeGreaterThanOrEqual(7);
      expect(contrast(vars["--text-main"], vars["--card-bg"])).toBeGreaterThanOrEqual(7);
      expect(contrast(vars["--text-secondary"], vars["--bg-main"])).toBeGreaterThanOrEqual(4.5);
      expect(contrast(vars["--accent"], vars["--bg-main"])).toBeGreaterThanOrEqual(4.5);
    });

    it("uses a light editor so code matches the page", () => {
      expect(monacoThemes["gen-x-soft-club"].base).toBe("vs");
    });
  });
});

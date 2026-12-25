import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import postcss from "postcss";
import { describe, expect, it } from "vitest";

const splitTopLevel = (selector: string) => {
  const parts: string[] = [];
  let depth = 0;
  let current = "";
  for (const char of selector) {
    if (char === "(") depth++;
    if (char === ")") depth--;
    if (char === "," && depth === 0) {
      parts.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  parts.push(current.trim());
  return parts;
};

const wrappedInWhere = (selector: string) => {
  if (!selector.startsWith(":where(")) return false;
  let depth = 0;
  for (let i = ":where".length; i < selector.length; i++) {
    if (selector[i] === "(") depth++;
    if (selector[i] === ")") depth--;
    if (depth === 0) return i === selector.length - 1;
  }
  return false;
};

describe("global element rules in index.css", () => {
  it("never outrank Tailwind's color classes on buttons, inputs and bordered elements", () => {
    const root = postcss.parse(readFileSync(resolve("src/index.css"), "utf8"));
    const offenders: string[] = [];

    root.walkRules((rule) => {
      const setsColor = rule.nodes.some(
        (node) => node.type === "decl" && ["border-color", "background-color"].includes(node.prop)
      );
      if (!setsColor) return;
      for (const selector of splitTopLevel(rule.selector)) {
        if (selector.startsWith(".theme-")) continue;
        if (!/\b(button|input|select|textarea)\b|\.border\b/.test(selector)) continue;
        if (/^(button|input|select|textarea)$/.test(selector)) continue;
        if (!wrappedInWhere(selector)) offenders.push(selector);
      }
    });

    expect(offenders).toEqual([]);
  });

  it("colors code blocks from the theme instead of a fixed light gray", () => {
    const root = postcss.parse(readFileSync(resolve("src/index.css"), "utf8"));
    const fixed: string[] = [];

    root.walkRules((rule) => {
      if (rule.selector.startsWith(".theme-")) return;
      if (!splitTopLevel(rule.selector).some((s) => /(^|\(|\s)(code|pre)\b/.test(s))) return;
      rule.walkDecls(/^background(-color)?$/, (decl) => {
        if (/#[0-9a-f]{3,8}\b|rgb\(/i.test(decl.value))
          fixed.push(`${rule.selector}: ${decl.value}`);
      });
    });

    expect(fixed).toEqual([]);
  });

  it("leaves room under gradient text so descenders are not cut off", () => {
    const root = postcss.parse(readFileSync(resolve("src/index.css"), "utf8"));
    const padded = new Set<string>();

    root.walkRules((rule) => {
      const pad = rule.nodes.find((node) => node.type === "decl" && node.prop === "padding-bottom");
      if (!pad) return;
      for (const name of ["bg-clip-text", "animated-gradient-text"]) {
        if (new RegExp(`\\.${name}\\b`).test(rule.selector)) padded.add(name);
      }
    });

    expect([...padded].sort()).toEqual(["animated-gradient-text", "bg-clip-text"]);
  });
});

describe("App.css", () => {
  it("no longer carries the Vite starter rules that centered every paragraph", () => {
    const root = postcss.parse(readFileSync(resolve("src/App.css"), "utf8"));
    const selectors: string[] = [];
    const textAlign: string[] = [];
    root.walkRules((rule) => {
      selectors.push(rule.selector);
      rule.walkDecls("text-align", (decl) => {
        textAlign.push(`${rule.selector} ${decl.value}`);
      });
    });

    expect(textAlign).toEqual([]);
    expect(selectors.filter((s) => /\.(logo|card|read-the-docs)\b/.test(s))).toEqual([]);
  });
});

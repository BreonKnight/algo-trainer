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
});

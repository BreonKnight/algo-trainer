import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

import postcss from "postcss";
import tailwind from "tailwindcss";
import { describe, expect, it } from "vitest";

const generate = async (classes: string) => {
  const { default: config } = await import(pathToFileURL(resolve("tailwind.config.js")).href);
  const result = await postcss([
    tailwind({ ...config, content: [{ raw: classes, extension: "html" }], safelist: [] }),
  ]).process("@tailwind utilities;", { from: undefined });
  return result.css;
};

describe("tailwind theme colors", () => {
  it.each([
    ["bg-background", "var(--bg-main)"],
    ["bg-background/60", "var(--bg-main) 60%"],
    ["border-border", "var(--border)"],
    ["text-muted-foreground", "color-mix(in srgb, var(--text-main) 70%, var(--bg-main))"],
    ["bg-primary", "var(--accent)"],
    ["bg-accent2/20", "var(--accent2) 20%"],
    ["bg-card", "var(--card-bg, var(--bg-secondary))"],
    ["ring-ring", "var(--focus-ring, var(--accent))"],
  ])("generates %s from the theme variables", async (className, expected) => {
    expect(await generate(className)).toContain(expected);
  });
});

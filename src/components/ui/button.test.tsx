// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Button } from "@/components/ui/button";

describe("Button", () => {
  it.each([
    ["icon", /\bp-0\b/],
    ["sm", /\bpy-0\b/],
    ["lg", /\bpy-0\b/],
  ] as const)(
    "sets its own padding at size %s so the global button padding cannot squeeze the content",
    (size, padding) => {
      render(<Button size={size}>x</Button>);
      expect(screen.getByRole("button").className).toMatch(padding);
    }
  );
});

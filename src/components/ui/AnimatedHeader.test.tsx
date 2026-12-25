// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AnimatedHeader } from "@/components/ui/AnimatedHeader";

describe("AnimatedHeader", () => {
  it("centers its title and subtitle without relying on a page wide rule", () => {
    render(<AnimatedHeader title="Title" subtitle="Subtitle" />);

    expect(screen.getByRole("heading", { level: 1 }).className).toMatch(/\btext-center\b/);
    expect(screen.getByText("Subtitle").className).toMatch(/\btext-center\b/);
  });
});

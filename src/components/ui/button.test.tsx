// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Button } from "@/components/ui/button";

describe("Button", () => {
  it("says which variant it is so themes can style it", () => {
    render(
      <>
        <Button>Run</Button>
        <Button variant="outline">Copy</Button>
      </>
    );
    expect(screen.getByRole("button", { name: "Run" }).getAttribute("data-variant")).toBe(
      "default"
    );
    expect(screen.getByRole("button", { name: "Copy" }).getAttribute("data-variant")).toBe(
      "outline"
    );
  });
});

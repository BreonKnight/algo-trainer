// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Background } from "@/components/ui/background";

describe("Background", () => {
  it("draws its fixed layers once even when a page nests a second Background", () => {
    const { container } = render(
      <Background>
        <Background>
          <p>content</p>
        </Background>
      </Background>
    );

    expect(screen.getByText("content")).toBeTruthy();
    expect(container.querySelectorAll(".fixed").length).toBe(4);
  });
});

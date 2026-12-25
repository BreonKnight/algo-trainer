// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import { chapters } from "@/components/features/systemsDesign/chapters";
import SystemsDesign from "@/components/features/systemsDesign/SystemsDesign";

describe("SystemsDesign", () => {
  it("lists every chapter in normal page flow so cards never overlap", () => {
    render(
      <ThemeProvider>
        <SystemsDesign />
      </ThemeProvider>
    );

    for (const chapter of chapters) {
      const title = screen.getByText(chapter.title);
      expect(title.closest("[style*='position: absolute']")).toBeNull();
    }
  });
});

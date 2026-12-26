import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

const read = (path: string) => readFileSync(resolve(path), "utf8");

describe("page height", () => {
  it("makes only the outer app shell a full screen tall", () => {
    const app = read("src/App.tsx");
    expect(app.match(/min-h-screen/g)).toHaveLength(1);
    expect(app).toMatch(/min-h-screen[^"]*flex-col|flex-col[^"]*min-h-screen/);
    expect(app).toMatch(/<main className=\{?[^>]*flex-1/);
    expect(app).not.toMatch(/(?<![\w-])h-screen/);
  });

  it("adds no vertical padding around the app shell", () => {
    const root = read("src/App.css").match(/#root\s*\{([^}]*)\}/)![1];
    const padding = root
      .match(/padding:\s*([^;]+);/)?.[1]
      .trim()
      .split(/\s+/) ?? ["0"];
    expect(["0", "0px"]).toContain(padding[0]);
    expect(["0", "0px"]).toContain(padding[2] ?? padding[0]);
  });

  it("does not make each page another full screen tall under the nav and footer", () => {
    expect(read("src/components/ui/background.tsx")).not.toMatch(/min-h-screen/);
  });
});

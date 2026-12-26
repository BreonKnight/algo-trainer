import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

const SITE = "https://breonknight.github.io/algo-trainer/";
const html = readFileSync(resolve(__dirname, "../index.html"), "utf8");

const meta = (key: string) => {
  const match = html.match(
    new RegExp(`<meta\\s+(?:property|name)="${key}"\\s+content="([^"]*)"`, "i")
  );
  return match?.[1];
};

describe("link previews", () => {
  it("describes the site for search results and shared links", () => {
    expect(meta("description")?.length).toBeGreaterThan(50);
    expect(meta("og:title")).toBe("Algorithm Trainer");
    expect(meta("og:description")).toBe(meta("description"));
    expect(meta("og:type")).toBe("website");
    expect(meta("og:url")).toBe(SITE);
  });

  it("points to a full size preview image by absolute address", () => {
    expect(meta("og:image")).toBe(`${SITE}og-image.png`);
    expect(meta("og:image:width")).toBe("1200");
    expect(meta("og:image:height")).toBe("630");
    expect(meta("og:image:alt")).toBeTruthy();
    expect(meta("twitter:card")).toBe("summary_large_image");
  });

  it("ships a 1200 by 630 preview image", () => {
    const png = readFileSync(resolve(__dirname, "../public/og-image.png"));
    expect(png.subarray(1, 4).toString()).toBe("PNG");
    expect(png.readUInt32BE(16)).toBe(1200);
    expect(png.readUInt32BE(20)).toBe(630);
    expect(png.length).toBeLessThan(1024 * 1024);
  });
});

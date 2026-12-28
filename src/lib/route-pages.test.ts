import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";

import { afterEach, describe, expect, it } from "vitest";

import { problems } from "@/components/features/interview/problems";
import { allTutorials } from "@/components/features/tutorials/catalog";
import { pagePaths, sitePaths, writeRoutePages } from "@/lib/route-pages";

const appRoutes = [
  ...readFileSync(join(__dirname, "../App.tsx"), "utf8").matchAll(/path="([^"]+)"/g),
].map((m) => m[1]);
const DEV_ONLY = ["/admin/patterns"];

describe("site paths", () => {
  it("lists every page the app routes to, apart from the home page and dev tools", () => {
    const fixed = appRoutes.filter(
      (p) => p !== "*" && p !== "/" && !p.includes(":") && !DEV_ONLY.includes(p)
    );
    expect([...pagePaths].sort()).toEqual(fixed.sort());
  });

  it("only has routes with a parameter for interview problems and tutorials", () => {
    expect(appRoutes.filter((p) => p.includes(":")).sort()).toEqual([
      "/interview/:problemId",
      "/tutorials/:algorithm",
    ]);
  });

  it("includes every interview problem and tutorial once", () => {
    const paths = sitePaths();
    expect(new Set(paths).size).toBe(paths.length);
    for (const p of problems) expect(paths).toContain(`/interview/${p.id}`);
    for (const t of allTutorials) expect(paths).toContain(`/tutorials/${t.id}`);
  });
});

describe("writeRoutePages", () => {
  let dir = "";
  afterEach(() => rmSync(dir, { recursive: true, force: true }));

  it("writes a copy of the page for every path and the 404 page", () => {
    dir = mkdtempSync(join(tmpdir(), "route-pages-"));
    const html = '<script type="module" src="/algo-trainer/assets/index.js"></script>';
    writeFileSync(join(dir, "index.html"), html);
    const written = writeRoutePages(dir);
    expect(written.length).toBe(sitePaths().length + 1);
    for (const path of sitePaths())
      expect(readFileSync(join(dir, path, "index.html"), "utf8")).toBe(html);
    expect(readFileSync(join(dir, "404.html"), "utf8")).toBe(html);
  });

  it("refuses a build whose asset links are relative, since nested copies could not find them", () => {
    dir = mkdtempSync(join(tmpdir(), "route-pages-"));
    writeFileSync(
      join(dir, "index.html"),
      '<script type="module" src="./assets/index.js"></script>'
    );
    expect(() => writeRoutePages(dir)).toThrow(/BASE_PATH/);
    expect(existsSync(join(dir, "progress"))).toBe(false);
  });
});
